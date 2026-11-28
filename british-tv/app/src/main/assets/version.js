// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.55.2",
  "version": "0.55.2",
  "code": 5502,
  "date": "2026-11-28",
  "notes": [
    "**Shows, Films and Kids each show their own titles.** They used to open on the same picture and Continue watching as Home, and their rows mixed TV and films (horror films under Shows, *The Tripods* on Films). Now each tab's big picture, Continue watching and rows hold only its kind: TV on Shows, films on Films, and on Kids the children's channels' shows and films up to a PG. \"A bit of everything\" stays on Home, and a row with nothing for a tab is left off it.",
    "**A clearer On Demand.** The top menu has a dark fade behind it and brighter tabs, so it reads over a light picture. The snow is faint behind the words on the left and full over the picture. The highlighted poster shows its name along the bottom. The decade badge moves to the bottom-left corner, off the posters' own titles. A title with no backdrop (every film has only a poster) shows its poster, whole, on the right of the big picture instead of a plain colour, so the Films tab gets a big picture too. Film rows count films, not shows.",
    "**Channels' filters look like buttons**, with a ▾ on the ones that change when pressed.",
    "**Favourites** names its list for what is in it (Shows, Films, or Shows and films), says Channels instead of Browse, and uses the same poster size as the rest of On Demand. JavaScript only."
  ],
  "history": [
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
    },
    {
      "name": "Alpha 0.54.49",
      "date": "2026-11-28",
      "notes": [
        "**One show in On Demand, whatever its episodes came from.** Some shows were listed two or three times because archive.org and YouTube name them differently. Two fixes:",
        "**Video game cartoons are off On Demand's Game shows row.** The row took in the Video Games channel, so Pac-Man, Donkey Kong Country, Darkstalkers, Dragon's Lair, Fatal Fury, Saturday Supercade, Tekken, Virtua Fighter and Zillion showed up among the game shows. They are still on the Video Games channel, and the cartoon ones on the cartoon channels.",
        "On Demand's lists are built again once to pick this up. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.54.48",
      "date": "2026-11-28",
      "notes": [
        "**Artwork found by a scan stays after a restart.** On Demand's rows are saved with the picture each show had when they were built, and after a restart the cards used that picture, so a poster the scan found for a show with none (or with the scraper's stand-in) went back to the old one. A show this TV has found or picked its own artwork for now looks it up instead. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.54.47",
      "date": "2026-11-27",
      "notes": [
        "**No YouTube on Christmas Movies, or any film channel.** YouTube is for TV episodes and specials: a YouTube show is never put on a film channel now, so Christmas Movies is its archive.org films only. That includes YouTube copies that used to come in because their name matched a show on the channel. The film channels' On Demand lists are built again once to drop them.",
        "**The 18 Christmas specials that were listed on Christmas Movies are on the TV Christmas channels instead** (tools/shows.json): The Snowman, Father Christmas, A Charlie Brown Christmas, the Grinch, Rudolph, Frosty, Robbie the Reindeer, Raymond Briggs and Santa's Last Christmas on Children's Christmas; A Ghost Story for Christmas, Carry On Christmas, Christmas Night with the Stars, The Queen's Christmas Message, Kenny Everett, Noel's Christmas Presents, Bing Crosby, Julie Andrews and The Flint Street Nativity on Christmas TV. The channel lists are read from GitHub, so this part reaches the TV once it is pushed."
      ]
    },
    {
      "name": "Alpha 0.54.46",
      "date": "2026-11-27",
      "notes": [
        "**Playing again after Back works.** Back from a show you opened in Continue watching put it first in that row, and the open show page then belonged to whatever had moved into its old place: OK on Play did nothing (Count Duckula). The highlight now stays with the show when a row is put in a new order.",
        "**Back from something picked in the guide goes back to the guide**, not to On Demand, when On Demand is the start screen (as the comment in the code always said). Back again goes on to On Demand, and OK on the same programme goes straight back to the picture.",
        "**Starting a programme no longer freezes for half a second looking for its YouTube copy:** only that show's YouTube videos are looked at, not all 1,400 shows'.",
        "**A play that finds no source goes back to the show page at once.** It used to build On Demand again from scratch (3.5 seconds on the SHIELD, The Krypton Factor). The same quick way is now used when a show's last episode ends and when you answer No to \"Still watching?\". JavaScript only."
      ]
    }
  ]
};
