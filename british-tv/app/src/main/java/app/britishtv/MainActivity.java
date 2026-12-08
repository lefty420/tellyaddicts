package app.britishtv;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.UiModeManager;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.view.SurfaceView;

import org.json.JSONObject;

import android.util.JsonReader;
import android.util.JsonToken;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.util.HashMap;
import java.util.Map;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.ThreadFactory;

/**
 * Hosts the bundled British TV guide/player (assets/index.html) full screen.
 * Remote keys are forwarded to the page as KeyboardEvents; archive.org requests
 * are made natively (the page cannot fetch cross-origin from a local file).
 */
public class MainActivity extends Activity {

    private static final String PAGE = "file:///android_asset/index.html";
    private static final String ALLOWED_PREFIX = "https://archive.org/";
    private static final String ALLOWED_PREFIX_2 = "https://api.tvmaze.com/";   // episode names
    // Ready-made channel lists published from the scraper, so a new scrape reaches the TV without a new APK
    private static final String ALLOWED_PREFIX_3 = "https://raw.githubusercontent.com/";
    // Film posters that come with the scraper's TMDb details. The page shows these in an <img>, which the WebView
    // fetches itself; this is here so anything that does go through the bridge is not blocked.
    private static final String ALLOWED_PREFIX_4 = "https://image.tmdb.org/";
    // TMDb's lookups (episode lists and the key check, when the person has entered their own key in Options). Only version 3.
    private static final String ALLOWED_PREFIX_5 = "https://api.themoviedb.org/3/";
    // TheTVDB (artwork and details, when the person has entered their own key in Options). Only this host, only through httpx.
    // Teletext weather (Open-Meteo forecast) and the "on this day" news page (Wikipedia's feed): these two paths only
    private static final String WEATHER_PREFIX = "https://api.open-meteo.com/v1/forecast?";
    private static final String OTD_PREFIX = "https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/";
    private static final String TVDB_PREFIX = "https://api4.thetvdb.com/";
    // Simkl (Options > Back to the Future): the sign-in, your lists and marking things watched. Only this host, only through httpx.
    private static final String SIMKL_PREFIX = "https://api.simkl.com/";
    private static final String DTDD_PREFIX = "https://www.doesthedogdie.com/api/v3/";      // content warnings for the advisory (the user's own free key)
    private static final int MAX_BODY_BYTES = 48 * 1024 * 1024;  // searches and episode lists; item metadata is trimmed as it is read
    private static final int HTTP_THREADS = 8;                  // archive.org is happier with a few connections than with hundreds

    private final Handler main = new Handler(Looper.getMainLooper());
    private MediaCache cache;
    private final LogServer logs = new LogServer();
    private final AddonInbox addonInbox = new AddonInbox();
    private ImageCache images;

    /** The pictures kept on the TV (ImageCache), made on first use. */
    synchronized ImageCache images() {
        if (images == null) {
            images = new ImageCache(getCacheDir());
        }
        return images;
    }
    private LiveView live;
    private KvStore kv;
    /** Where the page fetches big saved files (see shouldInterceptRequest). Never looked up on the network: .invalid cannot exist. */
    static final String KV_HOST = "kv.telly.invalid";

    synchronized KvStore kvStore() {
        if (kv == null) {
            try {
                kv = new KvStore(getFilesDir());
            } catch (Exception e) {
                return null;
            }
        }
        return kv;
    }
    /** All requests share a small pool: one thread per request used to leave 50+ threads competing during start-up. */
    private final ExecutorService http = Executors.newFixedThreadPool(HTTP_THREADS, new ThreadFactory() {
        @Override
        public Thread newThread(Runnable r) {
            Thread t = new Thread(r, "tv-http");
            t.setDaemon(true);
            t.setPriority(Thread.NORM_PRIORITY - 1);   // never ahead of the thread drawing the guide
            return t;
        }
    });
    private FrameLayout root;
    private WebView web;
    private SurfaceView videoSurface;
    private NativePlayer np;
    private boolean onTv;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        onTv = isTv();
        cache = new MediaCache(getCacheDir());

        root = new FrameLayout(this);
        root.setBackgroundColor(Color.BLACK);
        setContentView(root);
        immersive();
        // the backup player's picture goes on a surface behind the page (see NativePlayer)
        videoSurface = new SurfaceView(this);
        videoSurface.setVisibility(View.GONE);
        root.addView(videoSurface, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        np = new NativePlayer(this, videoSurface, new NativePlayer.Sink() {
            @Override
            public void js(final String script) {
                if (web != null) {
                    web.evaluateJavascript(script, null);
                }
            }
        });
        buildWeb();
        web.loadUrl(PAGE);
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private boolean quietA11y = false;

    private void buildWeb() {
        web = new WebView(this) {
            @Override
            public android.view.accessibility.AccessibilityNodeProvider getAccessibilityNodeProvider() {
                return quietA11y ? null : super.getAccessibilityNodeProvider();      // no screen reader on: no page description is built (see below)
            }
        };
        web.setBackgroundColor(Color.TRANSPARENT);   // the page paints its own black; transparent lets the backup player show through
        // Remote-button apps (Home Button, TV Quick Actions...) switch accessibility on only to catch keys, and while any accessibility
        // service is on the web view describes the whole page to Android in Java on every change: on the Streamer that threw away about
        // 7 MB a second while moving along a row. Unless something that reads the screen aloud is on, the page is left undescribed.
        try {
            android.view.accessibility.AccessibilityManager am = (android.view.accessibility.AccessibilityManager) getSystemService(ACCESSIBILITY_SERVICE);
            boolean reader = am != null && am.isTouchExplorationEnabled()
                    || am != null && !am.getEnabledAccessibilityServiceList(android.accessibilityservice.AccessibilityServiceInfo.FEEDBACK_SPOKEN
                            | android.accessibilityservice.AccessibilityServiceInfo.FEEDBACK_BRAILLE).isEmpty();
            quietA11y = !reader;
            if (!reader) web.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS);
        } catch (Exception ignored) {
            // no accessibility manager: nothing to change
        }
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        web.addJavascriptInterface(new Bridge(), "NativeHttp");
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public Bitmap getDefaultVideoPoster() {
                // WebView's built-in grey "play" picture would show before each video starts: use a blank one
                Bitmap b = Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888);
                b.eraseColor(Color.TRANSPARENT);
                return b;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            /** A big saved file fetched by the page from KV_HOST: streamed on WebView's own thread, so reading it never holds the
             *  screen the way returning it from kvGet did (13 MB took most of a second). Only the page's own saves are served. */
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                if (ImageCache.wants(req)) {
                    return images().serve(req.getUrl().toString());     // posters, backdrops, logos: kept on the TV
                }
                if (!KV_HOST.equals(req.getUrl().getHost())) {
                    return null;
                }
                Map<String, String> h = new HashMap<>();
                h.put("Access-Control-Allow-Origin", "*");          // the page is a file: URL, so the answer must allow any origin
                h.put("Cache-Control", "no-store");
                KvStore k = kvStore();
                String key = req.getUrl().getLastPathSegment();
                File f = k == null || key == null ? null : k.fileOf(key);
                try {
                    if (f != null && f.isFile()) {
                        return new WebResourceResponse("text/plain", "utf-8", 200, "OK", h, new FileInputStream(f));
                    }
                } catch (Exception e) {
                    // unreadable: answered as missing
                }
                return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0]));
            }

            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                root.removeView(web);
                web.destroy();
                buildWeb();
                web.loadUrl(PAGE);
                return true;
            }
        });
        web.setFocusable(true);
        web.setFocusableInTouchMode(true);
        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        web.requestFocus();
    }

    private boolean isTv() {
        UiModeManager ui = (UiModeManager) getSystemService(UI_MODE_SERVICE);
        if (ui != null && ui.getCurrentModeType() == Configuration.UI_MODE_TYPE_TELEVISION) {
            return true;
        }
        return getPackageManager().hasSystemFeature("android.software.leanback")
                || getPackageManager().hasSystemFeature("amazon.hardware.fire_tv");
    }

    @SuppressWarnings("deprecation")
    private void immersive() {
        root.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    // ---------------------------------------------------------------- keys

    private static String pageKey(int code) {
        switch (code) {
            case KeyEvent.KEYCODE_DPAD_UP: return "ArrowUp";
            case KeyEvent.KEYCODE_DPAD_DOWN: return "ArrowDown";
            case KeyEvent.KEYCODE_DPAD_LEFT: return "ArrowLeft";
            case KeyEvent.KEYCODE_DPAD_RIGHT: return "ArrowRight";
            case KeyEvent.KEYCODE_DPAD_CENTER:
            case KeyEvent.KEYCODE_ENTER:
            case KeyEvent.KEYCODE_NUMPAD_ENTER: return "Enter";
            case KeyEvent.KEYCODE_BACK: return "GoBack";
            case KeyEvent.KEYCODE_GUIDE: return "Guide";
            case KeyEvent.KEYCODE_INFO: return "Info";
            case KeyEvent.KEYCODE_PROG_RED: return "Red";
            case KeyEvent.KEYCODE_PROG_GREEN: return "Green";
            case KeyEvent.KEYCODE_PROG_YELLOW: return "Yellow";
            case KeyEvent.KEYCODE_PROG_BLUE: return "Blue";
            case KeyEvent.KEYCODE_CHANNEL_UP:
            case KeyEvent.KEYCODE_PAGE_UP: return "ChannelUp";
            case KeyEvent.KEYCODE_CHANNEL_DOWN:
            case KeyEvent.KEYCODE_PAGE_DOWN: return "ChannelDown";
            case KeyEvent.KEYCODE_HEADSETHOOK:
            case KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE: return "MediaPlayPause";
            case KeyEvent.KEYCODE_MEDIA_PLAY: return "MediaPlay";
            case KeyEvent.KEYCODE_MEDIA_PAUSE: return "MediaPause";
            case KeyEvent.KEYCODE_MEDIA_REWIND: return "MediaRewind";
            case KeyEvent.KEYCODE_MEDIA_FAST_FORWARD: return "MediaFastForward";
            case KeyEvent.KEYCODE_MEDIA_NEXT:
            case KeyEvent.KEYCODE_MEDIA_SKIP_FORWARD: return "MediaNext";
            default:
                if (code >= KeyEvent.KEYCODE_0 && code <= KeyEvent.KEYCODE_9) {
                    return String.valueOf(code - KeyEvent.KEYCODE_0);
                }
                if (code >= KeyEvent.KEYCODE_NUMPAD_0 && code <= KeyEvent.KEYCODE_NUMPAD_9) {
                    return String.valueOf(code - KeyEvent.KEYCODE_NUMPAD_0);
                }
                return null;
        }
    }

    // OK / Select: a short press sends "Enter" when released; holding it for about half a second sends "Info"
    // instead (for remotes with no Info button). Everything else is forwarded straight away.
    private static final long LONG_PRESS_MS = 550;
    private boolean centerDown = false;
    private boolean centerLong = false;
    private final Runnable centerLongPress = new Runnable() {
        @Override
        public void run() {
            if (centerDown && !centerLong) {
                centerLong = true;
                sendKey("Info", false);
            }
        }
    };

    private void sendKey(String key, boolean repeat) {
        if (web == null) {
            return;
        }
        // e.at is the press time: the page may be busy drawing when it gets the key, and double Back is timed from the press
        web.evaluateJavascript("var e=new KeyboardEvent('keydown',{key:'" + key
                + "',repeat:" + repeat + ",bubbles:true,cancelable:true});e.at=" + SystemClock.uptimeMillis()
                + ";window.dispatchEvent(e);", null);
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        int code = event.getKeyCode();
        String key = pageKey(code);
        if (key == null || web == null) {
            return super.dispatchKeyEvent(event);
        }
        if ("Enter".equals(key)) {
            if (event.getAction() == KeyEvent.ACTION_DOWN) {
                if (event.getRepeatCount() == 0) {
                    centerDown = true;
                    centerLong = false;
                    main.removeCallbacks(centerLongPress);
                    main.postDelayed(centerLongPress, LONG_PRESS_MS);
                }
            } else if (event.getAction() == KeyEvent.ACTION_UP) {
                main.removeCallbacks(centerLongPress);
                if (centerDown && !centerLong) {
                    sendKey("Enter", false);
                }
                centerDown = false;
                centerLong = false;
            }
            return true;
        }
        if (key.startsWith("Arrow")) {
            // The arrows go to the page as the TV's own key events, the fast path: forwarding them as a script to run (a fresh one to
            // compile for every press) added a delay to each move that made the remote feel heavy. They need nothing the script added.
            if (!web.hasFocus()) web.requestFocus();
            return super.dispatchKeyEvent(event);
        }
        if (event.getAction() == KeyEvent.ACTION_DOWN) {
            sendKey(key, event.getRepeatCount() > 0);
        }
        return true;
    }

    // ---------------------------------------------------------------- lifecycle

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            immersive();
        }
    }

    @Override
    protected void onStart() {
        super.onStart();
        if (web != null) {
            web.onResume();
            if (wentAway) {
                wentAway = false;
                web.evaluateJavascript("window.__bg&&window.__bg(false)", null);       // the page picks up where it was
            }
        }
    }

    /** Home was pressed on a TV and the app has not been closed: the page is told so it can resume on return. */
    private boolean wentAway = false;

    @Override
    protected void onStop() {
        super.onStop();
        if (web == null) {
            return;
        }
        if (onTv && !isChangingConfigurations()) {
            // Home pressed on a TV: pause so audio never plays from a hidden screen, but stay alive. Closing here meant every
            // return to the app was a cold start that laid out all the channels again.
            wentAway = true;
            web.evaluateJavascript("document.querySelectorAll('video').forEach(function(m){try{m.pause();}catch(e){}});window.__bg&&window.__bg(true)", null);
            np.pause();
        }
        web.onPause();
    }

    @Override
    protected void onDestroy() {
        if (web != null) {
            root.removeView(web);
            web.destroy();
            web = null;
        }
        np.stop();
        http.shutdownNow();
        logs.stop();
        addonInbox.stop();
        if (live != null) {
            live.stop();
        }
        if (cache != null) {
            cache.shutdown();
            cache = null;
        }
        super.onDestroy();
    }

    // ---------------------------------------------------------------- bridge

    /** window.NativeHttp, used by the page. */
    private class Bridge {
        // ---- bulk saving as files (see KvStore): the page's own storage is far too small for 28 channels
        @JavascriptInterface
        public String kvGet(String key) {
            KvStore k = store();
            return k == null ? null : k.get(key);
        }

        // ---- the backup player (see NativePlayer, player.js)
        @JavascriptInterface
        public void npOpen(String url, long startMs, int generation) {
            np.open(url, startMs, generation);
        }

        @JavascriptInterface
        public void npPlay() {
            np.play();
        }

        @JavascriptInterface
        public void npPause() {
            np.pause();
        }

        @JavascriptInterface
        public void npSeek(long ms) {
            np.seek(ms);
        }

        @JavascriptInterface
        public void npMute(boolean muted) {
            np.mute(muted);
        }

        /** The viewer's sound and subtitle languages (see NativePlayer.prefs), used for every file opened after this. */
        @JavascriptInterface
        public void npPrefs(String audioLang, String textLang) {
            np.prefs(audioLang, textLang);
        }

        @JavascriptInterface
        public void npTrack(String kind, int group, int track) {
            np.select(kind, group, track);
        }

        /** Put the backup player's picture in a window (the guide's little TV), or back to full screen when w is 0. */
        @JavascriptInterface
        public void npRect(final int left, final int top, final int w, final int h) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    FrameLayout.LayoutParams lp = w > 0 && h > 0
                            ? new FrameLayout.LayoutParams(w, h)
                            : new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT);
                    if (w > 0 && h > 0) {
                        lp.gravity = android.view.Gravity.TOP | android.view.Gravity.START;
                        lp.leftMargin = left;
                        lp.topMargin = top;
                    }
                    videoSurface.setLayoutParams(lp);
                }
            });
        }

        /** A trailer in a card: the picture covers the card at its own shape, centred, rather than stretched to the card's
         *  (the page around the card hides what spills over). */
        @JavascriptInterface
        public void npRectFill(final int left, final int top, final int w, final int h) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    if (w <= 0 || h <= 0) return;
                    float ar = np.aspect();
                    int sw = w, sh = h;
                    if ((float) w / h > ar) sh = Math.round(w / ar); else sw = Math.round(h * ar);
                    FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(sw, sh);
                    lp.gravity = android.view.Gravity.TOP | android.view.Gravity.START;
                    lp.leftMargin = left - (sw - w) / 2;
                    lp.topMargin = top - (sh - h) / 2;
                    videoSurface.setLayoutParams(lp);
                }
            });
        }

        @JavascriptInterface
        public void npStop() {
            np.stop();
        }

        @JavascriptInterface
        public boolean kvSet(String key, String value) {
            KvStore k = store();
            return k != null && k.set(key, value);
        }

        @JavascriptInterface
        public void kvRemove(String key) {
            KvStore k = store();
            if (k != null) {
                k.remove(key);
            }
        }

        @JavascriptInterface
        public String kvKeys() {
            KvStore k = store();
            return k == null ? "" : k.keys();
        }

        private KvStore store() {
            return kvStore();
        }

        /** Throws away the pictures the page has downloaded (posters, backdrops, stills). They come back when needed. */
        @JavascriptInterface
        public void clearImages() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    try { web.clearCache(true); } catch (Exception e) { /* nothing to clear */ }
                    new Thread(new Runnable() { @Override public void run() { images().clear(); } }).start();
                }
            });
        }

        @JavascriptInterface
        public void get(final int id, final String url) {
            http.execute(new Runnable() {
                @Override
                public void run() {
                    int status = 0;
                    String body = "";
                    HttpURLConnection c = null;
                    try {
                        if (url == null || !(url.startsWith(ALLOWED_PREFIX) || url.startsWith(ALLOWED_PREFIX_2)
                                || url.startsWith(ALLOWED_PREFIX_3) || url.startsWith(ALLOWED_PREFIX_4) || url.startsWith(ALLOWED_PREFIX_5)
                                || url.startsWith(WEATHER_PREFIX) || url.startsWith(OTD_PREFIX))) {
                            throw new SecurityException("blocked url");
                        }
                        c = (HttpURLConnection) new URL(url).openConnection();
                        c.setConnectTimeout(20000);
                        c.setReadTimeout(url.contains("/data/library.json") ? 90000 : 30000);
                        c.setRequestProperty("User-Agent", "BritishTV/1.0 (Android TV)");
                        status = c.getResponseCode();
                        InputStream in = status >= 200 && status < 300 ? c.getInputStream() : c.getErrorStream();
                        if (in != null) {
                            boolean ok = status >= 200 && status < 300;
                            // An item's metadata lists every file with its checksums: megabytes of fields the page never
                            // reads. Keep only what it uses, as the response is read, so the big string is never built.
                            body = ok && url.contains("/metadata/") ? trimMetadata(in) : readAll(in);
                            in.close();
                        }
                    } catch (Exception e) {
                        status = 0;
                        body = "";
                    } finally {
                        if (c != null) {
                            c.disconnect();
                        }
                    }
                    final String js = "window.__http(" + id + "," + status + "," + JSONObject.quote(body) + ")";
                    main.post(new Runnable() {
                        @Override
                        public void run() {
                            if (web != null) {
                                web.evaluateJavascript(js, null);
                            }
                        }
                    });
                }
            });
        }

        /**
         * GET for the experimental Stremio addons: any https address the person added themselves, never a private or
         * local one, at most 3 MB back. Answers window.__http(id, status, body) like get().
         */
        @JavascriptInterface
        public void addonGet(final int id, final String url) {
            http.execute(new Runnable() {
                @Override
                public void run() {
                    int status = 0;
                    String body = "";
                    HttpURLConnection c = null;
                    try {
                        if (url == null || !url.startsWith("https://")) {
                            throw new SecurityException("https only");
                        }
                        java.net.InetAddress ia = java.net.InetAddress.getByName(new URL(url).getHost());
                        if (ia.isAnyLocalAddress() || ia.isLoopbackAddress() || ia.isSiteLocalAddress() || ia.isLinkLocalAddress()) {
                            throw new SecurityException("local address");
                        }
                        c = (HttpURLConnection) new URL(url).openConnection();
                        c.setConnectTimeout(10000);
                        c.setReadTimeout(15000);
                        c.setRequestProperty("User-Agent", "BritishTV/1.0 (Android TV)");
                        c.setRequestProperty("Accept", "application/json");
                        status = c.getResponseCode();
                        InputStream in = status >= 200 && status < 300 ? c.getInputStream() : c.getErrorStream();
                        if (in != null) {
                            ByteArrayOutputStream bo = new ByteArrayOutputStream();
                            byte[] buf = new byte[8192];
                            int n;
                            boolean tooBig = false;
                            while ((n = in.read(buf)) > 0) {
                                if (bo.size() + n > 3 * 1024 * 1024) {
                                    tooBig = true;                       // over 3 MB: not kept (a cut-off answer could not be read anyway)
                                    break;
                                }
                                bo.write(buf, 0, n);
                            }
                            in.close();
                            if (tooBig) {
                                status = 413;
                                body = "";
                            } else {
                                body = bo.toString("UTF-8");
                            }
                        }
                    } catch (Exception e) {
                        status = 0;
                        body = "";
                    } finally {
                        if (c != null) {
                            c.disconnect();
                        }
                    }
                    final String js = "window.__http(" + id + "," + status + "," + JSONObject.quote(body) + ")";
                    main.post(new Runnable() {
                        @Override
                        public void run() {
                            if (web != null) {
                                web.evaluateJavascript(js, null);
                            }
                        }
                    });
                }
            });
        }

        /** A request with a method, headers and a body, for TheTVDB and Simkl only (logins are a POST; the rest send a bearer token). */
        @JavascriptInterface
        public void httpx(final int id, final String method, final String url, final String headers, final String reqBody) {
            http.execute(new Runnable() {
                @Override
                public void run() {
                    int status = 0;
                    String body = "";
                    HttpURLConnection c = null;
                    try {
                        if (url == null || !(url.startsWith(TVDB_PREFIX) || url.startsWith(SIMKL_PREFIX) || url.startsWith(DTDD_PREFIX))) {
                            throw new SecurityException("blocked url");
                        }
                        c = (HttpURLConnection) new URL(url).openConnection();
                        c.setConnectTimeout(20000);
                        c.setReadTimeout(30000);
                        c.setRequestMethod("POST".equals(method) ? "POST" : "GET");
                        c.setRequestProperty("User-Agent", "BritishTV/1.0 (Android TV)");
                        if (headers != null && headers.length() > 1) {
                            JSONObject h = new JSONObject(headers);
                            java.util.Iterator<String> it = h.keys();
                            while (it.hasNext()) {
                                String k = it.next();
                                c.setRequestProperty(k, h.getString(k));
                            }
                        }
                        if ("POST".equals(method) && reqBody != null) {
                            c.setDoOutput(true);
                            OutputStream o = c.getOutputStream();
                            o.write(reqBody.getBytes("UTF-8"));
                            o.close();
                        }
                        status = c.getResponseCode();
                        InputStream in = status >= 200 && status < 300 ? c.getInputStream() : c.getErrorStream();
                        if (in != null) {
                            body = readAll(in);
                            in.close();
                        }
                    } catch (Exception e) {
                        status = 0;
                        body = "";
                    } finally {
                        if (c != null) {
                            c.disconnect();
                        }
                    }
                    final String js = "window.__http(" + id + "," + status + "," + JSONObject.quote(body) + ")";
                    main.post(new Runnable() {
                        @Override
                        public void run() {
                            if (web != null) {
                                web.evaluateJavascript(js, null);
                            }
                        }
                    });
                }
            });
        }

        /**
         * Buffer a programme ahead of the picture and give back the address to play. Returns the original address
         * when buffering is off or cannot be set up, so playback is never worse than before.
         */
        @JavascriptInterface
        public String buffer(String url, int megabytes) {
            MediaCache c = cache;
            if (c == null || url == null || megabytes <= 0 || !url.startsWith(ALLOWED_PREFIX)) {
                return url;
            }
            String local = c.start(url, (long) megabytes * 1024L * 1024L);
            return local != null ? local : url;
        }

        /** Stop buffering and delete what was kept. */
        @JavascriptInterface
        public void release() {
            MediaCache c = cache;
            if (c != null) {
                c.release();
            }
        }

        /** What the buffer has been doing, for the debug log. */
        @JavascriptInterface
        public String cacheLog() {
            MediaCache c = cache;
            return c != null ? c.log() : "";
        }

        /** Debug Live view on: returns the address to open (with its code), or "". */
        @JavascriptInterface
        public String liveStart() {
            if (live == null) {
                live = new LiveView(MainActivity.this, root, new LiveView.Keys() {
                    @Override
                    public void press(String key) {
                        sendKey(key, false);
                    }
                });
            }
            return live.start();
        }

        @JavascriptInterface
        public void liveStop() {
            if (live != null) {
                live.stop();
            }
        }

        /** Pages asked for from the browser since the last call ("epg", "gaps", "log", with ":fresh" to redo), or "". */
        @JavascriptInterface
        public String liveWanted() {
            return live != null ? live.takeWanted() : "";
        }

        /** The text for a page asked for from the browser. */
        @JavascriptInterface
        public void liveBlob(String name, String text) {
            if (live != null) {
                live.putBlob(name, text);
            }
        }

        /** The debug text the Live view page shows beside the picture. */
        @JavascriptInterface
        public void liveState(String text) {
            if (live != null) {
                live.setState(text);
            }
        }

        /** Experimental > Open debug address: on, the log and Live view addresses carry no code. */
        @JavascriptInterface
        public void debugOpen(boolean on) {
            LogServer.open = on;
        }

        /** Put the debug log on the home network. Returns the address to open on a phone or computer, or "". */
        @JavascriptInterface
        public String shareLog(String text) {
            return logs.share(text);
        }

        /** The Telly Addicts addon's YouTube search: answers window.__http(id, 200, {items: [...]}) like get(). */
        @JavascriptInterface
        public void ytSearch(final int id, final String query) {
            http.execute(new Runnable() {
                @Override
                public void run() {
                    final String js = "window.__http(" + id + ",200," + JSONObject.quote(NewPipeSource.search(query, 2)) + ")";
                    main.post(new Runnable() {
                        @Override
                        public void run() {
                            if (web != null) {
                                web.evaluateJavascript(js, null);
                            }
                        }
                    });
                }
            });
        }

        /** Freeview: whether the official app [pkg] is installed, at least version [minVer] ("" for any), and opens [url] itself. */
        @JavascriptInterface
        public boolean appCan(String pkg, String url, String minVer) {
            try {
                android.content.Intent i = new android.content.Intent(android.content.Intent.ACTION_VIEW, android.net.Uri.parse(url)).setPackage(pkg);
                if (getPackageManager().queryIntentActivities(i, 0).isEmpty()) return false;
                if (minVer == null || minVer.isEmpty()) return true;
                String[] have = getPackageManager().getPackageInfo(pkg, 0).versionName.split("\\."), want = minVer.split("\\.");
                for (int k = 0; k < want.length; k++) {
                    int h = k < have.length ? Integer.parseInt(have[k].replaceAll("\\D.*", "")) : 0, w = Integer.parseInt(want[k]);
                    if (h != w) return h > w;
                }
                return true;
            } catch (Exception e) { return false; }
        }

        /** Freeview: opens [url] in the official app [pkg], which plays the channel. */
        @JavascriptInterface
        public boolean appOpen(String pkg, String url) {
            try {
                startActivity(new android.content.Intent(android.content.Intent.ACTION_VIEW, android.net.Uri.parse(url)).setPackage(pkg)
                        .addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK));
                return true;
            } catch (Exception e) { return false; }
        }

        /** A YouTube trailer as one playable mp4 (picture and sound) for a Back to the Future card: answers window.__http(id, 200, url), "" when none. */
        @JavascriptInterface
        public void ytTrailer(final int id, final String videoId) {
            http.execute(new Runnable() {
                @Override
                public void run() {
                    String url = videoId != null && videoId.matches("[A-Za-z0-9_-]{6,20}") ? NewPipeSource.muxed(videoId) : "";
                    final String js = "window.__http(" + id + ",200," + JSONObject.quote(url) + ")";
                    main.post(new Runnable() {
                        @Override
                        public void run() {
                            if (web != null) {
                                web.evaluateJavascript(js, null);
                            }
                        }
                    });
                }
            });
        }

        /** Start waiting for an addon link from a phone, with this 4-digit code. Returns the address to open, or "". */
        @JavascriptInterface
        public String addonInbox(String code) {
            return addonInbox.open(code);
        }

        /** The addon link a phone sent (once), or "". */
        @JavascriptInterface
        public String addonTake() {
            return addonInbox.take();
        }

        @JavascriptInterface
        public void addonStop() {
            addonInbox.stop();
        }

        @JavascriptInterface
        public String device() {
            return android.os.Build.MANUFACTURER + " " + android.os.Build.MODEL + ", Android " + android.os.Build.VERSION.RELEASE;
        }

        /**
         * Ask archive.org about a file that would not play: the status it answers with, what it says the file is,
         * how big, and the first bytes, which say whether it really is an mp4. Answers window.__probe(id, text).
         */
        @JavascriptInterface
        public void probe(final int id, final String url) {
            http.execute(new Runnable() {
                @Override
                public void run() {
                    String out;
                    HttpURLConnection c = null;
                    try {
                        if (url == null || !url.startsWith(ALLOWED_PREFIX)) {
                            throw new SecurityException("blocked url");
                        }
                        c = (HttpURLConnection) new URL(url).openConnection();
                        c.setConnectTimeout(15000);
                        c.setReadTimeout(20000);
                        c.setRequestProperty("User-Agent", "BritishTV/1.0 (Android TV)");
                        c.setRequestProperty("Range", "bytes=0-15");
                        int status = c.getResponseCode();
                        StringBuilder b = new StringBuilder();
                        b.append("archive.org says ").append(status);
                        String type = c.getHeaderField("Content-Type");
                        if (type != null) {
                            b.append(", type ").append(type);
                        }
                        String range = c.getHeaderField("Content-Range");
                        if (range != null && range.contains("/")) {
                            b.append(", size ").append(range.substring(range.indexOf('/') + 1)).append(" bytes");
                        }
                        String host = c.getURL() != null ? c.getURL().getHost() : null;
                        if (host != null) {
                            b.append(", served by ").append(host);
                        }
                        if (status >= 200 && status < 300) {
                            InputStream in = c.getInputStream();
                            byte[] first = new byte[16];
                            int n = 0, r;
                            while (n < first.length && (r = in.read(first, n, first.length - n)) > 0) {
                                n += r;
                            }
                            in.close();
                            StringBuilder sig = new StringBuilder();
                            for (int i = 4; i < n && i < 12; i++) {
                                char ch = (char) (first[i] & 0xff);
                                sig.append(ch >= 32 && ch < 127 ? ch : '.');
                            }
                            b.append(", starts \"").append(sig).append('"');
                        }
                        out = b.toString();
                    } catch (Exception e) {
                        out = "could not ask archive.org: " + e;
                    } finally {
                        if (c != null) {
                            c.disconnect();
                        }
                    }
                    final String js = "window.__probe && window.__probe(" + id + "," + JSONObject.quote(out) + ")";
                    main.post(new Runnable() {
                        @Override
                        public void run() {
                            if (web != null) {
                                web.evaluateJavascript(js, null);
                            }
                        }
                    });
                }
            });
        }

        /**
         * Say what archive.org knows about an item and one file in it: its title, who uploaded it, its language and
         * collections, the start of its description, and the file's length and picture size. This is what shows whether
         * a programme is the one it is called, or an upload with the same name that is something else entirely.
         * Answers window.__probe(id, text).
         */
        @JavascriptInterface
        public void probeItem(final int id, final String item, final String file) {
            http.execute(new Runnable() {
                @Override
                public void run() {
                    String out;
                    HttpURLConnection c = null;
                    try {
                        if (item == null || item.indexOf('/') >= 0) {
                            throw new SecurityException("bad item");
                        }
                        c = (HttpURLConnection) new URL("https://archive.org/metadata/" + java.net.URLEncoder.encode(item, "UTF-8")).openConnection();
                        c.setConnectTimeout(15000);
                        c.setReadTimeout(30000);
                        c.setRequestProperty("User-Agent", "BritishTV/1.0 (Android TV)");
                        int status = c.getResponseCode();
                        out = status == 200 ? describeItem(c.getInputStream(), file) : "archive.org says " + status + " for the item";
                    } catch (Exception e) {
                        out = "could not ask archive.org about the item: " + e;
                    } finally {
                        if (c != null) {
                            c.disconnect();
                        }
                    }
                    final String js = "window.__probe && window.__probe(" + id + "," + JSONObject.quote(out) + ")";
                    main.post(new Runnable() {
                        @Override
                        public void run() {
                            if (web != null) {
                                web.evaluateJavascript(js, null);
                            }
                        }
                    });
                }
            });
        }

        @JavascriptInterface
        public void exit() {
            main.post(new Runnable() {
                @Override
                public void run() {
                    finish();
                }
            });
        }
    }

    private static String readAll(InputStream in) throws java.io.IOException {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[16384];
        int n;
        while ((n = in.read(buf)) > 0) {
            out.write(buf, 0, n);
            if (out.size() > MAX_BODY_BYTES) {
                throw new java.io.IOException("response too large");
            }
        }
        return out.toString("UTF-8");
    }

    /**
     * Reads an archive.org item metadata response and writes back only the fields the page uses:
     * is_dark, metadata.title, metadata["access-restricted-item"], and name/size/length/format per file.
     * Streamed, so a box set listing thousands of files never becomes a multi-megabyte string.
     */
    private static String trimMetadata(InputStream in) throws java.io.IOException {
        JsonReader r = new JsonReader(new InputStreamReader(in, "UTF-8"));
        StringBuilder files = new StringBuilder("[");
        String title = null, restricted = null;
        boolean dark = false;
        int kept = 0;
        r.beginObject();
        while (r.hasNext()) {
            String top = r.nextName();
            if ("is_dark".equals(top)) {
                // the page treats any value here as "unavailable", so only a real yes is passed on
                String d = str(r);
                dark = d != null && !"false".equalsIgnoreCase(d) && !"0".equals(d);
            } else if ("metadata".equals(top) && r.peek() == JsonToken.BEGIN_OBJECT) {
                r.beginObject();
                while (r.hasNext()) {
                    String k = r.nextName();
                    if ("title".equals(k)) {
                        title = str(r);
                    } else if ("access-restricted-item".equals(k)) {
                        restricted = str(r);
                    } else {
                        r.skipValue();
                    }
                }
                r.endObject();
            } else if ("files".equals(top) && r.peek() == JsonToken.BEGIN_ARRAY) {
                r.beginArray();
                while (r.hasNext()) {
                    r.beginObject();
                    String name = null, size = null, len = null, format = null;
                    while (r.hasNext()) {
                        String k = r.nextName();
                        if ("name".equals(k)) {
                            name = str(r);
                        } else if ("size".equals(k)) {
                            size = str(r);
                        } else if ("length".equals(k)) {
                            len = str(r);
                        } else if ("format".equals(k)) {
                            format = str(r);
                        } else {
                            r.skipValue();
                        }
                    }
                    r.endObject();
                    if (name == null) {
                        continue;
                    }
                    if (kept++ > 0) {
                        files.append(',');
                    }
                    files.append('{').append("\"name\":").append(JSONObject.quote(name));
                    if (size != null) {
                        files.append(",\"size\":").append(JSONObject.quote(size));
                    }
                    if (len != null) {
                        files.append(",\"length\":").append(JSONObject.quote(len));
                    }
                    if (format != null) {
                        files.append(",\"format\":").append(JSONObject.quote(format));
                    }
                    files.append('}');
                }
                r.endArray();
            } else {
                r.skipValue();
            }
        }
        r.endObject();
        files.append(']');
        StringBuilder out = new StringBuilder("{\"metadata\":{");
        out.append("\"title\":").append(title == null ? "\"\"" : JSONObject.quote(title));
        if (restricted != null) {
            out.append(",\"access-restricted-item\":").append(JSONObject.quote(restricted));
        }
        out.append('}');
        if (dark) {
            out.append(",\"is_dark\":true");
        }
        out.append(",\"files\":").append(files).append('}');
        return out.toString();
    }

    /** Any scalar as a string (archive.org writes numbers and booleans both ways). */
    private static String megabytes(String size) {
        try {
            return (Long.parseLong(size.trim()) / 1048576) + " MB";
        } catch (Exception e) {
            return "size ?";
        }
    }

    /** A JSON value as short text: a string or number as it is, a list joined, anything else nothing. */
    private static String flat(JsonReader r, int max) throws java.io.IOException {
        JsonToken t = r.peek();
        if (t == JsonToken.BEGIN_ARRAY) {
            StringBuilder b = new StringBuilder();
            r.beginArray();
            int n = 0;
            while (r.hasNext()) {
                String s = str(r);
                if (s != null && n++ < 8) {
                    b.append(b.length() > 0 ? ", " : "").append(s);
                }
            }
            r.endArray();
            return clip(b.toString(), max);
        }
        return clip(str(r), max);
    }

    private static String clip(String s, int max) {
        if (s == null) {
            return null;
        }
        s = s.replaceAll("<[^>]*>", " ").replaceAll("\\s+", " ").trim();
        return s.length() > max ? s.substring(0, max) + "..." : s;
    }

    /** What an item's metadata says about it, and about one file in it, in a line for the debug log. */
    private static String describeItem(InputStream in, String file) throws java.io.IOException {
        JsonReader r = new JsonReader(new InputStreamReader(in, "UTF-8"));
        StringBuilder b = new StringBuilder();
        String fileInfo = "that file is not listed";
        int files = 0;
        r.beginObject();
        while (r.hasNext()) {
            String top = r.nextName();
            if ("metadata".equals(top) && r.peek() == JsonToken.BEGIN_OBJECT) {
                r.beginObject();
                while (r.hasNext()) {
                    String k = r.nextName();
                    String label = null;
                    int max = 120;
                    if ("title".equals(k)) {
                        label = "title";
                    } else if ("creator".equals(k)) {
                        label = "creator";
                    } else if ("uploader".equals(k)) {
                        label = "uploader";
                    } else if ("language".equals(k)) {
                        label = "language";
                    } else if ("country".equals(k)) {
                        label = "country";
                    } else if ("collection".equals(k)) {
                        label = "collections";
                    } else if ("subject".equals(k)) {
                        label = "subjects";
                    } else if ("date".equals(k)) {
                        label = "date";
                    } else if ("addeddate".equals(k)) {
                        label = "uploaded";
                    } else if ("description".equals(k)) {
                        label = "description";
                        max = 260;
                    }
                    if (label == null) {
                        r.skipValue();
                    } else {
                        String v = flat(r, max);
                        if (v != null && v.length() > 0) {
                            b.append(b.length() > 0 ? " | " : "").append(label).append(": ").append(v);
                        }
                    }
                }
                r.endObject();
            } else if ("files".equals(top) && r.peek() == JsonToken.BEGIN_ARRAY) {
                r.beginArray();
                while (r.hasNext()) {
                    r.beginObject();
                    String name = null, format = null, size = null, len = null, w = null, h = null;
                    while (r.hasNext()) {
                        String k = r.nextName();
                        if ("name".equals(k)) {
                            name = str(r);
                        } else if ("format".equals(k)) {
                            format = str(r);
                        } else if ("size".equals(k)) {
                            size = str(r);
                        } else if ("length".equals(k)) {
                            len = str(r);
                        } else if ("width".equals(k)) {
                            w = str(r);
                        } else if ("height".equals(k)) {
                            h = str(r);
                        } else {
                            r.skipValue();
                        }
                    }
                    r.endObject();
                    files++;
                    if (name != null && name.equals(file)) {
                        fileInfo = "FILE " + format + ", " + megabytes(size)
                                + (len != null ? ", length " + len + "s" : "") + (w != null ? ", " + w + "x" + h : "");
                    }
                }
                r.endArray();
            } else {
                r.skipValue();
            }
        }
        r.endObject();
        return b + " | " + fileInfo + " | " + files + " files in the item";
    }

    private static String str(JsonReader r) throws java.io.IOException {
        JsonToken t = r.peek();
        if (t == JsonToken.NULL) {
            r.nextNull();
            return null;
        }
        if (t == JsonToken.BOOLEAN) {
            return String.valueOf(r.nextBoolean());
        }
        if (t == JsonToken.BEGIN_ARRAY || t == JsonToken.BEGIN_OBJECT) {
            r.skipValue();
            return null;
        }
        return r.nextString();
    }
}
