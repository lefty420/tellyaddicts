// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.56.53",
  "version": "0.56.53",
  "code": 5653,
  "date": "2026-12-06",
  "notes": [
    "**Shimmer can be switched off** (Options > General > Shimmer). The soft wash of light across a glass card as you land on it can now be turned off completely, keeping the rest of the glass look.",
    "**Fewer pop-ups.** The card in the top right is now for system changes and updates (settings, accounts, keys, updates, and why something could not be done). Messages about what you can already see (“Playing the best source”, “Looking for…”, “Opening … in ITVX”, Paused, Play, Stopped) no longer pop up.",
    "**Content advisories** (Options > General, on to start with). As a film or episode starts, its age rating and any content warnings (violence, sexuality, drugs and so on) show top left for a few seconds. They come with the title's TMDB details: the UK's rating (else the US's) for most titles, warnings only where TMDB lists them. With a free **Does the Dog Die key** (Options > General; sign up at doesthedogdie.com and copy it from your profile page) the advisory shows what people clearly voted yes on for that title, under the usual headings (Violence, Sexual content, Drugs & alcohol, Language, Frightening scenes, Self-harm), the most voted first (credited in the key's description in Options). A title is looked up once and kept for a month."
  ],
  "history": [
    {
      "name": "Alpha 0.56.52",
      "date": "2026-12-06",
      "notes": [
        "**Trailers in the cards look right again.** Since the landscape card widened, its trailer was stretched sideways to fit; it now fills the card at its own shape (a little is trimmed top and bottom).",
        "**Trailer settings** (Options > Playback): **Trailers on cards** On or Off (off, only a title's Trailer button plays one), **Trailer delay** (1, 2, 3, 5, 8 or 10 seconds resting on a title before it starts; 5 as before) and **Trailer sound** On or Muted.",
        "**OK on a playing trailer goes full screen**, with sound. OK again opens the title's page (the trailer carries on behind it); Back puts it back in the card.",
        "**Stop on the bar really stops.** It used to pause and keep hold of the video (Back in the guide carried on); now it saves where you were, tells Simkl, and the video ends.",
        "**Details on the bar** (Options > General, on to start with): while watching, the bar shows the title's logo, a details line and the plot (the episode's, when there is one) above the controls, on a taller shade. The poster and the OD badge are gone from the bar. The details no longer jump as the bar appears.",
        "**The loading screen keeps the title's backdrop.** When an On Demand title starts, the loading screen shows the same TMDB background as the title's page; it used to switch to a blurred, low-quality picture from the old artwork search, which On Demand titles no longer use.",
        "**Resume starts where you left off.** A title on the app's own player opened at the beginning and then jumped to your place, showing the opening for a moment and buffering twice; it now opens straight at your place.",
        "**The loading screen waits for the picture.** The app's own player reports a position while it is still opening a file, and the loading screen took that as playing and went away early, leaving a blank screen until the film began; it now stays until the film is ready, then fades.",
        "**One look for every loading screen.** The screen before something plays is now the start-up screen in the look you chose (Options > General > Loading screen), with the programme's picture coming in through the static and its name in plain words. Whole screen: the TV fills the screen, with the plate, knobs and tuning scale along the bottom and the logo and name top left. Set in the room: the TV in the middle of the blurred picture, the logo above it and the name below. The big coloured \"Please stand by\" heading is gone. Classic is gone too (Whole screen takes its place), and Surprise me picks one of the two each time.",
        "**The start-up screen is never black.** Starting in On Demand it was up and gone before its static and pictures began; they now start the moment the app opens, so it always shows static with pictures tuning in through it.",
        "**The loading screen goes the moment the film plays, and films start sooner.** Playing an On Demand title used to start building the whole TV guide in the background at the same moment, which kept the app busy for up to 20 seconds: the film's “playing” waited behind it, so the loading screen stayed over the playing film. Leaving On Demand no longer builds the guide (opening the guide or tuning a channel still does); NCIS: New Orleans now starts in about 10 seconds instead of 24, and the loading screen goes as it starts.",
        "**No sound under the loading screen.** A trailer playing on the title's page carried on until the film opened; pressing Play now stops it at once. The loading screen also goes as soon as the film is moving, even if the player's “playing” message comes late.",
        "**Glass cards** (Options > General > Glass effect, on to start with). The cards in every row are rounder, with a soft rim of light and a deeper shadow; the highlighted one lifts with a glow in your colour instead of a ring, and a very soft wash of light drifts across it as you land on it. A trailer in the landscape card keeps the card's rounded corners. Off brings back the plainer cards with a ring.",
        "**Choose the highlight colour** (Options > General > Colour): Blue (the new default, a soft light blue that is easy on an OLED screen), Yellow (as before), Red, Green or Grey. It colours the highlight ring, selected buttons, the menu, progress bars and the other accents; brand colours (IMDb, the logo, LIVE) stay as they are.",
        "**On Demand's own Shows, Films and Kids.** With On Demand as Home, these tabs show only your installed catalogs (AIOMetadata, say), never the built-in library, and with no overlap: Shows has the series catalogs, Films the film catalogs and Kids the children's catalogs (Animated, Cartoons, Kids, Family and the like), which are on Kids only. The Simkl lists stay on Home. **Continue watching on tabs** (Options > General, off to start with) adds Continue watching as the first row, with only that tab's kind of title. The Guide and Channels (the classic TV's) are off the menu, and come back once Back to the Future is opened, until Home is chosen again.",
        "**The first row shows in full on the first screen.** Under the banner on Home, Shows, Films and Kids, the first row's posters were faded and trimmed at the bottom (the fade that makes room for the snow further down); they now show whole, and the banner and first row sit a little higher (with a slightly smaller logo) so the row ends above Santa's lane.",
        "**Button names below the buttons.** On a title's page the name of the highlighted round button (Play from the start, Sources, Trailer, Favourite, More) now shows under it, not over the cast line above.",
        "**Options stays open** until you leave it (it closed itself after 20 seconds).",
        "**One kind of static on the start-up screen**: the soft first static is gone, only the moving one shows.",
        "**Films and episodes start sooner.** The app's own player starts once 1 second is loaded (it waited for 2.5) and keeps loading ahead as it plays; after a stall it carries on once 2.5 seconds are back (it waited for 5)."
      ]
    },
    {
      "name": "Alpha 0.56.51",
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
      ]
    },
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
    }
  ]
};
