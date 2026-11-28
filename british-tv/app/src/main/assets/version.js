// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.55.6",
  "version": "0.55.6",
  "code": 5506,
  "date": "2026-11-28",
  "notes": [
    "**More rows on the Films tab.** 1970s, 1980s and 1990s films, each in year order, then Action and adventure, Comedy, Drama, Horror, Thrillers and Sci-fi and fantasy (from the film channels), and War, Westerns, Romance, Crime and mystery, Animated, Family and Music films (from each film's details: these fill in a moment after the tab first opens, and are remembered). They're on the Films tab only, so Home stays as it was, and they hold every film (a row elsewhere stops at 150). The older Sci-fi and fantasy and Thrillers and horror rows, which repeated the new ones, are now on Home and Shows only. JavaScript only."
  ],
  "history": [
    {
      "name": "Alpha 0.55.5",
      "date": "2026-11-28",
      "notes": [
        "**On Demand no longer rebuilds every channel after new artwork.** Its saved index was tied to the revision of the shared artwork file, so every Send to TV app that touched art.json made every TV build all 62 channels again: the first genre row took 22 seconds and Continue watching 46 on the Streamer tonight. New artwork now only refreshes the pictures in the saved rows, which takes a moment. The first start of this version builds the index once more (its key changed). JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.55.4",
      "date": "2026-11-28",
      "notes": [
        "**Game shows: only the British version.** The Telly Addicts addon now skips American, Australian, Canadian and New Zealand versions of the game shows, the same way the scraper does: a copy naming a foreign presenter, network or channel (Bill Cullen's Blockbusters, David Ruprecht's Supermarket Sweep, BUZZR, GSN, NBC…) is left out, and for the shows whose foreign version is common and usually unlabelled (Supermarket Sweep, Blockbusters, Wheel of Fortune, Jeopardy, Whose Line Is It Anyway and others) a copy must show something British: a UK presenter or channel, \"UK\", \"Series 3\", a British date, a pound sign, or a year only the British version was on. On YouTube a video that doesn't name the show is left out too (woodcarving under \"Whittle\", Casualty 24-7 under \"Every Second Counts\"). The rules come from the scraper's new `uk_versions.py` through addon-rules.json; `tools/test_tellyaddon.js` checks the app agrees with the scraper (it did on all 11,227 game show copies). JavaScript only.",
        "In the scraper's library, 3,021 archive.org copies and 916 YouTube videos of game shows that weren't the British version (or weren't the show) were removed; they reach the TV with the next Send to TV app."
      ]
    },
    {
      "name": "Alpha 0.55.3",
      "date": "2026-11-28",
      "notes": [
        "**Daytime TV is off the Kids tab.** The Off School channel (Neighbours, Kilroy, This Morning, Changing Rooms, 999 Lifesavers and the like: telly for a day off school) was counted as children's TV, so its shows turned up on Kids and in \"Kids' TV and cartoons\". It now sits in the Entertainment row. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.55.2",
      "date": "2026-11-28",
      "notes": [
        "**Shows, Films and Kids each show their own titles.** They used to open on the same picture and Continue watching as Home, and their rows mixed TV and films (horror films under Shows, *The Tripods* on Films). Now each tab's big picture, Continue watching and rows hold only its kind: TV on Shows, films on Films, and on Kids the children's channels' shows and films up to a PG. \"A bit of everything\" stays on Home, and a row with nothing for a tab is left off it.",
        "**A clearer On Demand.** The top menu has a dark fade behind it and brighter tabs, so it reads over a light picture. The snow is faint behind the words on the left and full over the picture. The highlighted poster shows its name along the bottom. The decade badge moves to the bottom-left corner, off the posters' own titles. A title with no backdrop (every film has only a poster) shows its poster, whole, on the right of the big picture instead of a plain colour, so the Films tab gets a big picture too. Film rows count films, not shows.",
        "**Channels' filters look like buttons**, with a ▾ on the ones that change when pressed.",
        "**Favourites** names its list for what is in it (Shows, Films, or Shows and films), says Channels instead of Browse, and uses the same poster size as the rest of On Demand. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.55.1",
      "date": "2026-11-28",
      "notes": [
        "**Find sources lists your library's copies too.** Alongside what the addons find (debrid first), the list now shows the episode's own archive.org and YouTube copies from the library, marked *Library*, archive.org before YouTube. They're there at once, before the addons answer, and stay when an addon finds nothing. Picking one plays it the way On Demand does, with the other copies behind it if it fails. An addon result that is the same file as a library copy is listed once.",
        "**On Demand's Find sources and Auto play with debrid ask for the episode picked.** They always asked the addons for episode 1 of season 1, whichever episode was highlighted.",
        "**Every source says where it's from**, in the left-hand column: *Debrid*, *Telly Addicts* (the built-in addon), *Library*, or *Addon* for another addon that isn't a debrid service. The picture quality moves to the right, beside the size.",
        "**The Telly Addicts addon's sources say where they're from**: \"archive.org · file name\" or \"YouTube · video title\", short enough that the addon's name stays on the row (the upload's long title pushed it off).",
        "**No audiobooks from YouTube.** The scraper's YouTube junk words now include audiobooks, audio dramas and readings (\"read by\", \"narrated by\"); the Telly Addicts addon gets them through its rules, and looks again at what it found under the old rules. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.55",
      "date": "2026-11-28",
      "notes": [
        "**The Telly Addicts addon, built in.** The Telly Addict Scraper's search now runs on the TV itself, as an addon called *Telly Addicts addon* at the end of Options > Experimental > Addons (added once, on; turn it off or remove it like any other). Asked for an episode, it finds the show on TVmaze, searches the whole show once on archive.org and YouTube, and keeps only what the scraper would: the show's name in the title, no junk words or box sets, a sensible file size, no American or foreign-language copies, no video game recordings, and on YouTube only full episodes. Episodes are matched by their number, their air date, or their title. Everything found is remembered for a week, so the show's other episodes answer at once. archive.org copies come before YouTube ones.",
        "The first ask for a show takes about 10 seconds; the addon answers as soon as a copy of that episode turns up and carries on with the rest. No computer or server is needed, at home or away.",
        "**Its rules are the scraper's own.** The scraper's `addon_rules.py` writes them to `data/addon-rules.json`, sent with every Send to TV app, and a copy comes with the app. `tools/test_tellyaddon.js` checks the app reads uploads the way the scraper does (435 checks from the scraper's own answers).",
        "YouTube searches go through the app's YouTube library (NewPipe), as playback already does. Needs this APK."
      ]
    },
    {
      "name": "Alpha 0.54.51",
      "date": "2026-11-28",
      "notes": [
        "**An episode plays from the copies On Demand already has when no addon does.** On Demand puts every copy of an episode together (an addon's, archive.org's, YouTube's), but when the addon had nothing the app searched again by season and episode number. Copies numbered differently were never found: Top of the Pops on YouTube and archive.org is often numbered by year (S1976E30) where the guide and the addons use S13E30. The stored copies now play first, archive.org before YouTube.",
        "**The YouTube copy is also found by its broadcast date** when its numbers differ, for the guide's programmes too. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.54.50",
      "date": "2026-11-28",
      "notes": [
        "**No blank cards in On Demand.** A show no artwork service has a poster for (Mickey Mouse, Pluto, Goofy, Donald Duck, MTV Christmas, VHS Christmas and about 160 others) now shows a picture from one of its own uploads: the archive.org upload's picture, or else a YouTube video's thumbnail, the same order the copies play in. A real poster found later (the artwork scan, a pick, or the scraper) still takes its place. The Disney shorts get a frame from one of the cartoons instead of the plain title card.",
        "**Top of the Pops by year and date.** Its copies were numbered three different ways (S23E04, S1965E04, a date in the file name), so On Demand showed a \"Season 23\" beside \"1986\" and the same edition more than once. Every copy is now filed by its broadcast date: a season per year, the editions in date order, each one named by its date (\"25 September 1986\"), with every copy of an edition (archive.org, YouTube, an addon) together.",
        "**Top of the Pops has its own episode guide**, built from the TOTP Archive (totparchive.co.uk) by tools/totp_guide.py: every edition from 1964, with its presenters and each act, song and chart position. The TV reads it from tools/totp-guide.json on GitHub, so it arrives once that is pushed.",
        "On Demand's lists are built again once to pick this up. JavaScript only."
      ]
    }
  ]
};
