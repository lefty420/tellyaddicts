// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.56.51",
  "version": "0.56.51",
  "code": 5651,
  "date": "2026-12-05",
  "notes": [
    "**Freeview, on the top menu.** A new stop after Channels lists Freeview channels at their Freeview numbers, each with its logo, what is on now with how far through it is, and what is next, from Sky's public listings.",
    "**The top menu stays on one line** with the extra stop.",
    "**Play finds the best source and plays it.** Play (and Resume, Play from the start, and the next episode) now brings up the “Please stand by” TV with the title's backdrop, tuning in through static, while your addons are asked, and plays the best source by the usual ranking as soon as a good one arrives. It used to show the sources list and wait there: automatic play had stopped starting anything. Back cancels; if nothing playable is found, the sources page shows why. Sources on the title page still lets you choose.",
    "**Rows arrive with their posters.** The next three rows below the one you are on load their titles and fetch a screenful of posters ahead of time, and keep them decoded, so the cards of a row you move to show their posters at once instead of fading them in one by one.",
    "**Catalog rows hold up to 75 titles; the wall has the rest.** Each catalog row on Home now fills up to 75 titles: catalogs send a page at a time (often 20), so the row shows its first page at once and asks for the next until it has 75 or the catalog runs out (Top movies of the week stays at its 10, with no See more). A catalog that is too slow to answer no longer leaves its row empty for the rest of the session: it is asked again the next time you come to it. See more opens the whole catalog as a wall, which keeps every page it has loaded: opening it again starts with all of them and only asks the catalog for what comes next. The wall also fetches the next two rows of posters before they scroll in, and the highlighted title's backdrop now shows clearly behind it (it was almost hidden under the shading).",
    "**Title details are kept on the TV.** What TMDB says about a title (description, genres, running time, rating, network, logo, backdrop, trailers, cast, similar titles) is saved for a week, so the banner and the details under the rows fill in at once on later visits instead of asking TMDB again after every start. Up to 800 titles are kept.",
    "**No cut-off posters.** On Home the highlighted row is now the landscape picture and exactly three posters, with no part of a fourth at the edge. On a title's page, Episodes, Cast & Crew and More like this show only what fits across (three episodes, eight people, seven posters), so nothing is cut off at the right.",
    "**More of the screen used.** Home, a title's page and the wall now keep a 2.5% margin at each side instead of 5%, and their posters, episodes and cast grow to fill the room, so the rows still end exactly at the edge.",
    "**The banner's logo stays below the top menu.** A tall logo with a long details line (The Umbrella Academy) reached up under Home on the menu; the banner now stops short of the menu and only the logo gets smaller to fit.",
    "**Shows with many seasons.** The season tabs on a title's page are one strip that glides along to keep the highlighted season in view, so you can move through every season smoothly (South Park, Bob's Burgers); past Season 11 they used to run off the screen.",
    "**Plainer Play and Resume buttons.** “from Simkl” and “next on Simkl” are gone from them.",
    "**No empty space at the bottom of a title's page.** Going down to More like this no longer pushes it to the top of the screen with nothing under it: the page stops at its end, with Cast & Crew above it.",
    "**Options tidied.** Catalog addons are now under Addons, Simkl has its own section, Tracker, and TMDB enrichment sits under Artwork next to the TMDB key. The separate On Demand section and the TV Guide's Back to the Future row are gone (the top menu has that stop)."
  ],
  "history": [
    {
      "name": "Alpha 0.56.50",
      "date": "2026-12-05",
      "notes": [
        "**The two Homes have their right names.** On Demand is the Home with your catalogs, Simkl and trailers (the default); Back to the Future is the classic library. Options > Start up in now offers On Demand, Back to the Future and TV guide, each starting where its name says (your setting is unchanged). The Options section for catalogs, Simkl and TMDB is called On Demand, the top menu's stop to the other Home is named for where it goes, and the guide's button and the messages follow suit."
      ]
    },
    {
      "name": "Alpha 0.56.49",
      "date": "2026-12-05",
      "notes": [
        "**A title keeps its background.** A title's pictures come from several places that answer at different times, and the big background swapped to a different picture a moment after it appeared (Midsomer Murders). The first background shown for a title now stays its background."
      ]
    },
    {
      "name": "Alpha 0.56.48",
      "date": "2026-12-05",
      "notes": [
        "**The same gap after the highlighted card as between posters.** The yellow ring and the slight enlargement of the highlighted card almost touched the next poster; the posters after it now sit a poster's gap away from the ring.",
        "**Much less work behind trailers.** Each look-up of a YouTube trailer asks every server at once, a few MB each, and a trailer that would not play was looked up again (five times over) every time you rested on its card; the TV was clearing out about 10 MB of memory a second. Now the server that worked last and NewPipe (straight from the TV) are asked first and the rest only if neither answers in 4 seconds; a trailer that worked is remembered for 3 hours, one that would not play for half an hour; and three tries are made, not five. A server that is still sending the trailer is given longer, up to 36 seconds, instead of being dropped at 12 seconds and every server asked again.",
        "**A trailer goes back to the artwork before its closing credits.** Most trailers end on 10 to 15 seconds of names on black, which sat in the card as a black picture; the card now returns to its landscape picture and logo for the last tenth of the trailer.",
        "**Series have their description in the banner too.** Series from your Simkl lists come without one, and their details were only fetched once you opened them; they are now fetched as soon as the series is in the banner or under a row.",
        "**Simkl knows what you are watching.** When a Back to the Future title starts playing, Simkl shows it as being watched; when you pause or leave, Simkl keeps where you got to, so another app can carry on from there. Finishing still marks it watched.",
        "**Resume points from Simkl.** Where you stopped in another app joins Continue watching, and Resume starts there (worked out from the title's running time).",
        "**Favourite adds to your Simkl Plan to watch** as well. Un-favouriting leaves Simkl alone: its only way to take a title off a list also wipes that title's watched history and rating.",
        "**Continue watching includes your next Simkl episodes.** For the shows on your Simkl Watching list, the next episode to watch joins Continue watching (every one, the most recently watched first), alongside where you stopped on this TV. Finish an episode here and Simkl's next one takes its place. When a new episode of a show airs, that show comes to the front. The app checks Simkl for changes at start, every 20 minutes and whenever something is marked, and fetches the list again when it has changed (and every 6 hours, as a new episode airing changes nothing Simkl can be asked about). Removing one from Continue watching hides it until there is a newer episode.",
        "**Cast & Crew no longer bobs up and down** as you move between episodes on a title's page. The episode's details now always keep the same room: one line for its name and two for its description, there or not."
      ]
    },
    {
      "name": "Alpha 0.56.47",
      "date": "2026-12-05",
      "notes": [
        "**Posters fade in once.** A card used to go from clear to its title's colour to its poster; it now stays its plain dark until the poster is in, then the poster fades in (or is simply there when it was already on the TV).",
        "**The new logo** is on the loading screens and in Options.",
        "**Home opens whole.** At start-up Home is drawn behind the loading screen, which stays until Continue watching's posters, the wide picture and the background are ready (two seconds at most), so the colours no longer flick over to pictures in front of you. The rows below fill in after.",
        "**Continue watching gets its pictures first.** At start-up only the first row asks for its pictures; the rows below ask once Home is on screen. The TV reads only a few pictures at a time, and a couple of hundred from the lower rows held up Continue watching's own posters (already on the TV) by two to four seconds.",
        "**Pictures already on the TV are no longer held up by ones still downloading.** A picture not yet kept used to be downloaded in full before the page got it, tying up one of the few request slots; at start-up Continue watching's posters waited about four seconds behind a couple of hundred downloads. New pictures now stream in as they download.",
        "**A bigger picture cache.** It was full at 300 MB, pushing out pictures you had already seen; it now keeps up to 1.5 GB (less if the TV would be left with under 2 GB free).",
        "**No gap after the wide picture when you hold a direction.** The posters slid to close the space on every press and never caught up while the button was held; held down, they now step one place a press."
      ]
    },
    {
      "name": "Alpha 0.56.46",
      "date": "2026-12-05",
      "notes": [
        "**Holding a direction no longer empties the row.** Pressing faster than a card glides started each glide from where the cards were mid-way, so the lag grew with every press and the whole row slid off the screen until you stopped. Each press now finishes the last glide first and moves exactly one place.",
        "**The wide spot stays put.** The card that takes it shows there at once instead of flying in from three places along, and the posters glide one place. Held down, the row moves at an even speed and the details stop fading on every press."
      ]
    },
    {
      "name": "Alpha 0.56.45",
      "date": "2026-12-05",
      "notes": [
        "**Smoother moving on Home.** The snow was the biggest cost: four full-screen sheets of flakes redrawn on every frame made moving along a row stutter (up to 180 ms) on the Google TV Streamer. Home now uses the lighter two-sheet snow, which keeps falling while you move. **Options > TV Guide > Snow on Home** switches back to Full (as it was).",
        "**No dark tiles while pictures load.** Each card shows its title's colour until its poster or landscape picture arrives, and the next few posters are fetched before they slide in.",
        "**Card pictures at the size they are shown.** Posters and wide-card pictures were fetched at up to three times the size they are drawn, and the TV decoded each one the moment it appeared, holding up the frame after a press for up to 200 ms.",
        "**Moving along a row no longer re-lays out the page.** The wide card used to change width on every press, which made the whole row lay itself out and repaint again. Now every card keeps its poster size, the landscape picture is drawn over the highlighted one at the wide size, and the cards after it slide along; each row also lays itself out on its own. The work done on each press fell from 40 to 60 ms (two or three missed frames) to about 13 ms.",
        "**The big background waits until you have stopped** (0.7 s instead of 0.38 s, which fell between presses), and its picture is fetched while you wait, so it swaps at once."
      ]
    },
    {
      "name": "Alpha 0.56.44",
      "date": "2026-12-05",
      "notes": [
        "**Options has new General and Addons sections, and six settings are out of Experimental.** General holds Start up in and Loading screen. TV Guide gains Live TV mode and Join in progress. Addons holds your addon list and Use addons as a main source. They all work with Experimental off now; Magic EPG, Interface size and the rest stay in Experimental.",
        "**No half-cut rows in Options.** Browsing the sections, a long section shows only the rows that fit whole, with a note of how many more there are; they come into view as you move down."
      ]
    },
    {
      "name": "Alpha 0.56.43",
      "date": "2026-12-05",
      "notes": [
        "**Continue watching (and other short rows) no longer empty themselves.** Moving back and forth near the end of a short row dropped a card each time until the row was blank, though nothing was removed from the list.",
        "**The row below stays still.** Moving along a row, the next row used to jump up and down as each title's description ran to a different number of lines (or had no cast line). The details now always keep the same room."
      ]
    }
  ]
};
