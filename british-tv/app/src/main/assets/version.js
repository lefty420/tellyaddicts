// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.56.19",
  "version": "0.56.19",
  "code": 5619,
  "date": "2026-12-04",
  "notes": [
    "**Back to the Future cards come alive.** The highlighted title widens from its poster to its backdrop with its logo, and after 5 seconds its trailer plays in that card, with sound (from YouTube, through the app's own NewPipe look-up). Moving on, opening a menu or the title, or leaving On Demand stops it, and it never starts while something is playing in the small window. New APK.",
    "**Pictures are kept on the TV.** Posters, backdrops and logos are now saved on the TV once they have been downloaded (300 MB at most, the oldest going first), instead of being fetched again every time the app starts, and a row's backdrops start loading as soon as it is on screen, so a card widens without the lag. Options > Artwork's clear button empties it too.",
    "**Simkl rows have backdrops and logos**, from Stremio's picture service by IMDb number, so they widen like the rest of Back to the Future."
  ],
  "history": [
    {
      "name": "Alpha 0.56.18",
      "date": "2026-12-02",
      "notes": [
        "**One look for On Demand.** Everything that opens over On Demand now matches it, instead of taking the TV guide's theme (the Eighties purple and pink): Find sources, the addon and Simkl screens, the hold-OK menu (now a card in the top right over the page), Options and the Info page all use the same dark ground, the same type and one yellow highlight. The rainbow underlines are yellow too, a card's year or decade is always bottom right (certificate top left), and a film page's buttons stay on one line (Cast & info, Save). The TV guide keeps the theme you chose."
      ]
    },
    {
      "name": "Alpha 0.56.17",
      "date": "2026-12-01",
      "notes": [
        "**Favourites shows your favourite titles again.** It only showed a title once the channel it came from happened to be loaded, so most of the list stayed hidden, and titles added from some rows never showed at all. It now loads those channels itself and finds titles saved without a channel.",
        "**Add to favourites everywhere.** It is now in the hold-OK menu of Back to the Future (and its page has a Favourite button), On now (the show that is on) and a channel's schedule, as well as On Demand and the TV guide. Back to the Future titles are kept with their own details, so they show in Favourites too.",
        "**Remove from favourites in Favourites always works**: hold OK on a title there and Remove from favourites is in the menu even if the title will not open."
      ]
    },
    {
      "name": "Alpha 0.56.16",
      "date": "2026-12-01",
      "notes": [
        "**Mark as watched and Mark as unwatched in Back to the Future.** Hold OK on a title: on a film it marks the film, on a series the episode you were last on (or the whole show). It is kept on the TV and, when you are signed in to Simkl, on Simkl too.",
        "**Nicer pop-up messages.** Every message (Removed from favourites, Marked as watched, Could not reach…) is now a card in the top-right corner, just under the On Demand bar, sliding in from the edge, instead of a box that moved between the top and bottom of the screen."
      ]
    },
    {
      "name": "Alpha 0.56.15",
      "date": "2026-12-01",
      "notes": [
        "**Only the exact episode in the sources.** Links for more than one episode (a two-part pilot such as Airwolf's S01E01E02, S01E01-02, S01E01-S01E02) are left out too when one episode is asked for, so Auto play can't start on the wrong part. Season packs and files with no episode number still pass."
      ]
    },
    {
      "name": "Alpha 0.56.14",
      "date": "2026-12-01",
      "notes": [
        "**Simkl in Back to the Future.** Options > Back to the Future > Simkl: press OK and sign in by scanning a QR code with your phone (no password on the TV). Your Simkl Watching, Plan to watch and Watched lists then appear as rows in Back to the Future, newest first, and a film or episode you play there to 85% is marked watched on Simkl. The app has its own Simkl app built in, so there's nothing else to enter. New APK (the app may now talk to api.simkl.com).",
        "**Find sources follows your addon order.** Links are grouped by addon in the order the addons are set in Options > Experimental > Addons, and within each addon listed by resolution, highest first; links that can't play stay at the bottom.",
        "**Wrong episodes are left out of the sources.** Some addons (Easynews++) answer with links for the whole show, so asking for Poirot S01E01 listed S11E01, S01E06, S02E01 and more ahead of the right one. A link whose name or file says it is a different episode (S11E01, 1x06) is now dropped before the list is made, in Find sources, Auto play and Use addons as a main source; season packs with no episode number stay.",
        "**Back to the Future films have their cast and More like this**, from TMDB (needs the TMDB key in Options > Artwork): the cast on the film's page, and a row of similar films you can open and play."
      ]
    },
    {
      "name": "Alpha 0.56.13",
      "date": "2026-12-01",
      "notes": [
        "**Find sources and Auto play with debrid up front.** In every hold-OK menu (On Demand, the TV guide, On now) they now sit on the first screen, right under Play, instead of under More. On now's menu has them for the programme that's on, and the Info page has a Find sources button.",
        "**On now and the guide keep following the schedule with addons.** With Use addons as a main source on, a live programme that played from an addon was treated as On Demand, so when it ended it stopped (\"That was the last episode\") instead of going on to the next programme in the channel's schedule. It now carries on like the guide.",
        "**Film pages: Find sources and Cast & more like this.** A film's page has a Find sources button, and Cast & more like this opens its Info page, with the cast (OK on a name for what else they are in) and similar films.",
        "**Back to the Future has a hold-OK menu**, on its rows and in the wall view: Play or Resume, Play from the start, Find sources, Remove from Continue watching, Open, Options.",
        "**Find sources shows each link's addon first and lists them by resolution**, 4K first, then 1080p, 720p and the rest, with links that can't play at the bottom. (From 0.56.14 the addons come in the order they are set in Options, each one's links by resolution.) Auto play still prefers 1080p. A 1080p copy with UHD in its name (\"UHD-BDRip 1080p\") now counts as 1080p, not 4K."
      ]
    },
    {
      "name": "Alpha 0.56.12",
      "date": "2026-11-29",
      "notes": [
        "**A smaller APK.** The app now carries the FFmpeg audio decoder for ARM TVs only (arm64-v8a and armeabi-v7a), dropping the two x86 copies that were only there for the Android emulator. The APK is about 2 MB smaller (11.6 to 9.8 MB); nothing changes on the TV.",
        "**The loading screens just say Tuning.** The start-up screen no longer counts the channels as they load (\"TUNING 3 / 66\", \"Loading channels 3 of 66\"); it says TUNING while the needle moves. With Use addons as a main source on, the loading screen says Tuning… instead of \"Scraping your debrid…\"."
      ]
    },
    {
      "name": "Alpha 0.56.11",
      "date": "2026-11-29",
      "notes": [
        "**Resume or start again in Back to the Future.** A part-watched title now has two buttons, like the rest of On Demand: Resume from where you stopped (with the time, and the episode for a series) or Play from the start (Restart the episode, for a series). Before, Play always carried on from where you left off. JavaScript only.",
        "**No more Classic BBC on the loading screen for addon titles.** A Back to the Future title, or anything picked with Find sources, borrows a channel to play on, so the loading screen and the playback bar showed that channel's name (Classic BBC, or whatever was on last). They now say Back to the Future or On Demand instead."
      ]
    }
  ]
};
