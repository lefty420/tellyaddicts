// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.56.58",
  "version": "0.56.58",
  "code": 5658,
  "date": "2026-12-07",
  "notes": [
    "**On now is ready the moment Back to the Future opens.** While Home is left alone, the TV guide and On now's pictures load quietly in the background (pausing whenever you press a button), so On now appears whole, pictures and all, as the film ends.",
    "**The hero's progress dashes sit further below the button.**",
    "**A cleaner bar.** No \"On Demand\" or \"Back to the Future\" label, no year, and no \"Next\": just the logo, the details, the plot, the addon badge and the buttons.",
    "**Quicker, smoother starts.** Episode links are only saved again when they have changed (re-saving thousands of them every start cost 2 to 3 seconds of stutter), and channel schedules are laid out on a separate core of the box when one needs building.",
    "**Back while watching brings up the bar** instead of leaving the programme. Stop on the bar leaves it; Back again hides the bar. (Channels from the guide still go to the guide.)",
    "**Back to the Future's rows appear straight away.** Each catalog row is kept on the TV and shown at once on the next start, then refreshed quietly in the background when it's over three hours old (they used to be fetched again, page by page, every start).",
    "**More room for pictures:** up to 3 GB of posters and backdrops are kept on the TV (was 1.5 GB), always leaving 2 GB free.",
    "**Jimmy Savile is left out.** He no longer appears in any cast list, and any sentence mentioning him is left out of descriptions.",
    "**Continue watching remembers the episode, even when an addon plays it.** Top of the Pops 1994, 6 January carries on from where you left it (stopped in the first half-minute, Play starts that same episode again); once it's finished, Play goes on to the next one.",
    "**Back on a programme takes you back to where you picked it.** It stops the programme (your place is kept, so Resume carries on from there) and puts the page back as you left it — no small window behind the page, and nothing to get stuck in.",
    "**The top menu reads over any picture.** A dark band sits behind it and its words have a soft shadow, so Search and Options no longer fade into a bright background.",
    "**No more blown-up posters on the Please stand by screen.** Played straight from a card, a title's TMDB backdrop is fetched there and then and comes through the static; until it does (or if it has none), it's plain static, never the poster stretched and blurred.",
    "**The Back to the Future film runs smoothly, at 55 to 60 frames a second on a SHIELD.** The TV guide now loads once it is over (it held the film at 6 to 8 frames a second), the readouts' glow is drawn cheaply, and the fade into the page runs on its own while the page finishes drawing. On now fills in a moment after you land.",
    "**OK brings up the bar again for a Back to the Future title played from Home.** It failed when the channel it borrows had no TV guide loaded yet.",
    "**A new film into Back to the Future, starring Dan and his brother.** The first time each run: a wet street at night, Dan (the dentist, in his teal scrubs and head-lamp) and his brother (navy hoodie, jeans, spinning the keys) walk up to the car and climb in under its lifting door — \"Buckle up, Dan!\". Then you're behind the wheel as the speed climbs, the destination year rolls and sparks crawl over the windscreen; then the car crackles with electricity, drives off leaving two trails of fire and vanishes in a flash at 88 mph. It covers On now loading in and lands you on On now. After the first time it's the drive-off only; OK or Back skips it."
  ],
  "history": [
    {
      "name": "Alpha 0.56.57",
      "date": "2026-12-07",
      "notes": [
        "**Back to the Future's Guide and Channels sit to the right of it** on the top menu, once it has been opened: Home, Shows, Films, Kids, Freeview, Favourites, Back to the Future, Guide, Channels.",
        "**Every row starts with a landscape card**, not just the highlighted one: each row's first title shows its wide picture and logo, so the rows line up the same whether or not you're in them.",
        "**Back while watching a channel from On now works like the guide:** Back brings up the TV guide and Back again returns to the channel full screen. It used to pause live TV and leave you on the On Demand page with no way back to the picture.",
        "**The jump through time runs at a smooth 60 frames a second.** It used to stutter at about 8: the TV guide and the Back to the Future page were being built at the same moment. The page is now built under the white flash and the guide just after."
      ]
    },
    {
      "name": "Alpha 0.56.56",
      "date": "2026-12-07",
      "notes": [
        "**Back from the TV guide always returns to what's playing, full screen.** With On Demand or Back to the Future as the home screen, Back in the guide used to jump to On Demand and leave no way back to the picture. To go to On Demand from the guide, use its On Demand button (Left from what's on now).",
        "**OK brings up the bar on a channel played from the guide** (it failed silently, and the next OK paused the picture instead).",
        "**The channel bar is back for channels played from the guide**, whatever the home screen: channel, programme and what's next, for 5 seconds.",
        "**Leaving a programme for On Demand puts the highlight on \"Back to the video (full screen)\"**, next to the small picture, and the hints say OK takes it full screen."
      ]
    },
    {
      "name": "Alpha 0.56.55",
      "date": "2026-12-06",
      "notes": [
        "**Content warnings from IMDb's parents guide, with how strong they are.** As something starts, the advisory shows each warning at the level most viewers voted for, strongest first (Home Alone 2: Violence moderate, Frightening scenes moderate, Language mild, Drugs & alcohol mild). No key needed.",
        "**Does the Dog Die is now optional.** It's off by default; turn it on under **Options > Picture > Does the Dog Die warnings** (the key is there too)."
      ]
    },
    {
      "name": "Alpha 0.56.54",
      "date": "2026-12-06",
      "notes": [
        "**UK certificates in the content advisory.** A title with no UK rating shows the nearest UK certificate to its American one (TV-14 as 12, R as 15, PG-13 as 12A, TV-MA as 18 and so on), and the badge is in the BBFC's colours: green U, yellow PG, orange 12, pink 15, red 18.",
        "**Warnings for less-known titles too.** A title with few Does the Dog Die votes (under 200 in all) now shows the warnings its voters said yes to, even from a single vote (NCIS: New Orleans: Sexual content, Violence, Drugs & alcohol); well-voted titles still need clear agreement."
      ]
    },
    {
      "name": "Alpha 0.56.53",
      "date": "2026-12-06",
      "notes": [
        "**Shimmer can be switched off** (Options > General > Shimmer). The soft wash of light across a glass card as you land on it can now be turned off completely, keeping the rest of the glass look.",
        "**Fewer pop-ups.** The card in the top right is now for system changes and updates (settings, accounts, keys, updates, and why something could not be done). Messages about what you can already see (“Playing the best source”, “Looking for…”, “Opening … in ITVX”, Paused, Play, Stopped) no longer pop up.",
        "**Content advisories** (Options > General, on to start with). As a film or episode starts, its age rating and any content warnings (violence, sexuality, drugs and so on) show top left for a few seconds. They come with the title's TMDB details: the UK's rating (else the US's) for most titles, warnings only where TMDB lists them. With a free **Does the Dog Die key** (Options > General; sign up at doesthedogdie.com and copy it from your profile page) the advisory shows what people clearly voted yes on for that title, under the usual headings (Violence, Sexual content, Drugs & alcohol, Language, Frightening scenes, Self-harm), the most voted first (credited in the key's description in Options). A title is looked up once and kept for a month."
      ]
    },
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
    }
  ]
};
