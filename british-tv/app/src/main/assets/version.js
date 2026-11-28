// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.55",
  "version": "0.55",
  "code": 5500,
  "date": "2026-11-28",
  "notes": [
    "**The Telly Addicts addon, built in.** The Telly Addict Scraper's search now runs on the TV itself, as an addon called *Telly Addicts addon* at the end of Options > Experimental > Addons (added once, on; turn it off or remove it like any other). Asked for an episode, it finds the show on TVmaze, searches the whole show once on archive.org and YouTube, and keeps only what the scraper would: the show's name in the title, no junk words or box sets, a sensible file size, no American or foreign-language copies, no video game recordings, and on YouTube only full episodes. Episodes are matched by their number, their air date, or their title. Everything found is remembered for a week, so the show's other episodes answer at once. archive.org copies come before YouTube ones.",
    "The first ask for a show takes about 10 seconds; the addon answers as soon as a copy of that episode turns up and carries on with the rest. No computer or server is needed, at home or away.",
    "**Its rules are the scraper's own.** The scraper's `addon_rules.py` writes them to `data/addon-rules.json`, sent with every Send to TV app, and a copy comes with the app. `tools/test_tellyaddon.js` checks the app reads uploads the way the scraper does (435 checks from the scraper's own answers).",
    "YouTube searches go through the app's YouTube library (NewPipe), as playback already does. Needs this APK."
  ],
  "history": [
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
    },
    {
      "name": "Alpha 0.54.45",
      "date": "2026-11-27",
      "notes": [
        "**Santa and the snow keep moving while you move around the guide.** Every button press stopped the snow, the drifts and Santa's plough for a fifth of a second, so moving through the guide made Santa stutter across the screen (stopped about one tenth of the time on the SHIELD). Measured with and without the pause, buttons answer just as fast without it (14 to 15 ms typical), so it is gone.",
        "**The debug log's \"Santa's plough sets off\" time is right again.** Those pauses pushed the plough later and later than the time the log gave (26 seconds out after a while). JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.54.44",
      "date": "2026-11-27",
      "notes": [
        "**Start-up holds the screen less.** The 35 channel lists read before the guide opens are now read in the background too (they took up to 2.8 seconds on the SHIELD, in one stretch).",
        "**Other shows' episodes no longer turn up under the wrong show.** An archive.org favourites list called \"Wheel of Fortune Game Show Network\" held A Charlie Brown Christmas, Barney and Jay Jay the Jet Plane, so they were on Game Shows as Wheel of Fortune. A file from a favourites list now has to name its show, and a file named for a different show in the library (Fireman Sam filed under Pingu) goes with that show. Checked over the whole library: it removes 10 files and nothing else. Each TV sorts the library again once.",
        "**A Charlie Brown Christmas, The Good Life, Mr Bean, The Snowman and 59 other YouTube shows are off Game Shows.** A YouTube show the scraper gave no channel was put on Game Shows; it now goes only on the channels that list it (every one of them is listed somewhere).",
        "**The YouTube list is kept on the TV again.** It grew to 6 MB, which no longer fitted where it was saved, so every start downloaded it again (the saved copy dated from 23 November). It is now kept as a file, read in the background, and fetched again every 6 hours as intended.",
        "**Looking for artwork that was never saved costs nothing.** Posters, backdrops and episode details are looked up for many shows at once (the hero, the rows); a show with nothing saved was still asked for its file each time, which added up to almost half a second. The app now knows which files exist. JavaScript only."
      ]
    }
  ]
};
