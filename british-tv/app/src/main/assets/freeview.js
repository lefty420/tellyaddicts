/* Freeview: the channels with an official open stream, at their Freeview numbers (as of 18 November 2026).
 * sky: the channel's id in Sky's public listings (awk.epgsky.com); none for the few Sky does not list.
 * logo: a file in the open tv-logo/tv-logos set. BBC streams are the BBC's own (UK only, needs a TV licence).
 * GB News and TalkTV are left out on purpose. */
(function (root) {
  'use strict';
  var BBC = 'https://vs-hls-push-uk-live.akamaized.net/x=4/i=urn:bbc:pips:service:', BBCB = 'https://vs-hls-pushb-uk-live.akamaized.net/x=4/i=urn:bbc:pips:service:', HD = '/pc_hd_abr_v2.m3u8';
  root.FREEVIEW = [
    { n: 1, name: 'BBC One', sky: '3000', logo: 'bbc-one-uk', url: BBC + 'bbc_one_london' + HD },
    { n: 2, name: 'BBC Two', sky: '2075', logo: 'bbc-two-uk', url: BBC + 'bbc_two_hd' + HD },
    { n: 7, name: 'BBC Three', sky: '2080', logo: 'bbc-three-uk', url: BBCB + 'bbc_three_hd' + HD },
    { n: 9, name: 'BBC Four', sky: '2086', logo: 'bbc-four-uk', url: BBCB + 'bbc_four_hd' + HD },
    { n: 16, name: 'QVC', logo: 'qvc-uk', url: 'https://qvcuk-live.akamaized.net/hls/live/2097112/qvc/master.m3u8' },
    { n: 22, name: 'TJC', sky: '1113', logo: 'tjc-the-jewellery-channel-uk', url: 'https://cdn-shop-lc-01.akamaized.net/Content/HLS_HLS/Live/channel(TJCOTT)/index.m3u8' },
    { n: 64, name: 'Blaze', sky: '1065', logo: 'blaze-uk', url: 'https://live-blaze-ssai.simplestreamcdn.com/v1/master/774d979dd66704abea7c5b62cb34c6815fda0d35/blaze-live-broadcast-scte/index.m3u8' },
    { n: 73, name: 'HobbyMaker', url: 'https://lo3.gemporia.com/abrhobbymakerukgfx/smil:livestreamFullHD.smil/playlist.m3u8' },
    { n: 201, name: 'CBBC', sky: '2078', logo: 'bbc-cbbc-uk', url: BBCB + 'cbbc_hd' + HD },
    { n: 202, name: 'CBeebies', sky: '2088', logo: 'bbc-cbeebies-uk', url: BBCB + 'cbeebies_hd' + HD },
    { n: 205, name: 'Pop', logo: 'pop-uk', url: 'https://amg01753-narrativeentert-popkids-lggb-xyy5k.amagi.tv/ts-eu-w1-n2/playlist/amg01753-narrativeentert-popkids-lggb/playlist.m3u8' },
    { n: 206, name: 'Tiny Pop', logo: 'tiny-pop-uk', url: 'https://amg01753-narrativeuk-amg01753c1-lg-gb-1830.playouts.now.amagi.tv/playlist/amg01753-narrativeuk-tinypop-lggb/playlist.m3u8' },
    { n: 207, name: 'Pop Up', url: 'https://amg01753-amg01753c9-samsung-gb-8005.playouts.now.amagi.tv/ts-eu-w1-n2/playlist/amg01753-narrativeuk-popup-samsunggb/playlist.m3u8' },
    { n: 231, name: 'BBC News', sky: '2085', logo: 'bbc-news-uk', url: BBC + 'bbc_news_channel_hd' + HD },
    { n: 232, name: 'BBC Parliament', sky: '3020', logo: 'bbc-parliament-uk', url: BBCB + 'bbc_parliament' + HD }
  ];
  root.FREEVIEW_LOGOS = 'https://raw.githubusercontent.com/tv-logo/tv-logos/main/countries/united-kingdom/';
})(typeof window !== 'undefined' ? window : this);
