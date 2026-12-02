package app.britishtv;

import org.schabi.newpipe.extractor.MediaFormat;
import org.schabi.newpipe.extractor.NewPipe;
import org.schabi.newpipe.extractor.ServiceList;
import org.schabi.newpipe.extractor.downloader.Downloader;
import org.schabi.newpipe.extractor.downloader.Request;
import org.schabi.newpipe.extractor.downloader.Response;
import org.schabi.newpipe.extractor.exceptions.ReCaptchaException;
import org.schabi.newpipe.extractor.services.youtube.YoutubeParsingHelper;
import org.schabi.newpipe.extractor.stream.AudioStream;
import org.schabi.newpipe.extractor.stream.DeliveryMethod;
import org.schabi.newpipe.extractor.stream.StreamInfo;
import org.schabi.newpipe.extractor.stream.VideoStream;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.zip.GZIPInputStream;

/**
 * Asks YouTube directly, from this device's own connection, with the NewPipe extractor library (the one the NewPipe and
 * SmartTube apps use, kept up to date by its maintainers whenever YouTube changes something). It is the first source
 * YoutubeResolver tries; the public Piped and Invidious servers stay as the fall-back. Everything here is called on a
 * background thread and any failure, including the library being absent, ends up as an error text in the Result.
 */
final class NewPipeSource {
    private static boolean started = false;

    private NewPipeSource() {
    }

    /** The library asks the network through this: plain HttpURLConnection, no extra dependency. */
    private static final class Dl extends Downloader {
        @Override
        public Response execute(Request request) throws IOException, ReCaptchaException {
            HttpURLConnection c = (HttpURLConnection) new URL(request.url()).openConnection();
            c.setConnectTimeout(10000);
            c.setReadTimeout(15000);
            c.setRequestMethod(request.httpMethod());
            c.setRequestProperty("User-Agent", YoutubeResolver.UA);
            for (Map.Entry<String, List<String>> h : request.headers().entrySet()) {
                boolean first = true;
                for (String v : h.getValue()) {
                    if (first) {
                        c.setRequestProperty(h.getKey(), v);
                        first = false;
                    } else {
                        c.addRequestProperty(h.getKey(), v);
                    }
                }
            }
            // UK and EU: without the consent cookie YouTube answers a search with its consent page (the scraper sends the same)
            if (request.url().contains("youtube.com/") && c.getRequestProperty("Cookie") == null) {
                c.setRequestProperty("Cookie", "CONSENT=YES+1; SOCS=CAI");
            }
            if (c.getRequestProperty("Accept-Language") == null) {
                c.setRequestProperty("Accept-Language", "en-GB,en;q=0.9");
            }
            byte[] data = request.dataToSend();
            if (data != null) {
                c.setDoOutput(true);
                c.getOutputStream().write(data);
            }
            int code = c.getResponseCode();
            if (code == 429) {
                throw new ReCaptchaException("reCaptcha Challenge requested", request.url());
            }
            InputStream in = code >= 400 ? c.getErrorStream() : c.getInputStream();
            String body = "";
            if (in != null) {
                if ("gzip".equalsIgnoreCase(c.getContentEncoding())) {
                    in = new GZIPInputStream(in);
                }
                ByteArrayOutputStream buf = new ByteArrayOutputStream();
                byte[] chunk = new byte[16384];
                int n;
                while ((n = in.read(chunk)) > 0) {
                    buf.write(chunk, 0, n);
                }
                in.close();
                body = buf.toString("UTF-8");
            }
            Map<String, List<String>> heads = new HashMap<String, List<String>>();
            for (Map.Entry<String, List<String>> e : c.getHeaderFields().entrySet()) {
                if (e.getKey() != null) {
                    heads.put(e.getKey(), e.getValue());
                }
            }
            return new Response(code, c.getResponseMessage(), heads, body, c.getURL().toString());
        }
    }

    private static synchronized void init() {
        if (!started) {
            NewPipe.init(new Dl());
            YoutubeParsingHelper.setConsentAccepted(true);      // UK and EU: without the consent cookie YouTube answers with a consent page ("Could not get ytInitialData")
            started = true;
        }
    }

    /** Blocking. A trailer for a card in Back to the Future: the best single mp4 with picture and sound (720p at most), which the
     *  page's own video element can play, so the app's player and whatever it holds are left alone. "" when there is none. */
    static String muxed(String id) {
        try {
            init();
            StreamInfo info = StreamInfo.getInfo(ServiceList.YouTube, "https://www.youtube.com/watch?v=" + id);
            VideoStream best = null;
            int bh = 0;
            for (VideoStream f : info.getVideoStreams()) {
                if (!plain(f.getDeliveryMethod(), f.isUrl(), f.getFormat(), "mp4")) {
                    continue;
                }
                int h = YoutubeResolver.heightOf(f.getResolution());
                if (h <= 720 && (best == null || h > bh)) {
                    best = f;
                    bh = h;
                }
            }
            return best == null ? "" : best.getContent();
        } catch (Throwable t) {
            return "";
        }
    }

    /** Blocking. Picks the same way the public servers' answers are picked: a sharper picture-only file with a separate sound file, or the best single file. */
    static YoutubeResolver.Result resolve(String id) {
        YoutubeResolver.Result r = new YoutubeResolver.Result();
        try {
            init();
            StreamInfo info = StreamInfo.getInfo(ServiceList.YouTube, "https://www.youtube.com/watch?v=" + id);
            VideoStream vid = null, mux = null;
            AudioStream aud = null;
            int vh = 0, mh = 0;
            for (VideoStream f : info.getVideoStreams()) {
                if (!plain(f.getDeliveryMethod(), f.isUrl(), f.getFormat(), "mp4")) {
                    continue;
                }
                int h = YoutubeResolver.heightOf(f.getResolution());
                if (mux == null || h > mh) {
                    mux = f;
                    mh = h;
                }
            }
            for (VideoStream f : info.getVideoOnlyStreams()) {
                if (!plain(f.getDeliveryMethod(), f.isUrl(), f.getFormat(), "mp4")) {
                    continue;
                }
                String codec = f.getCodec();
                int h = YoutubeResolver.heightOf(f.getResolution());
                if (h <= 1080 && codec != null && codec.contains("avc1") && (vid == null || h > vh)) {
                    vid = f;
                    vh = h;
                }
            }
            for (AudioStream f : info.getAudioStreams()) {
                if (!plain(f.getDeliveryMethod(), f.isUrl(), f.getFormat(), "m4a")) {
                    continue;
                }
                if (aud == null || f.getAverageBitrate() > aud.getAverageBitrate()) {
                    aud = f;
                }
            }
            if (vid != null && aud != null && (mux == null || vh > mh)) {
                r.video = vid.getContent();
                r.audio = aud.getContent();
                r.height = vh;
                r.label = "NewPipe " + vh + "p picture + sound";
            } else if (mux != null) {
                r.video = mux.getContent();
                r.height = mh;
                r.label = "NewPipe " + mh + "p single file";
            } else {
                r.error = "NewPipe: no mp4 stream (" + info.getVideoStreams().size() + " muxed, " + info.getVideoOnlyStreams().size() + " picture-only, " + info.getAudioStreams().size() + " sound)";
            }
        } catch (Throwable t) {
            r.error = "NewPipe: " + t;
        }
        return r;
    }

    /** Blocking. YouTube's video results for a search, as a JSON list of {id, title, dur (seconds), channel}: the
     *  Telly Addicts addon's YouTube side (the scraper's youtube_source.search_videos), up to `pages` pages. */
    static String search(String query, int pages) {
        org.json.JSONArray out = new org.json.JSONArray();
        try {
            init();
            org.schabi.newpipe.extractor.StreamingService yt = ServiceList.YouTube;
            org.schabi.newpipe.extractor.linkhandler.SearchQueryHandler qh = yt.getSearchQHFactory().fromQuery(query,
                    java.util.Collections.singletonList(
                            org.schabi.newpipe.extractor.services.youtube.linkHandler.YoutubeSearchQueryHandlerFactory.VIDEOS), "");
            org.schabi.newpipe.extractor.search.SearchInfo info = org.schabi.newpipe.extractor.search.SearchInfo.getInfo(yt, qh);
            List<org.schabi.newpipe.extractor.InfoItem> items = new java.util.ArrayList<>(info.getRelatedItems());
            org.schabi.newpipe.extractor.Page next = info.getNextPage();
            for (int p = 1; p < pages && next != null; p++) {
                org.schabi.newpipe.extractor.ListExtractor.InfoItemsPage<org.schabi.newpipe.extractor.InfoItem> more =
                        org.schabi.newpipe.extractor.search.SearchInfo.getMoreItems(yt, qh, next);
                items.addAll(more.getItems());
                next = more.getNextPage();
            }
            for (org.schabi.newpipe.extractor.InfoItem it : items) {
                if (!(it instanceof org.schabi.newpipe.extractor.stream.StreamInfoItem)) {
                    continue;
                }
                org.schabi.newpipe.extractor.stream.StreamInfoItem s = (org.schabi.newpipe.extractor.stream.StreamInfoItem) it;
                String url = s.getUrl(), id = url == null ? "" : url.replaceAll(".*[?&]v=([\\w-]{11}).*", "$1");
                if (id.length() != 11) {
                    continue;
                }
                org.json.JSONObject o = new org.json.JSONObject();
                o.put("id", id);
                o.put("title", s.getName());
                o.put("dur", s.getDuration());
                o.put("channel", s.getUploaderName() == null ? "" : s.getUploaderName());
                out.put(o);
            }
        } catch (Throwable t) {
            return "{\"error\":" + org.json.JSONObject.quote(String.valueOf(t)) + ",\"items\":" + out + "}";
        }
        return "{\"items\":" + out + "}";
    }

    /** A plain file at one address in the wanted container (not a DASH or HLS manifest). */
    private static boolean plain(DeliveryMethod how, boolean isUrl, MediaFormat fmt, String suffix) {
        return how == DeliveryMethod.PROGRESSIVE_HTTP && isUrl && fmt != null && suffix.equalsIgnoreCase(fmt.getSuffix());
    }
}
