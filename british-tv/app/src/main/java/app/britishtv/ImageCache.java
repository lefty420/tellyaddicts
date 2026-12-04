package app.britishtv;

import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashMap;
import java.util.Map;

/**
 * Posters, backdrops and logos kept on the TV. The page asks for hundreds of pictures from servers whose caching rules make the
 * WebView fetch or re-check them on every start (the AIOMetadata poster cache, wsrv.nl), so a backdrop lagged each time a card
 * widened. Every https request the page makes for an image comes through here: served from disk when it is kept, else fetched,
 * kept and served. 300 MB at most, the oldest used going first. Anything that is not a plain image answer is left to the WebView.
 */
final class ImageCache {
    private static final long MAX_BYTES = 300L * 1024 * 1024;
    private final File dir;
    private int added = 0;

    ImageCache(File base) {
        dir = new File(base, "img");
        dir.mkdirs();
    }

    /** A picture the page asks for over https (an img, or a CSS background). */
    static boolean wants(WebResourceRequest r) {
        if (!"GET".equals(r.getMethod()) || !"https".equals(r.getUrl().getScheme())) {
            return false;
        }
        String acc = r.getRequestHeaders() == null ? null : r.getRequestHeaders().get("Accept");
        return acc != null && acc.startsWith("image/");
    }

    WebResourceResponse serve(String url) {
        String name = sha1(url);
        File f = new File(dir, name), ct = new File(dir, name + ".ct");
        try {
            if (f.isFile() && f.length() > 0 && ct.isFile()) {
                f.setLastModified(System.currentTimeMillis());          // used: last to go when room is made
                return answer(read(ct), new FileInputStream(f));
            }
            HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
            c.setConnectTimeout(15000);
            c.setReadTimeout(20000);
            c.setInstanceFollowRedirects(true);
            c.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android TV) TellyAddicts");
            int status = c.getResponseCode();
            String type = c.getContentType();
            if (status != 200 || type == null || !type.startsWith("image/")) {
                c.disconnect();
                return null;                                            // not a picture after all: the WebView asks again itself
            }
            File tmp = new File(dir, name + "." + Thread.currentThread().getId() + ".part");
            InputStream in = c.getInputStream();
            OutputStream out = new FileOutputStream(tmp);
            byte[] buf = new byte[16384];
            int n;
            while ((n = in.read(buf)) > 0) {
                out.write(buf, 0, n);
            }
            out.close();
            in.close();
            c.disconnect();
            write(ct, type);
            if (!tmp.renameTo(f)) {
                tmp.delete();
            }
            if (++added % 40 == 0) {
                prune();
            }
            return f.isFile() ? answer(type, new FileInputStream(f)) : null;
        } catch (Exception e) {
            return null;                                                // a network error: the WebView tries it the usual way
        }
    }

    /** Options > Artwork > clear: every kept picture goes. */
    void clear() {
        File[] l = dir.listFiles();
        if (l != null) {
            for (File x : l) {
                x.delete();
            }
        }
    }

    private void prune() {
        File[] l = dir.listFiles();
        if (l == null) {
            return;
        }
        long total = 0;
        for (File x : l) {
            total += x.length();
        }
        if (total <= MAX_BYTES) {
            return;
        }
        Arrays.sort(l, new Comparator<File>() {
            @Override
            public int compare(File a, File b) {
                return Long.compare(a.lastModified(), b.lastModified());
            }
        });
        for (File x : l) {
            if (total <= MAX_BYTES * 9 / 10) {
                break;
            }
            if (x.getName().endsWith(".ct")) {
                continue;
            }
            total -= x.length();
            x.delete();
            new File(dir, x.getName() + ".ct").delete();
        }
    }

    private static WebResourceResponse answer(String type, InputStream in) {
        Map<String, String> h = new HashMap<>();
        h.put("Access-Control-Allow-Origin", "*");
        h.put("Cache-Control", "max-age=31536000");
        String mime = type.split(";")[0].trim();
        return new WebResourceResponse(mime, null, 200, "OK", h, in);
    }

    private static String read(File f) throws Exception {
        byte[] b = new byte[(int) Math.min(f.length(), 200)];
        FileInputStream in = new FileInputStream(f);
        int n = in.read(b);
        in.close();
        return new String(b, 0, Math.max(n, 0), "UTF-8").trim();
    }

    private static void write(File f, String s) throws Exception {
        FileOutputStream o = new FileOutputStream(f);
        o.write(s.getBytes("UTF-8"));
        o.close();
    }

    private static String sha1(String s) {
        try {
            byte[] d = MessageDigest.getInstance("SHA-1").digest(s.getBytes("UTF-8"));
            StringBuilder b = new StringBuilder();
            for (byte x : d) {
                b.append(String.format("%02x", x));
            }
            return b.toString();
        } catch (Exception e) {
            return Integer.toHexString(s.hashCode());
        }
    }
}
