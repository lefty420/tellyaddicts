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
 * kept and served. Up to 1.5 GB (less if the TV would have under 2 GB free), the oldest used going first. Anything that is not a plain image answer is left to the WebView.
 */
final class ImageCache {
    private static final long MAX_BYTES = 1536L * 1024 * 1024;
    private static final long KEEP_FREE = 2048L * 1024 * 1024;      // always left free on the TV for apps and system updates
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
        final String name = sha1(url);
        final File f = new File(dir, name), ct = new File(dir, name + ".ct");
        try {
            if (f.isFile() && f.length() > 0 && ct.isFile()) {
                f.setLastModified(System.currentTimeMillis());          // used: last to go when room is made
                return answer(read(ct), new FileInputStream(f));
            }
        } catch (Exception e) {
            return null;
        }
        // Not kept yet: answer at once and stream the picture in as it downloads (kept as well). Downloading it in full before answering
        // held one of the WebView's few request slots for the whole download, so at start-up pictures already on the TV (Continue
        // watching's posters) queued behind a couple of hundred downloads for four seconds.
        final File tmp = new File(dir, name + "." + System.nanoTime() + ".part");
        final Tail in;
        try {
            new FileOutputStream(tmp).close();
            in = new Tail(tmp);
        } catch (Exception e) {
            return null;
        }
        final String u = url;
        FETCH.execute(new Runnable() {
            @Override
            public void run() {
                boolean ok = false;
                OutputStream out = null;
                try {
                    HttpURLConnection c = (HttpURLConnection) new URL(u).openConnection();
                    c.setConnectTimeout(15000);
                    c.setReadTimeout(20000);
                    c.setInstanceFollowRedirects(true);
                    c.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android TV) TellyAddicts");
                    int status = c.getResponseCode();
                    String type = c.getContentType();
                    if (status == 200 && type != null && type.startsWith("image/")) {
                        InputStream net = c.getInputStream();
                        out = new FileOutputStream(tmp);
                        byte[] buf = new byte[16384];
                        int n;
                        while ((n = net.read(buf)) > 0) {
                            out.write(buf, 0, n);
                            out.flush();
                        }
                        out.close();
                        out = null;
                        net.close();
                        write(ct, type);
                        ok = tmp.renameTo(f);
                    }
                    c.disconnect();
                } catch (Exception e) {
                    // a network error: the picture shows as missing, and the page falls back as for any broken picture
                } finally {
                    try { if (out != null) out.close(); } catch (Exception ignored) { /* closing anyway */ }
                    in.finish();
                    if (!ok) tmp.delete();
                }
                if (ok && ++added % 40 == 0) {
                    prune();
                }
            }
        });
        return answer(guessType(url), in);
    }

    /** The picture's type before it has arrived, from its address; the WebView reads the picture itself to be sure. */
    private static String guessType(String url) {
        String l = url.toLowerCase();
        if (l.contains(".png")) return "image/png";
        if (l.contains(".webp")) return "image/webp";
        if (l.contains(".gif")) return "image/gif";
        return "image/jpeg";
    }

    /** Reads a file that is still being written, waiting for more until the writer says it has finished. It never holds the writer
     *  up (a pipe could, if the page stopped reading). */
    private static final class Tail extends InputStream {
        private final java.io.RandomAccessFile raf;
        private volatile boolean done;
        private final long t0 = System.currentTimeMillis();
        Tail(File f) throws Exception { raf = new java.io.RandomAccessFile(f, "r"); }
        void finish() { done = true; }
        @Override public int read() throws java.io.IOException { byte[] b = new byte[1]; int n = read(b, 0, 1); return n <= 0 ? -1 : b[0] & 255; }
        @Override public int read(byte[] b, int off, int len) throws java.io.IOException {
            while (true) {
                boolean fin = done;                                    // read before trying, so nothing written before "finished" is missed
                int n = raf.read(b, off, len);
                if (n > 0) return n;
                if (fin || System.currentTimeMillis() - t0 > 40000) return -1;
                try { Thread.sleep(15); } catch (InterruptedException e) { return -1; }
            }
        }
        @Override public void close() throws java.io.IOException { raf.close(); }
    }

    private static final java.util.concurrent.ExecutorService FETCH = java.util.concurrent.Executors.newFixedThreadPool(6);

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
        long max = Math.max(100L * 1024 * 1024, Math.min(MAX_BYTES, total + dir.getUsableSpace() - KEEP_FREE));      // 1.5 GB, or less to keep 2 GB free
        if (total <= max) {
            return;
        }
        Arrays.sort(l, new Comparator<File>() {
            @Override
            public int compare(File a, File b) {
                return Long.compare(a.lastModified(), b.lastModified());
            }
        });
        for (File x : l) {
            if (total <= max * 9 / 10) {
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
