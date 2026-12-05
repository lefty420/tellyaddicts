package app.britishtv;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.List;
import java.util.Set;
import java.util.concurrent.Callable;
import java.util.concurrent.CompletionService;
import java.util.concurrent.ExecutorCompletionService;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;

/**
 * Turns a YouTube video id into a stream the player can open, by asking public Piped and Invidious servers
 * (community-run YouTube front-ends with an open API). They fetch the video from YouTube themselves and answer with a
 * plain stream address: no adverts, no sign-in, nothing tied to an account, and keeping up with YouTube's changes is
 * their job. This app does not talk to YouTube's player directly.
 *
 * Public servers come and go, so several are asked at once and the first good answer wins; the one that answered last
 * time is asked first next time. When every one fails, the reasons are collected into the error, which ends up in the
 * debug log. Up to 1080p comes as a picture-only file plus a sound-only file, which the player joins; otherwise the
 * single combined file is used.
 */
final class YoutubeResolver {
    static final String UA = "Mozilla/5.0 (Linux; Android 12; Google TV Streamer) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

    /** Piped API addresses, then Invidious bases. The list is the TeamPiped and Invidious projects' own public lists. */
    private static final String[] PIPED = {
        "https://pipedapi.kavin.rocks", "https://pipedapi.leptons.xyz", "https://pipedapi.adminforge.de",
        "https://api.piped.private.coffee", "https://pipedapi.drgns.space", "https://pipedapi.nosebs.ru"
    };
    private static final String[] INVIDIOUS = {
        "https://inv.nadeko.net", "https://invidious.nerdvpn.de", "https://yt.chocolatemoo53.com", "https://invidious.tiekoetter.com"
    };

    private static volatile String lastGood = "";

    /** Servers taken from the projects' own live lists ("P<address>" or "I<address>"), and when they were fetched. Public servers come and go,
     *  so the built-in lists above are only the fall-back for when these cannot be fetched. */
    private static volatile List<String> live = null;
    private static volatile long liveAt = 0;
    private static final long LIVE_TTL_MS = 6L * 3600000L;
    private static final int LIVE_EACH = 8;
    private static final Object LIVE_LOCK = new Object();
    private static volatile String liveNote = "";        // what the live lists gave, for the error text in the debug log

    private static String getText(String url, int ms) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(ms);
        c.setReadTimeout(ms);
        c.setRequestProperty("User-Agent", UA);
        c.setRequestProperty("Accept", "application/json");
        int code = c.getResponseCode();
        if (code != 200) {
            throw new Exception("HTTP " + code);
        }
        InputStream in = c.getInputStream();
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        byte[] chunk = new byte[16384];
        int n;
        while ((n = in.read(chunk)) > 0) {
            buf.write(chunk, 0, n);
        }
        in.close();
        return buf.toString("UTF-8");
    }

    /** Fetch the current Piped and Invidious server lists (at most every few hours). Never throws; on any failure the old list, or none, stays. */
    private static void refreshLive() {
        synchronized (LIVE_LOCK) {
            if (live != null && System.currentTimeMillis() - liveAt < LIVE_TTL_MS) {
                return;
            }
            liveAt = System.currentTimeMillis();            // also when it fails: not tried again for a while at every play
            liveNote = "";
            List<String> found = new ArrayList<String>();
            try {
                JSONArray pa = new JSONArray(getText("https://piped-instances.kavin.rocks/", 5000));
                int k = 0;
                for (int i = 0; i < pa.length() && k < LIVE_EACH; i++) {
                    JSONObject o = pa.optJSONObject(i);
                    String u = o == null ? "" : o.optString("api_url", "");
                    if (u.startsWith("https://")) {
                        found.add("P" + u.replaceAll("/+$", ""));
                        k++;
                    }
                }
            } catch (Throwable t) {
                liveNote = "Piped list: " + t.getMessage();       // the built-in servers are used
            }
            int nPiped = found.size();
            try {
                JSONArray ia = new JSONArray(getText("https://api.invidious.io/instances.json?sort_by=health", 5000));
                int k = 0;
                for (int i = 0; i < ia.length() && k < LIVE_EACH; i++) {
                    JSONArray row = ia.optJSONArray(i);
                    JSONObject o = row == null ? null : row.optJSONObject(1);
                    if (o != null && o.optBoolean("api", false) && "https".equals(o.optString("type", ""))) {
                        String u = o.optString("uri", "");
                        if (u.startsWith("https://")) {
                            found.add("I" + u.replaceAll("/+$", ""));
                            k++;
                        }
                    }
                }
            } catch (Throwable t) {
                liveNote += (liveNote.length() > 0 ? "; " : "") + "Invidious list: " + t.getMessage();
            }
            if (liveNote.length() == 0) {
                liveNote = "live lists gave " + nPiped + " Piped and " + (found.size() - nPiped) + " Invidious servers";
            }
            if (!found.isEmpty()) {
                live = found;
            } else if (live == null) {
                live = new ArrayList<String>();
            }
        }
    }
    /** An answer at least this sharp is used at once; a softer one waits GRACE_MS for a better one (and is used if none comes). */
    private static final int GOOD_HEIGHT = 720;
    private static final long GRACE_MS = 3000;

    static final class Result {
        String video;      // picture (and sound too when audio is null)
        String audio;      // sound-only stream to join with the picture, or null
        String label;      // what was chosen and where from, for the log
        String error;      // set when nothing could be found
        String server;     // the server that answered, as "P<address>" or "I<address>", so a stream that never starts can be skipped
        int height;        // picture height of what was chosen (0 when unknown), so a better answer can be preferred
    }

    private YoutubeResolver() {
    }

    /** Blocking: call from a background thread. */
    static Result resolve(final String id) {
        return resolve(id, null);
    }

    /** A server whose stream never started: it is not asked first next time, and nothing it gave is reused. */
    static void markBad(String server) {
        if (server != null && server.equals(lastGood)) {
            lastGood = "";
        }
        synchronized (GOOD) {
            java.util.Iterator<Map.Entry<String, Object[]>> it = GOOD.entrySet().iterator();
            while (it.hasNext()) if (server != null && server.equals(((Result) it.next().getValue()[0]).server)) it.remove();
        }
    }

    // Each look-up asks every server at once and each answer is a few MB, so look-ups are remembered: a stream that worked for 3 hours
    // (YouTube's links last about 6), and a video nothing could play for 30 minutes (it was being tried again on every visit to its card).
    private static final Map<String, Object[]> GOOD = new LinkedHashMap<String, Object[]>(64, 0.75f, true) {
        @Override protected boolean removeEldestEntry(Map.Entry<String, Object[]> e) { return size() > 80; }
    };
    private static final Map<String, Long> DEAD = Collections.synchronizedMap(new LinkedHashMap<String, Long>());

    /** Nothing could play this video: it is not looked up again for 30 minutes. */
    static void markDead(String id) {
        if (id == null) return;
        DEAD.put(id, System.currentTimeMillis());
        synchronized (GOOD) { GOOD.remove(id); }
    }

    /** Blocking: call from a background thread. The servers in skip (ones whose stream already failed this time) are not asked. */
    static Result resolve(final String id, Set<String> skip) {
        Long dead = DEAD.get(id);
        if (dead != null && System.currentTimeMillis() - dead < 30 * 60000L) {
            Result r = new Result();
            r.error = "could not be played a few minutes ago (not asked again for half an hour)";
            return r;
        }
        synchronized (GOOD) {
            Object[] g = GOOD.get(id);
            if (g != null && System.currentTimeMillis() - (Long) g[1] < 3 * 3600000L && (skip == null || !skip.contains(((Result) g[0]).server))) {
                return (Result) g[0];
            }
        }
        Result r = resolveNow(id, skip);
        if (r.error == null && r.video != null) {
            synchronized (GOOD) { GOOD.put(id, new Object[] { r, System.currentTimeMillis() }); }
        }
        return r;
    }

    private static Result resolveNow(final String id, Set<String> skip) {
        refreshLive();
        List<String> servers = new ArrayList<String>();
        servers.add("N");                                  // NewPipe's extractor, straight from this device: asked first, the public servers are the fall-back
        List<String> fresh = live;
        if (fresh != null) {
            servers.addAll(fresh);
        }
        for (String s : PIPED) {
            if (!servers.contains("P" + s)) {
                servers.add("P" + s);
            }
        }
        for (String s : INVIDIOUS) {
            if (!servers.contains("I" + s)) {
                servers.add("I" + s);
            }
        }
        if (skip != null) {
            servers.removeAll(skip);
        }
        if (servers.isEmpty()) {
            Result none = new Result();
            none.error = "every server has been tried";
            return none;
        }
        if (lastGood.length() > 0 && servers.remove(lastGood)) {
            servers.add(0, lastGood);
        }
        final long t0 = System.currentTimeMillis();
        final Map<String, String> seen = Collections.synchronizedMap(new LinkedHashMap<String, String>());
        lastSeen = seen;
        ExecutorService pool = Executors.newFixedThreadPool(servers.size());
        final CompletionService<Result> done = new ExecutorCompletionService<Result>(pool);
        final List<Future<Result>> all = new ArrayList<Future<Result>>();
        // The first two (the server that worked last and NewPipe, straight from this TV) are asked first; the rest only if neither has a
        // stream within 4 s. Asking all twenty at once fetched twenty copies of the video's details, a few MB each, for every trailer.
        final List<String> order = servers;
        final class Asker {
            void accept(final int k) {
                final String s = order.get(k);
                all.add(done.submit(new Callable<Result>() {
                    @Override
                    public Result call() {
                        Result r = s.charAt(0) == 'N' ? askNewPipe(id) : s.charAt(0) == 'P' ? askPiped(s.substring(1), id) : askInvidious(s.substring(1), id);
                        r.server = s;
                        if (r.error == null) {
                            lastGood = s;
                        }
                        String who = s.charAt(0) == 'N' ? "NewPipe" : host(s.substring(1));
                        String e = r.error == null ? "" : r.error;
                        seen.put(who, (r.error == null ? r.height + "p" : "failed " + (e.length() > 160 ? e.substring(0, 160) : e)) + " after " + (System.currentTimeMillis() - t0) + " ms");
                        return r;
                    }
                }));
            }
        }
        Asker ask = new Asker();
        int sub = Math.min(2, servers.size()), got = 0;
        for (int k = 0; k < sub; k++) ask.accept(k);
        long wave = System.currentTimeMillis() + 4000;
        StringBuilder why = new StringBuilder();
        long end = System.currentTimeMillis() + 20000;
        Result best = null;
        try {
            while (got < sub || sub < servers.size()) {
                long now = System.currentTimeMillis();
                if (sub < servers.size() && best == null && (now >= wave || got >= sub)) {      // the first two have nothing: ask the rest
                    for (int k = sub; k < servers.size(); k++) ask.accept(k);
                    sub = servers.size();
                }
                long until = sub < servers.size() && best == null ? Math.min(end, wave) : end;
                long left = until - now;
                if (left <= 0) {
                    if (sub < servers.size() && best == null) continue;
                    break;
                }
                Future<Result> f = done.poll(left, TimeUnit.MILLISECONDS);
                if (f == null) {
                    if (sub < servers.size() && best == null) continue;
                    break;
                }
                got++;
                Result r = f.get();
                if (r.error == null) {
                    if (best == null || r.height > best.height) {
                        best = r;
                    }
                    if (best.height >= GOOD_HEIGHT) {
                        lastGood = best.server;
                        return best;                       // good enough: no need to wait for the others
                    }
                    // a low-quality answer came first: give the other servers a few seconds to offer a sharper one, and use it if none does
                    long grace = System.currentTimeMillis() + GRACE_MS;
                    if (grace < end) {
                        end = grace;
                    }
                    continue;
                }
                if (why.length() < 600) {
                    why.append(why.length() > 0 ? "; " : "").append(r.error);
                }
            }
            if (best != null) {
                lastGood = best.server;
                return best;
            }
        } catch (Throwable t) {
            if (best != null) {
                lastGood = best.server;
                return best;
            }
            why.append("; ").append(t);
        } finally {
            for (Future<Result> f : all) {
                f.cancel(true);
            }
            pool.shutdownNow();
        }
        Result none = new Result();
        none.error = "no server gave a stream (" + why + (liveNote.length() > 0 ? "; " + liveNote : "") + ")";
        return none;
    }

    private static volatile Map<String, String> lastSeen = null;

    /** What each route had answered when the last lookup was settled, for the debug log; NewPipe is named even when it had not answered yet. */
    static String traceNote() {
        Map<String, String> m = lastSeen;
        if (m == null) {
            return "";
        }
        StringBuilder b = new StringBuilder();
        int failed = 0;
        synchronized (m) {
            String np = m.get("NewPipe");
            b.append("NewPipe: ").append(np == null ? "had not answered yet" : np);
            for (Map.Entry<String, String> e : m.entrySet()) {
                if (e.getKey().equals("NewPipe")) {
                    continue;
                }
                if (e.getValue().startsWith("failed")) {
                    failed++;
                } else {
                    b.append("; ").append(e.getKey()).append(": ").append(e.getValue());
                }
            }
        }
        b.append("; ").append(failed).append(" other servers failed");
        return b.toString();
    }

    private static String host(String base) {
        return base.replace("https://", "");
    }

    private static JSONObject get(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(8000);
        c.setReadTimeout(12000);
        c.setRequestProperty("User-Agent", UA);
        c.setRequestProperty("Accept", "application/json");
        int code = c.getResponseCode();
        if (code != 200) {
            throw new Exception("HTTP " + code);
        }
        InputStream in = c.getInputStream();
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        byte[] chunk = new byte[16384];
        int n;
        while ((n = in.read(chunk)) > 0) {
            buf.write(chunk, 0, n);
        }
        in.close();
        return new JSONObject(buf.toString("UTF-8"));
    }

    /** "1080p", "720p60" or "1080p (HD)" -> 1080 etc.; 0 when there is no number. */
    static int heightOf(String label) {
        if (label == null) {
            return 0;
        }
        int v = 0;
        boolean any = false;
        for (int i = 0; i < label.length(); i++) {
            char ch = label.charAt(i);
            if (ch >= '0' && ch <= '9') {
                v = v * 10 + (ch - '0');
                any = true;
            } else if (any) {
                break;
            }
        }
        return v;
    }

    private static Result askNewPipe(String id) {
        try {
            return NewPipeSource.resolve(id);
        } catch (Throwable t) {                           // the library is missing or broke
            Result r = new Result();
            r.error = "NewPipe: " + t;
            return r;
        }
    }

    private static Result askPiped(String base, String id) {
        Result r = new Result();
        try {
            JSONObject j = get(base + "/streams/" + id);
            if (j.has("error")) {
                r.error = host(base) + ": " + j.optString("message", j.optString("error"));
                return r;
            }
            JSONObject vid = null, aud = null, mux = null;
            JSONArray vs = j.optJSONArray("videoStreams");
            for (int i = 0; vs != null && i < vs.length(); i++) {
                JSONObject f = vs.optJSONObject(i);
                if (f == null || f.optString("url").length() == 0) {
                    continue;
                }
                String mt = f.optString("mimeType", "");
                int h = f.optInt("height", heightOf(f.optString("quality")));
                if (!mt.startsWith("video/mp4")) {
                    continue;
                }
                if (f.optBoolean("videoOnly")) {
                    if (h <= 1080 && f.optString("codec", "avc1").contains("avc1") && (vid == null || h > vid.optInt("height", 0))) {
                        vid = f;
                        vid.put("height", h);
                    }
                } else if (mux == null || h > mux.optInt("height", 0)) {
                    mux = f;
                    mux.put("height", h);
                }
            }
            JSONArray as = j.optJSONArray("audioStreams");
            for (int i = 0; as != null && i < as.length(); i++) {
                JSONObject f = as.optJSONObject(i);
                if (f == null || f.optString("url").length() == 0 || !f.optString("mimeType", "").startsWith("audio/mp4")) {
                    continue;
                }
                if (aud == null || f.optInt("bitrate", 0) > aud.optInt("bitrate", 0)) {
                    aud = f;
                }
            }
            return pick(r, host(base), vid, aud, mux);
        } catch (Throwable t) {
            r.error = host(base) + ": " + t.getMessage();
            return r;
        }
    }

    private static Result askInvidious(String base, String id) {
        Result r = new Result();
        try {
            JSONObject j = get(base + "/api/v1/videos/" + id + "?local=true");
            if (j.has("error")) {
                r.error = host(base) + ": " + j.optString("error");
                return r;
            }
            JSONObject vid = null, aud = null, mux = null;
            JSONArray fs = j.optJSONArray("formatStreams");
            for (int i = 0; fs != null && i < fs.length(); i++) {
                JSONObject f = fs.optJSONObject(i);
                if (f == null || f.optString("url").length() == 0 || !f.optString("type", "").startsWith("video/mp4")) {
                    continue;
                }
                int h = heightOf(f.optString("qualityLabel", f.optString("resolution")));
                if (mux == null || h > mux.optInt("height", 0)) {
                    mux = f;
                    mux.put("height", h);
                }
            }
            JSONArray af = j.optJSONArray("adaptiveFormats");
            for (int i = 0; af != null && i < af.length(); i++) {
                JSONObject f = af.optJSONObject(i);
                if (f == null || f.optString("url").length() == 0) {
                    continue;
                }
                String t = f.optString("type", "");
                if (t.startsWith("video/mp4") && t.contains("avc1")) {
                    int h = heightOf(f.optString("qualityLabel", f.optString("resolution")));
                    if (h <= 1080 && (vid == null || h > vid.optInt("height", 0))) {
                        vid = f;
                        vid.put("height", h);
                    }
                } else if (t.startsWith("audio/mp4")) {
                    if (aud == null || f.optInt("bitrate", 0) > aud.optInt("bitrate", 0)) {
                        aud = f;
                    }
                }
            }
            return pick(r, host(base), vid, aud, mux);
        } catch (Throwable t) {
            r.error = host(base) + ": " + t.getMessage();
            return r;
        }
    }

    private static Result pick(Result r, String from, JSONObject vid, JSONObject aud, JSONObject mux) throws Exception {
        if (vid != null && aud != null && (mux == null || vid.optInt("height", 0) > mux.optInt("height", 0))) {
            r.video = vid.getString("url");
            r.audio = aud.getString("url");
            r.height = vid.optInt("height", 0);
            r.label = from + " " + vid.optInt("height", 0) + "p picture + sound";
        } else if (mux != null) {
            r.video = mux.getString("url");
            r.height = mux.optInt("height", 0);
            r.label = from + " " + mux.optInt("height", 0) + "p single file";
        } else {
            r.error = from + ": no mp4 stream";
        }
        return r;
    }
}
