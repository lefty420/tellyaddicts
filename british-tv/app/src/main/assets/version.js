// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.55.9",
  "version": "0.55.9",
  "code": 5509,
  "date": "2026-11-28",
  "notes": [
    "**The hand-added films arrive on their own.** A TV only fetched data/filmdb-extra.json while it was building a film channel, so one whose film channels were already saved (the Streamer) never fetched it and kept showing 87 Christmas films. It's now checked a little after every start (at most every six hours), and when it has changed, the film channels are built again with the new films.",
    "**The Films row holds every film**, A to Z, from all the film channels (Kids Films and Christmas Movies too). It stopped at 150.",
    "**Film series stay together, in order**, in every film row and on the Channels page: A Nightmare on Elm Street, then Freddy's Revenge, then Dream Warriors and so on, where the first of them falls in the row. A film's series comes from TMDb (read once in the background and remembered); one TMDb doesn't put in a series is grouped by its title (Police Academy 2, Halloween III).",
    "**Films show their background at the top, never their poster.** Every film now has its TMDb backdrop (1,130 of 1,136, in data/filmdb-extra.json), and the big picture uses it; with none, the colour stands in. Picking the Films tab's big pictures no longer reads every film's details, which held the screen for three seconds when the tab opened. The film list (with the hand-added films and backdrops) loads a few seconds after start, so a TV with saved film channels gets them too.",
    "**Films show their clear logo** (the title as a picture) at the top when highlighted, not just when their page is open: 1,093 films have one in the film list, and for the rest the app fetches one from TMDb the first time the film is highlighted (with the TV's TMDb key) and remembers it. JavaScript only."
  ],
  "history": [
    {
      "name": "Alpha 0.55.8",
      "date": "2026-11-28",
      "notes": [
        "**284 more films from the 70s, 80s and 90s**, from the decade lists on mdblist (nobnobz/decades-70s, -80s and -90s-movies): every film the film database didn't have, with its certificate, genres, running time, summary, poster, logo and cast from TMDb, on The Video Shop (and Kids Films for U and PG family and animated films). They show in the Films tab's decade and genre rows and the film channels, and play through your addons. Explicit and erotic films on those lists were left out (Caligula, Emmanuelle, Salò, The Voyeur and the like), and a few with no certificate on TMDb don't show until they have one.",
        "The hand-added film list is kept in a file of its own on the TV (it's grown to hundreds of films). JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.55.7",
      "date": "2026-11-28",
      "notes": [
        "**24 more Christmas films**, from the Christmas list on mdblist (hdlists/christmas-movies): every film before 2000 that Christmas Movies didn't have, among them It's a Wonderful Life, Miracle on 34th Street, White Christmas, Holiday Inn, Meet Me in St. Louis, The Bishop's Wife, Scrooge (1951), Christmas in Connecticut, The Apartment, The Shop Around the Corner, Little Women (1994), and the Grinch, Charlie Brown, Rudolph, Frosty and Little Drummer Boy specials, each with its certificate, genres, running time, summary, poster, logo and cast from TMDb. Gremlins, Edward Scissorhands and Black Christmas (already in the Video Shop) are on Christmas Movies too. They have no file of their own, so they play through your addons (Magic EPG), like the other films without one.",
        "**Films can be added by hand** in `data/filmdb-extra.json`, which the app merges into the film database. The scraper never writes it, so nothing in it is lost when the scraper sends. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.55.6",
      "date": "2026-11-28",
      "notes": [
        "**More rows on the Films tab.** 1970s, 1980s and 1990s films, each in year order, then Action and adventure, Comedy, Drama, Horror, Thrillers and Sci-fi and fantasy (from the film channels), and War, Westerns, Romance, Crime and mystery, Animated, Family and Music films (from each film's details: these fill in a moment after the tab first opens, and are remembered). They're on the Films tab only, so Home stays as it was, and they hold every film (a row elsewhere stops at 150). The older Sci-fi and fantasy and Thrillers and horror rows, which repeated the new ones, are now on Home and Shows only. JavaScript only."
      ]
    },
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
    }
  ]
};
