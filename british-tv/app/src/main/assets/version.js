// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.56.15",
  "version": "0.56.15",
  "code": 5615,
  "date": "2026-12-01",
  "notes": [
    "**Only the exact episode in the sources.** Links for more than one episode (a two-part pilot such as Airwolf's S01E01E02, S01E01-02, S01E01-S01E02) are left out too when one episode is asked for, so Auto play can't start on the wrong part. Season packs and files with no episode number still pass."
  ],
  "history": [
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
    },
    {
      "name": "Alpha 0.56.10",
      "date": "2026-11-29",
      "notes": [
        "**Sources on the bar knows which film is playing.** Something played from an addon (Back to the Future, Find sources) now keeps its IMDb number, so pressing Sources on the playback bar asks the addons for exactly that title. Before, it searched by name with the year taken off, which could find nothing or the wrong film. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.56.9",
      "date": "2026-11-29",
      "notes": [
        "**Up and Down don't change channel in On Demand.** While something from On Demand plays (a show, a film, a Back to the Future title), Up and Down on the d-pad bring up the playback bar instead of jumping to the next or previous channel. Playing from the TV guide, they change channel as before, and the remote's own Channel buttons still change channel everywhere. JavaScript only.",
        "**Hidden shows report (Options > Debug).** Lists every show and film hidden on this TV, with the date each was hidden (shows hidden before this version say so), and gives an address to open on a phone or computer on the same Wi-Fi with the list ready to send to the scraper, so they can be taken out of the library later. Nothing is removed yet."
      ]
    },
    {
      "name": "Alpha 0.56.8",
      "date": "2026-11-29",
      "notes": [
        "**Fix artwork asks the source you chose.** Scrape artwork on a show now goes to the artwork source set in Options > Artwork first (TMDB, if that's what you picked), then the other keyed source, and TVmaze last. Before, it only ever tried TheTVDB and TVmaze, so a TMDB setting was ignored and things like A Charlie Brown Christmas came back \"TVmaze has nothing\". On TMDB, a TV special that's filed as a film is found too. JavaScript only.",
        "**Game On is off the Kids tab.** It was on the teen channel's list, but the Game On in the library is the 1995 BBC sitcom, not a children's show. It stays on Comedy and 90s Sitcoms. A list change: it reaches the TV once pushed, no new APK needed.",
        "**Disney Shorts.** The classic Disney cartoons are one show now, Disney Shorts, instead of a dozen (Mickey Mouse, Donald Duck, Goofy, Pluto, Silly Symphonies and the rest). Inside it each character has its own section in place of seasons, with the cartoons in date order. The YouTube uploads filed as Disney Animated Shorts join it too. The Disney TV series (Gummi Bears, DuckTales, TaleSpin, Darkwing Duck, Goof Troop, Rescue Rangers, Gargoyles) stay shows of their own, and are now on the Disney channel as well as CITV and the cartoon channels (a list change: it reaches the TV once pushed). The cartoons' names are tidied too: no uploader's catalogue number in front (\"03B The Barn Dance Print\" is The Barn Dance) and no \"Print\", \"Colorized\", \"HD\" or file ending after. A character picked as another show on this TV with Choose the right show (Donald Duck as Disney Animated Shorts, say) still goes in Disney Shorts, and Disney Shorts has its own poster. On Demand's saved show lists are rebuilt once to pick this up."
      ]
    },
    {
      "name": "Alpha 0.56.7",
      "date": "2026-11-29",
      "notes": [
        "**The DeLorean leaves in a flash.** As it nears 88 mph the car glows in its own shape (no more see-through box around it), then vanishes in a burst of light with a bright streak along the road, leaving the fire trails behind.",
        "**Continue watching in Back to the Future.** The tab has its own Continue watching row at the top, kept apart from the main one: anything you start from a catalog addon goes in it, with a progress bar, and playing it again picks up where you left off (the same episode, for a series). A film watched to the end leaves the row; hold OK on a card to remove it by hand.",
        "**The DeLorean clears the snow in Back to the Future.** With Seasonal effects on, the pixel DeLorean drives across the bottom of the Back to the Future tab in place of Santa's snow plough. Everywhere else it's still Santa. JavaScript only."
      ]
    }
  ]
};
