// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.56.49",
  "version": "0.56.49",
  "code": 5649,
  "date": "2026-12-05",
  "notes": [
    "**A title keeps its background.** A title's pictures come from several places that answer at different times, and the big background swapped to a different picture a moment after it appeared (Midsomer Murders). The first background shown for a title now stays its background."
  ],
  "history": [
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
    },
    {
      "name": "Alpha 0.56.42",
      "date": "2026-12-05",
      "notes": [
        "**No poster flash when the next card turns wide.** Moving along, the card that takes the wide spot used to show its poster for a moment while its landscape picture faded in. The picture now appears at once, and the landscape pictures of the cards around you are loaded in advance. The card you leave no longer slides off as a poster beside it; it goes at once.",
        "**A new app icon.** A simple gold TV and the Telly Addicts name in the app's own font, as a clean logo like the other apps on the home screen, instead of the busy cartoon picture."
      ]
    },
    {
      "name": "Alpha 0.56.41",
      "date": "2026-12-05",
      "notes": [
        "**The highlighted card is always the wide picture.** On Back to the Future and On Demand rows, the card you are on shows its landscape picture and title logo from the moment you land on it, and every other card is a poster. Moving along, the next card takes the wide spot straight away while the row glides, instead of starting as a poster and growing half a second later.",
        "**Trailers no longer freeze a few seconds in.** YouTube sends a trailer in bursts with long gaps between them; the player started with only 2.5 seconds in hand, so the first gap froze the picture. Trailers now wait until 20 seconds are in hand before they start. And a trailer that does stop coming now steps aside to the picture as intended (a timing slip had kept that from ever happening).",
        "**The yellow highlight is no longer cut off on the left** of the first card in a row."
      ]
    }
  ]
};
