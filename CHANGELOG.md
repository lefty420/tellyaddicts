# Changelog

Every release of Telly Addicts, newest first. This file is the only place the version is written
down: `tools/make_version.py` reads it and sets the version in the app and on the APK, so what the
TV shows under **Options > What's new** is always exactly this list.

Releases are named `Alpha 0.1`, `Alpha 0.2` and so on. A release that only fixes something in a
hurry gets a third number, `Alpha 0.1.1`.

## Alpha 0.56.58 — 2026-12-07
- **On now is ready the moment Back to the Future opens.** While Home is left alone, the TV guide and On now's pictures load quietly in the background (pausing whenever you press a button), so On now appears whole, pictures and all, as the film ends.
- **The hero's progress dashes sit further below the button.**
- **A cleaner bar.** No "On Demand" or "Back to the Future" label, no year, and no "Next": just the logo, the details, the plot, the addon badge and the buttons.
- **Quicker, smoother starts.** Episode links are only saved again when they have changed (re-saving thousands of them every start cost 2 to 3 seconds of stutter), and channel schedules are laid out on a separate core of the box when one needs building.
- **Back while watching brings up the bar** instead of leaving the programme. Stop on the bar leaves it; Back again hides the bar. (Channels from the guide still go to the guide.)
- **Back to the Future's rows appear straight away.** Each catalog row is kept on the TV and shown at once on the next start, then refreshed quietly in the background when it's over three hours old (they used to be fetched again, page by page, every start).
- **More room for pictures:** up to 3 GB of posters and backdrops are kept on the TV (was 1.5 GB), always leaving 2 GB free.
- **Jimmy Savile is left out.** He no longer appears in any cast list, and any sentence mentioning him is left out of descriptions.
- **Continue watching remembers the episode, even when an addon plays it.** Top of the Pops 1994, 6 January carries on from where you left it (stopped in the first half-minute, Play starts that same episode again); once it's finished, Play goes on to the next one.
- **Back on a programme takes you back to where you picked it.** It stops the programme (your place is kept, so Resume carries on from there) and puts the page back as you left it — no small window behind the page, and nothing to get stuck in.
- **The top menu reads over any picture.** A dark band sits behind it and its words have a soft shadow, so Search and Options no longer fade into a bright background.
- **No more blown-up posters on the Please stand by screen.** Played straight from a card, a title's TMDB backdrop is fetched there and then and comes through the static; until it does (or if it has none), it's plain static, never the poster stretched and blurred.
- **The Back to the Future film runs smoothly, at 55 to 60 frames a second on a SHIELD.** The TV guide now loads once it is over (it held the film at 6 to 8 frames a second), the readouts' glow is drawn cheaply, and the fade into the page runs on its own while the page finishes drawing. On now fills in a moment after you land.
- **OK brings up the bar again for a Back to the Future title played from Home.** It failed when the channel it borrows had no TV guide loaded yet.
- **A new film into Back to the Future, starring Dan and his brother.** The first time each run: a wet street at night, Dan (the dentist, in his teal scrubs and head-lamp) and his brother (navy hoodie, jeans, spinning the keys) walk up to the car and climb in under its lifting door — "Buckle up, Dan!". Then you're behind the wheel as the speed climbs, the destination year rolls and sparks crawl over the windscreen; then the car crackles with electricity, drives off leaving two trails of fire and vanishes in a flash at 88 mph. It covers On now loading in and lands you on On now. After the first time it's the drive-off only; OK or Back skips it.

## Alpha 0.56.57 — 2026-12-07
- **Back to the Future's Guide and Channels sit to the right of it** on the top menu, once it has been opened: Home, Shows, Films, Kids, Freeview, Favourites, Back to the Future, Guide, Channels.
- **Every row starts with a landscape card**, not just the highlighted one: each row's first title shows its wide picture and logo, so the rows line up the same whether or not you're in them.
- **Back while watching a channel from On now works like the guide:** Back brings up the TV guide and Back again returns to the channel full screen. It used to pause live TV and leave you on the On Demand page with no way back to the picture.
- **The jump through time runs at a smooth 60 frames a second.** It used to stutter at about 8: the TV guide and the Back to the Future page were being built at the same moment. The page is now built under the white flash and the guide just after.

## Alpha 0.56.56 — 2026-12-07
- **Back from the TV guide always returns to what's playing, full screen.** With On Demand or Back to the Future as the home screen, Back in the guide used to jump to On Demand and leave no way back to the picture. To go to On Demand from the guide, use its On Demand button (Left from what's on now).
- **OK brings up the bar on a channel played from the guide** (it failed silently, and the next OK paused the picture instead).
- **The channel bar is back for channels played from the guide**, whatever the home screen: channel, programme and what's next, for 5 seconds.
- **Leaving a programme for On Demand puts the highlight on "Back to the video (full screen)"**, next to the small picture, and the hints say OK takes it full screen.

## Alpha 0.56.55 — 2026-12-06
- **Content warnings from IMDb's parents guide, with how strong they are.** As something starts, the advisory shows each warning at the level most viewers voted for, strongest first (Home Alone 2: Violence moderate, Frightening scenes moderate, Language mild, Drugs & alcohol mild). No key needed.
- **Does the Dog Die is now optional.** It's off by default; turn it on under **Options > Picture > Does the Dog Die warnings** (the key is there too).

## Alpha 0.56.54 — 2026-12-06
- **UK certificates in the content advisory.** A title with no UK rating shows the nearest UK certificate to its American one (TV-14 as 12, R as 15, PG-13 as 12A, TV-MA as 18 and so on), and the badge is in the BBFC's colours: green U, yellow PG, orange 12, pink 15, red 18.
- **Warnings for less-known titles too.** A title with few Does the Dog Die votes (under 200 in all) now shows the warnings its voters said yes to, even from a single vote (NCIS: New Orleans: Sexual content, Violence, Drugs & alcohol); well-voted titles still need clear agreement.

## Alpha 0.56.53 — 2026-12-06
- **Shimmer can be switched off** (Options > General > Shimmer). The soft wash of light across a glass card as you land on it can now be turned off completely, keeping the rest of the glass look.
- **Fewer pop-ups.** The card in the top right is now for system changes and updates (settings, accounts, keys, updates, and why something could not be done). Messages about what you can already see (“Playing the best source”, “Looking for…”, “Opening … in ITVX”, Paused, Play, Stopped) no longer pop up.
- **Content advisories** (Options > General, on to start with). As a film or episode starts, its age rating and any content warnings (violence, sexuality, drugs and so on) show top left for a few seconds. They come with the title's TMDB details: the UK's rating (else the US's) for most titles, warnings only where TMDB lists them. With a free **Does the Dog Die key** (Options > General; sign up at doesthedogdie.com and copy it from your profile page) the advisory shows what people clearly voted yes on for that title, under the usual headings (Violence, Sexual content, Drugs & alcohol, Language, Frightening scenes, Self-harm), the most voted first (credited in the key's description in Options). A title is looked up once and kept for a month.

## Alpha 0.56.52 — 2026-12-06
- **Trailers in the cards look right again.** Since the landscape card widened, its trailer was stretched sideways to fit; it now fills the card at its own shape (a little is trimmed top and bottom).
- **Trailer settings** (Options > Playback): **Trailers on cards** On or Off (off, only a title's Trailer button plays one), **Trailer delay** (1, 2, 3, 5, 8 or 10 seconds resting on a title before it starts; 5 as before) and **Trailer sound** On or Muted.
- **OK on a playing trailer goes full screen**, with sound. OK again opens the title's page (the trailer carries on behind it); Back puts it back in the card.
- **Stop on the bar really stops.** It used to pause and keep hold of the video (Back in the guide carried on); now it saves where you were, tells Simkl, and the video ends.
- **Details on the bar** (Options > General, on to start with): while watching, the bar shows the title's logo, a details line and the plot (the episode's, when there is one) above the controls, on a taller shade. The poster and the OD badge are gone from the bar. The details no longer jump as the bar appears.
- **The loading screen keeps the title's backdrop.** When an On Demand title starts, the loading screen shows the same TMDB background as the title's page; it used to switch to a blurred, low-quality picture from the old artwork search, which On Demand titles no longer use.
- **Resume starts where you left off.** A title on the app's own player opened at the beginning and then jumped to your place, showing the opening for a moment and buffering twice; it now opens straight at your place.
- **The loading screen waits for the picture.** The app's own player reports a position while it is still opening a file, and the loading screen took that as playing and went away early, leaving a blank screen until the film began; it now stays until the film is ready, then fades.
- **One look for every loading screen.** The screen before something plays is now the start-up screen in the look you chose (Options > General > Loading screen), with the programme's picture coming in through the static and its name in plain words. Whole screen: the TV fills the screen, with the plate, knobs and tuning scale along the bottom and the logo and name top left. Set in the room: the TV in the middle of the blurred picture, the logo above it and the name below. The big coloured "Please stand by" heading is gone. Classic is gone too (Whole screen takes its place), and Surprise me picks one of the two each time.
- **The start-up screen is never black.** Starting in On Demand it was up and gone before its static and pictures began; they now start the moment the app opens, so it always shows static with pictures tuning in through it.
- **The loading screen goes the moment the film plays, and films start sooner.** Playing an On Demand title used to start building the whole TV guide in the background at the same moment, which kept the app busy for up to 20 seconds: the film's “playing” waited behind it, so the loading screen stayed over the playing film. Leaving On Demand no longer builds the guide (opening the guide or tuning a channel still does); NCIS: New Orleans now starts in about 10 seconds instead of 24, and the loading screen goes as it starts.
- **No sound under the loading screen.** A trailer playing on the title's page carried on until the film opened; pressing Play now stops it at once. The loading screen also goes as soon as the film is moving, even if the player's “playing” message comes late.
- **Glass cards** (Options > General > Glass effect, on to start with). The cards in every row are rounder, with a soft rim of light and a deeper shadow; the highlighted one lifts with a glow in your colour instead of a ring, and a very soft wash of light drifts across it as you land on it. A trailer in the landscape card keeps the card's rounded corners. Off brings back the plainer cards with a ring.
- **Choose the highlight colour** (Options > General > Colour): Blue (the new default, a soft light blue that is easy on an OLED screen), Yellow (as before), Red, Green or Grey. It colours the highlight ring, selected buttons, the menu, progress bars and the other accents; brand colours (IMDb, the logo, LIVE) stay as they are.
- **On Demand's own Shows, Films and Kids.** With On Demand as Home, these tabs show only your installed catalogs (AIOMetadata, say), never the built-in library, and with no overlap: Shows has the series catalogs, Films the film catalogs and Kids the children's catalogs (Animated, Cartoons, Kids, Family and the like), which are on Kids only. The Simkl lists stay on Home. **Continue watching on tabs** (Options > General, off to start with) adds Continue watching as the first row, with only that tab's kind of title. The Guide and Channels (the classic TV's) are off the menu, and come back once Back to the Future is opened, until Home is chosen again.
- **The first row shows in full on the first screen.** Under the banner on Home, Shows, Films and Kids, the first row's posters were faded and trimmed at the bottom (the fade that makes room for the snow further down); they now show whole, and the banner and first row sit a little higher (with a slightly smaller logo) so the row ends above Santa's lane.
- **Button names below the buttons.** On a title's page the name of the highlighted round button (Play from the start, Sources, Trailer, Favourite, More) now shows under it, not over the cast line above.
- **Options stays open** until you leave it (it closed itself after 20 seconds).
- **One kind of static on the start-up screen**: the soft first static is gone, only the moving one shows.
- **Films and episodes start sooner.** The app's own player starts once 1 second is loaded (it waited for 2.5) and keeps loading ahead as it plays; after a stall it carries on once 2.5 seconds are back (it waited for 5).

## Alpha 0.56.51 — 2026-12-05
- **Freeview, on the top menu.** A new stop after Channels lists Freeview channels at their Freeview numbers, each with its logo, what is on now with how far through it is, and what is next, from Sky's public listings.
  - **Played in the app:** BBC One, Two, Three and Four, QVC, TJC, Blaze, HobbyMaker, CBBC, CBeebies, Pop, Tiny Pop, Pop Up, BBC News and BBC Parliament, from their official streams. OK plays the channel full screen; Up and Down change channel, the number keys go straight to a channel, OK shows what is on, and Back returns to the list. BBC channels need a TV licence.
  - **Linked to the official apps:** ITV1, ITV2, ITV3 and ITV4 open in ITVX, and Channel 4, E4, Film4, More4 and 4seven in the Channel 4 app, straight on that channel. They show only on a TV where that app is installed and can open a channel (ITVX 1.29 or newer, and the current Channel 4 app).
- **The top menu stays on one line** with the extra stop.
- **Play finds the best source and plays it.** Play (and Resume, Play from the start, and the next episode) now brings up the “Please stand by” TV with the title's backdrop, tuning in through static, while your addons are asked, and plays the best source by the usual ranking as soon as a good one arrives. It used to show the sources list and wait there: automatic play had stopped starting anything. Back cancels; if nothing playable is found, the sources page shows why. Sources on the title page still lets you choose.
- **Rows arrive with their posters.** The next three rows below the one you are on load their titles and fetch a screenful of posters ahead of time, and keep them decoded, so the cards of a row you move to show their posters at once instead of fading them in one by one.
- **Catalog rows hold up to 75 titles; the wall has the rest.** Each catalog row on Home now fills up to 75 titles: catalogs send a page at a time (often 20), so the row shows its first page at once and asks for the next until it has 75 or the catalog runs out (Top movies of the week stays at its 10, with no See more). A catalog that is too slow to answer no longer leaves its row empty for the rest of the session: it is asked again the next time you come to it. See more opens the whole catalog as a wall, which keeps every page it has loaded: opening it again starts with all of them and only asks the catalog for what comes next. The wall also fetches the next two rows of posters before they scroll in, and the highlighted title's backdrop now shows clearly behind it (it was almost hidden under the shading).
- **Title details are kept on the TV.** What TMDB says about a title (description, genres, running time, rating, network, logo, backdrop, trailers, cast, similar titles) is saved for a week, so the banner and the details under the rows fill in at once on later visits instead of asking TMDB again after every start. Up to 800 titles are kept.
- **No cut-off posters.** On Home the highlighted row is now the landscape picture and exactly three posters, with no part of a fourth at the edge. On a title's page, Episodes, Cast & Crew and More like this show only what fits across (three episodes, eight people, seven posters), so nothing is cut off at the right.
- **More of the screen used.** Home, a title's page and the wall now keep a 2.5% margin at each side instead of 5%, and their posters, episodes and cast grow to fill the room, so the rows still end exactly at the edge.
- **The banner's logo stays below the top menu.** A tall logo with a long details line (The Umbrella Academy) reached up under Home on the menu; the banner now stops short of the menu and only the logo gets smaller to fit.
- **Shows with many seasons.** The season tabs on a title's page are one strip that glides along to keep the highlighted season in view, so you can move through every season smoothly (South Park, Bob's Burgers); past Season 11 they used to run off the screen.
- **Plainer Play and Resume buttons.** “from Simkl” and “next on Simkl” are gone from them.
- **No empty space at the bottom of a title's page.** Going down to More like this no longer pushes it to the top of the screen with nothing under it: the page stops at its end, with Cast & Crew above it.
- **Options tidied.** Catalog addons are now under Addons, Simkl has its own section, Tracker, and TMDB enrichment sits under Artwork next to the TMDB key. The separate On Demand section and the TV Guide's Back to the Future row are gone (the top menu has that stop).

## Alpha 0.56.50 — 2026-12-05
- **The two Homes have their right names.** On Demand is the Home with your catalogs, Simkl and trailers (the default); Back to the Future is the classic library. Options > Start up in now offers On Demand, Back to the Future and TV guide, each starting where its name says (your setting is unchanged). The Options section for catalogs, Simkl and TMDB is called On Demand, the top menu's stop to the other Home is named for where it goes, and the guide's button and the messages follow suit.

## Alpha 0.56.49 — 2026-12-05
- **A title keeps its background.** A title's pictures come from several places that answer at different times, and the big background swapped to a different picture a moment after it appeared (Midsomer Murders). The first background shown for a title now stays its background.

## Alpha 0.56.48 — 2026-12-05
- **The same gap after the highlighted card as between posters.** The yellow ring and the slight enlargement of the highlighted card almost touched the next poster; the posters after it now sit a poster's gap away from the ring.
- **Much less work behind trailers.** Each look-up of a YouTube trailer asks every server at once, a few MB each, and a trailer that would not play was looked up again (five times over) every time you rested on its card; the TV was clearing out about 10 MB of memory a second. Now the server that worked last and NewPipe (straight from the TV) are asked first and the rest only if neither answers in 4 seconds; a trailer that worked is remembered for 3 hours, one that would not play for half an hour; and three tries are made, not five. A server that is still sending the trailer is given longer, up to 36 seconds, instead of being dropped at 12 seconds and every server asked again.
- **A trailer goes back to the artwork before its closing credits.** Most trailers end on 10 to 15 seconds of names on black, which sat in the card as a black picture; the card now returns to its landscape picture and logo for the last tenth of the trailer.
- **Series have their description in the banner too.** Series from your Simkl lists come without one, and their details were only fetched once you opened them; they are now fetched as soon as the series is in the banner or under a row.
- **Simkl knows what you are watching.** When a Back to the Future title starts playing, Simkl shows it as being watched; when you pause or leave, Simkl keeps where you got to, so another app can carry on from there. Finishing still marks it watched.
- **Resume points from Simkl.** Where you stopped in another app joins Continue watching, and Resume starts there (worked out from the title's running time).
- **Favourite adds to your Simkl Plan to watch** as well. Un-favouriting leaves Simkl alone: its only way to take a title off a list also wipes that title's watched history and rating.
- **Continue watching includes your next Simkl episodes.** For the shows on your Simkl Watching list, the next episode to watch joins Continue watching (every one, the most recently watched first), alongside where you stopped on this TV. Finish an episode here and Simkl's next one takes its place. When a new episode of a show airs, that show comes to the front. The app checks Simkl for changes at start, every 20 minutes and whenever something is marked, and fetches the list again when it has changed (and every 6 hours, as a new episode airing changes nothing Simkl can be asked about). Removing one from Continue watching hides it until there is a newer episode.
- **Cast & Crew no longer bobs up and down** as you move between episodes on a title's page. The episode's details now always keep the same room: one line for its name and two for its description, there or not.

## Alpha 0.56.47 — 2026-12-05
- **Posters fade in once.** A card used to go from clear to its title's colour to its poster; it now stays its plain dark until the poster is in, then the poster fades in (or is simply there when it was already on the TV).
- **The new logo** is on the loading screens and in Options.
- **Home opens whole.** At start-up Home is drawn behind the loading screen, which stays until Continue watching's posters, the wide picture and the background are ready (two seconds at most), so the colours no longer flick over to pictures in front of you. The rows below fill in after.
- **Continue watching gets its pictures first.** At start-up only the first row asks for its pictures; the rows below ask once Home is on screen. The TV reads only a few pictures at a time, and a couple of hundred from the lower rows held up Continue watching's own posters (already on the TV) by two to four seconds.
- **Pictures already on the TV are no longer held up by ones still downloading.** A picture not yet kept used to be downloaded in full before the page got it, tying up one of the few request slots; at start-up Continue watching's posters waited about four seconds behind a couple of hundred downloads. New pictures now stream in as they download.
- **A bigger picture cache.** It was full at 300 MB, pushing out pictures you had already seen; it now keeps up to 1.5 GB (less if the TV would be left with under 2 GB free).
- **No gap after the wide picture when you hold a direction.** The posters slid to close the space on every press and never caught up while the button was held; held down, they now step one place a press.

## Alpha 0.56.46 — 2026-12-05
- **Holding a direction no longer empties the row.** Pressing faster than a card glides started each glide from where the cards were mid-way, so the lag grew with every press and the whole row slid off the screen until you stopped. Each press now finishes the last glide first and moves exactly one place.
- **The wide spot stays put.** The card that takes it shows there at once instead of flying in from three places along, and the posters glide one place. Held down, the row moves at an even speed and the details stop fading on every press.

## Alpha 0.56.45 — 2026-12-05
- **Smoother moving on Home.** The snow was the biggest cost: four full-screen sheets of flakes redrawn on every frame made moving along a row stutter (up to 180 ms) on the Google TV Streamer. Home now uses the lighter two-sheet snow, which keeps falling while you move. **Options > TV Guide > Snow on Home** switches back to Full (as it was).
- **No dark tiles while pictures load.** Each card shows its title's colour until its poster or landscape picture arrives, and the next few posters are fetched before they slide in.
- **Card pictures at the size they are shown.** Posters and wide-card pictures were fetched at up to three times the size they are drawn, and the TV decoded each one the moment it appeared, holding up the frame after a press for up to 200 ms.
- **Moving along a row no longer re-lays out the page.** The wide card used to change width on every press, which made the whole row lay itself out and repaint again. Now every card keeps its poster size, the landscape picture is drawn over the highlighted one at the wide size, and the cards after it slide along; each row also lays itself out on its own. The work done on each press fell from 40 to 60 ms (two or three missed frames) to about 13 ms.
- **The big background waits until you have stopped** (0.7 s instead of 0.38 s, which fell between presses), and its picture is fetched while you wait, so it swaps at once.

## Alpha 0.56.44 — 2026-12-05
- **Options has new General and Addons sections, and six settings are out of Experimental.** General holds Start up in and Loading screen. TV Guide gains Live TV mode and Join in progress. Addons holds your addon list and Use addons as a main source. They all work with Experimental off now; Magic EPG, Interface size and the rest stay in Experimental.
- **No half-cut rows in Options.** Browsing the sections, a long section shows only the rows that fit whole, with a note of how many more there are; they come into view as you move down.

## Alpha 0.56.43 — 2026-12-05
- **Continue watching (and other short rows) no longer empty themselves.** Moving back and forth near the end of a short row dropped a card each time until the row was blank, though nothing was removed from the list.
- **The row below stays still.** Moving along a row, the next row used to jump up and down as each title's description ran to a different number of lines (or had no cast line). The details now always keep the same room.

## Alpha 0.56.42 — 2026-12-05
- **No poster flash when the next card turns wide.** Moving along, the card that takes the wide spot used to show its poster for a moment while its landscape picture faded in. The picture now appears at once, and the landscape pictures of the cards around you are loaded in advance. The card you leave no longer slides off as a poster beside it; it goes at once.
- **A new app icon.** A simple gold TV and the Telly Addicts name in the app's own font, as a clean logo like the other apps on the home screen, instead of the busy cartoon picture.

## Alpha 0.56.41 — 2026-12-05
- **The highlighted card is always the wide picture.** On Back to the Future and On Demand rows, the card you are on shows its landscape picture and title logo from the moment you land on it, and every other card is a poster. Moving along, the next card takes the wide spot straight away while the row glides, instead of starting as a poster and growing half a second later.
- **Trailers no longer freeze a few seconds in.** YouTube sends a trailer in bursts with long gaps between them; the player started with only 2.5 seconds in hand, so the first gap froze the picture. Trailers now wait until 20 seconds are in hand before they start. And a trailer that does stop coming now steps aside to the picture as intended (a timing slip had kept that from ever happening).
- **The yellow highlight is no longer cut off on the left** of the first card in a row.

## Alpha 0.56.40 — 2026-12-04
- **Posters while you move, the wide picture when you stop.** Every card stays a poster as you move along a row, so it steps evenly; half a second after you stop, the highlighted card opens out into its landscape picture and the cards beside it ease along. The card you leave slides off to the left instead of vanishing.
- **The trailer carries on behind a title's page** when you press OK on its card, and steps aside after a second and a half if YouTube stops sending it.
- **No bounce moving along the rows.** The highlighted card used to finish its slide a little bigger than it rests and snap back, and the row jumped part of the way before sliding. Now every card glides from where it was to exactly where it lands, at its resting size.
- **The backdrop waits until you stop.** It only changes once the highlight has settled on a title, instead of fading on every press while you move along.

## Alpha 0.56.39 — 2026-12-04
- **No more flicker as you move along the rows.** The full-screen backdrop used to fade in from dark each time the highlight moved; it now cross-fades from the old picture to the new one.
- **Smoother browsing in Back to the Future.** Its catalog rows load in the background in a burst, and each one used to redraw the page at once, even while you were pressing keys; they now redraw once the keys rest.
- **A trailer that stalls steps aside.** YouTube sometimes stops sending a trailer part-way through, which left a frozen frame in the card. After three seconds without picture it now goes back to the backdrop and logo.

## Alpha 0.56.38 — 2026-12-04
- **1080p trailers.** Back to the Future's trailers (in the widened card and full screen from a title's page) now play through the app's own player, which joins YouTube's sharp picture with its sound; the page's player could only get 360p. What was playing behind On Demand comes back when you leave it.
- **Santa and the DeLorean follow the menu.** Santa's plough drives across Home and the DeLorean across the Back to the Future stop, also when the app starts in Back to the Future (where Home shows it and that stop shows the usual Home).
- The quit message no longer names a particular TV box: "You will go back to your TV’s home screen."

## Alpha 0.56.37 — 2026-12-04
- **Every episode can be reached on a title's page.** The episodes row always showed the first three big pictures, so a later one (The Witch Farm's episode 4) stayed off the screen when highlighted. The row now moves along with the highlight, as do Cast & Crew, More like this and a person's titles.
- Camera copies, screeners and AI upscales ("2160p.Ai") are listed again in Find sources for now; they will probably be left out later. Samples, trailers, 3D and extras are still left out.

## Alpha 0.56.36 — 2026-12-04
- **No trailer behind another app.** Pressing Home while a Back to the Future trailer was about to start could start it anyway, hidden. Going to the background now stops trailers and their timer.
- **Trailers keep working on a TV left on for days.** A trailer's YouTube address was remembered for the whole session, but those addresses expire after a few hours; it is now kept for an hour and found again after that.
- **An addon answer over 3 MB** is no longer cut off and silently dropped: the log says the answer was too big.
- Behind the scenes: every build now first checks that no two parts of the page share a name (what broke the loading screen) and runs the tests for the source ranking, the library routing and the built-in addon. A failure stops the build.

## Alpha 0.56.35 — 2026-12-04
- **Starting in Back to the Future no longer hangs after it opens.** The guide's 66 channels used to load behind it straight away, and that held the screen still for the first twenty seconds or so. In this start-up mode the guide now waits until something needs it: the usual Home (the Back to the Future stop on the menu), the other tabs, Favourites, Search, the guide or a channel. Back to the Future titles play without it.

## Alpha 0.56.34 — 2026-12-04
- **Start in Back to the Future** (Options > Experimental > Start-up: EPG, On Demand, or Back to the Future). Back to the Future becomes Home: its catalogs need no channels, so the app opens straight into it without waiting for the guide. Its stop on the top menu then opens the usual Home (On now, Continue watching, the genre rows) with the time-travel jump, while the guide finishes loading behind it.
- **The top menu wraps round:** right from Options goes to Home, and left from Home goes to Options.

## Alpha 0.56.33 — 2026-12-04
- **On Demand has the new look too.** Every show and film opens the same page as Back to the Future: the backdrop across the screen, its logo, details, genres, summary and cast, a big Play with round buttons (Sources, Trailer, Favourites, More), and further down the episodes as big pictures with each one's name, date, length and summary, the cast as round photos (OK opens the person and what else they are in), and More like this. With a TMDB key, a show's cast and similar shows, a film's cast photos, scores and trailers come from TMDB.
- **On Demand's rows match Back to the Future:** bigger posters, the highlighted one first and widened to its backdrop and logo, its details under the row, the backdrop across the whole screen.
- On now keeps its smaller landscape cards (the bigger posters are for the other rows), and every row now ends on the same line: six posters fill exactly the width of On now's five cards.
- **Home's big picture follows On now:** it turns over through what is on each channel now, and OK on it watches that channel.
- The sources page keeps the cast line on screen (the details stay on one line and the summary on three).

## Alpha 0.56.32 — 2026-12-04
- **The loading screen and the new sources page are fixed.** The sources page had borrowed two names the loading screen's TV set already used, so each picked up the other's look: the TV set was a mess, and the sources list was drawn half off its panel with the set's knobs on every line. The sources page now has names of its own, and its title is no longer cut off.
- AI-upscaled copies marked only with "2160p.Ai" in the file name are left out too.

## Alpha 0.56.31 — 2026-12-04
- **A new sources page.** Find sources (and Auto play while it looks) now shows the title the way the big picture does: its backdrop across the screen, the poster, the clear logo, IMDb and TMDB scores, the details, genres, summary and cast. On the right is one list of links, under a progress bar that shows how many addons have answered and which are still being asked.
- **The best links first, from all your addons together.** Each link is scored on its own: the highest resolution first (now read from the file name and picture size too), then how well it plays on this TV, then where the release came from (remux, Blu-ray, web download, web rip, TV, DVD), then HDR, Dolby Vision and lossless audio, then the bigger file. Your addon order only settles a tie. Each link names its addon, with tags such as Remux, HDR, Atmos or Debrid.
- **Less clutter.** The same file offered by two addons is listed once. Cinema camera copies, screeners, samples, 3D, AI-upscaled copies and extras are left out (unless they are all there is). At most five links of each resolution are listed.
- **Episodes:** a link whose file names the exact episode comes before a season pack, which may open on another episode.
- **Auto play** uses the same order, so it starts the best working link (4K when there is one) instead of always looking for 1080p.

## Alpha 0.56.30 — 2026-12-04
- **Home's big picture matches Back to the Future.** Logo first, then the details, a two-line summary and one More info button that opens the title's page (Play is there). The Shows, Films and Kids tabs are the same.
- **The bottom row on Home fades out** above the snow and Santa's plough, as in Back to the Future, instead of being cut off.

## Alpha 0.56.29 — 2026-12-04
- **Home is different each time.** Every genre row (Drama, Comedy, Films, Game shows…) comes in a new order each time the app starts, and stays the same while it is open. A channel's own row keeps its order.
- **No Music on Home.** The Music TV row is gone from Home (it is still on the Shows tab), and A bit of everything no longer takes from the music channels.
- While Home is still loading, the top no longer shows a big "Drama" over empty cards.

## Alpha 0.56.28 — 2026-12-04
- **The snow and the car show in the Back to the Future rows too.** The next row used to run to the bottom of the screen and cover them; it now fades out just above them.
- **A smaller DeLorean** drives past the bottom of Back to the Future (60% of its old size).
- **On now and Continue watching appear on their own while the app starts.** On Demand opens before the guide has built its schedules, and its home page was not drawn again as they came in, so those rows only showed after a key press. The page also kept the row it first drew (Drama) at the top when On now and Continue watching arrived above it, so they were scrolled out of sight: at the top of the page the first row is now always the one shown. It now redraws as channels become ready.

## Alpha 0.56.27 — 2026-12-04
- **Smaller posters in Back to the Future.** The first row now ends above the bottom of the screen, so the snow and the car going past can be seen again, and nothing is cut off. The highlighted card still widens to its backdrop.

## Alpha 0.56.26 — 2026-12-04
- **No stray one-title row after watching something.** A title opened straight from a row, then played and stopped, came back on its page through a temporary row holding just that title. Leaving the page left that row on the home page, under the big picture (MobLand, The Rings of Power). Back from the page now returns to the row it was opened from, and the temporary row always goes.

## Alpha 0.56.25 — 2026-12-04
- **The top of Back to the Future works again.** Its big picture only looked at the catalog rows, which load as you scroll to them, so with Continue watching and Simkl on top it had nothing: it did not change between titles, and Down went straight past its More info button. It now uses Continue watching and Simkl too, and loads the first catalog rows at once, so it turns over every few seconds and Down from the menu reaches More info.
- **Continue watching is no longer cut off at the bottom.** The first row now sits whole under the big picture (the summary there is two lines).

## Alpha 0.56.24 — 2026-12-04
- **IMDb ratings in Back to the Future.** A yellow IMDb chip sits beside the TMDB score, under the rows and on a title's page. It comes from Stremio's own details (Cinemeta, or the catalog addon when it gives one): free, no key needed, one small request per title, and only when the addon did not include it.
- **The top of Back to the Future has one button, More info**, which opens the title's page (Play is there). OK on it does the same.
- **The backdrop fills the whole screen behind the rows**, dimmed, so it carries on between the rows and the details, as on a title's page.
- **Sharper episode pictures** on a series' page (TMDB's larger stills).

## Alpha 0.56.23 — 2026-12-04
- **Back to the Future has a new look.**
  - **Rows:** bigger posters, with the highlighted title always first and widened to its backdrop and logo. Its details sit under the row: year, genres, length, certificate, TMDB score, a three-line summary and the cast. The top menu steps away while you are in the rows.
  - **Top of the page:** the logo comes first, then the details, summary, cast and buttons, with the first row peeking at the bottom.
  - **A title's own page:** the backdrop across the whole screen, with the logo, TMDB score, details, certificate, genre tags, summary and cast. Along the bottom are a big Play (or Resume) and round buttons for Restart, Sources, Trailer (full screen), Favourites and More, each named as you reach it.
  - **Further down the page:** Episodes, as big pictures with the highlighted one's name, date, length and summary, and season tabs; Cast & Crew as round photos with the part each plays; and More like this, now for series too.
  - **A person's page:** OK on someone in the cast opens their photo, birth date and place, and biography (OK to read it all), plus the titles they are best known for. OK on one of those opens it.
- With a TMDB key, these pages fill their gaps from TMDB even with TMDB enrichment off: episode dates, lengths and summaries, a missing summary, genres or length, and a series' cast.

## Alpha 0.56.22 — 2026-12-04
- **TMDB enrichment for Back to the Future** (Options > Back to the Future > TMDB enrichment; needs your TMDB key). On, TMDB is used instead of what the catalog addon gives: the summary, genres, running time, poster, backdrop and logo, every episode's name, picture, air date and length, the cast (now shown for series too), and the trailer. A series keeps the addon's episode numbers, because the stream addons find episodes by them; if the addon lists no episodes, TMDB's list is used. Off, TMDB only fills in a missing trailer, logo or backdrop, as before.

## Alpha 0.56.21 — 2026-12-04
- **Back to the Future asks TMDB when a title is missing something** (with a TMDB key in Options). A title whose addon gives no trailer, or one that will not play, plays TMDB's trailer instead (up to three are tried, official English trailers first). A title with no logo or backdrop, or one whose picture will not load, gets TMDB's: the logo in English, the backdrop without words on it. One request per title, only when needed; nothing that already works changes.

## Alpha 0.56.20 — 2026-12-04
- **On Demand is ready much sooner after starting.** It used to wait until the guide had built the schedule of every channel (66 of them, 30 to 45 seconds) and said "On Demand is not ready yet" until then. A channel now counts as soon as its library is known, so On Demand opens a few seconds after the app does, and the guide carries on building in the background; On now fills in as each channel's schedule is ready. With the start-up setting on On Demand, the app now lands there instead of falling back to the guide.
- **Trailers play on the SHIELD.** Live TV keeps playing, muted, behind On Demand, and that was counted as "something is playing", so the trailer never started on a TV that starts in the guide. Only a programme in the small window holds a trailer back now.

## Alpha 0.56.19 — 2026-12-04
- **Back to the Future cards come alive.** The highlighted title widens from its poster to its backdrop with its logo, and after 5 seconds its trailer plays in that card, with sound (from YouTube, through the app's own NewPipe look-up). Moving on, opening a menu or the title, or leaving On Demand stops it, and it never starts while something is playing in the small window. New APK.
- **Pictures are kept on the TV.** Posters, backdrops and logos are now saved on the TV once they have been downloaded (300 MB at most, the oldest going first), instead of being fetched again every time the app starts, and a row's backdrops start loading as soon as it is on screen, so a card widens without the lag. Options > Artwork's clear button empties it too.
- **Simkl rows have backdrops and logos**, from Stremio's picture service by IMDb number, so they widen like the rest of Back to the Future.

## Alpha 0.56.18 — 2026-12-02
- **One look for On Demand.** Everything that opens over On Demand now matches it, instead of taking the TV guide's theme (the Eighties purple and pink): Find sources, the addon and Simkl screens, the hold-OK menu (now a card in the top right over the page), Options and the Info page all use the same dark ground, the same type and one yellow highlight. The rainbow underlines are yellow too, a card's year or decade is always bottom right (certificate top left), and a film page's buttons stay on one line (Cast & info, Save). The TV guide keeps the theme you chose.

## Alpha 0.56.17 — 2026-12-01
- **Favourites shows your favourite titles again.** It only showed a title once the channel it came from happened to be loaded, so most of the list stayed hidden, and titles added from some rows never showed at all. It now loads those channels itself and finds titles saved without a channel.
- **Add to favourites everywhere.** It is now in the hold-OK menu of Back to the Future (and its page has a Favourite button), On now (the show that is on) and a channel's schedule, as well as On Demand and the TV guide. Back to the Future titles are kept with their own details, so they show in Favourites too.
- **Remove from favourites in Favourites always works**: hold OK on a title there and Remove from favourites is in the menu even if the title will not open.

## Alpha 0.56.16 — 2026-12-01
- **Mark as watched and Mark as unwatched in Back to the Future.** Hold OK on a title: on a film it marks the film, on a series the episode you were last on (or the whole show). It is kept on the TV and, when you are signed in to Simkl, on Simkl too.
- **Nicer pop-up messages.** Every message (Removed from favourites, Marked as watched, Could not reach…) is now a card in the top-right corner, just under the On Demand bar, sliding in from the edge, instead of a box that moved between the top and bottom of the screen.

## Alpha 0.56.15 — 2026-12-01
- **Only the exact episode in the sources.** Links for more than one episode (a two-part pilot such as Airwolf's S01E01E02, S01E01-02, S01E01-S01E02) are left out too when one episode is asked for, so Auto play can't start on the wrong part. Season packs and files with no episode number still pass.

## Alpha 0.56.14 — 2026-12-01
- **Simkl in Back to the Future.** Options > Back to the Future > Simkl: press OK and sign in by scanning a QR code with your phone (no password on the TV). Your Simkl Watching, Plan to watch and Watched lists then appear as rows in Back to the Future, newest first, and a film or episode you play there to 85% is marked watched on Simkl. The app has its own Simkl app built in, so there's nothing else to enter. New APK (the app may now talk to api.simkl.com).
- **Find sources follows your addon order.** Links are grouped by addon in the order the addons are set in Options > Experimental > Addons, and within each addon listed by resolution, highest first; links that can't play stay at the bottom.
- **Wrong episodes are left out of the sources.** Some addons (Easynews++) answer with links for the whole show, so asking for Poirot S01E01 listed S11E01, S01E06, S02E01 and more ahead of the right one. A link whose name or file says it is a different episode (S11E01, 1x06) is now dropped before the list is made, in Find sources, Auto play and Use addons as a main source; season packs with no episode number stay.
- **Back to the Future films have their cast and More like this**, from TMDB (needs the TMDB key in Options > Artwork): the cast on the film's page, and a row of similar films you can open and play.

## Alpha 0.56.13 — 2026-12-01
- **Find sources and Auto play with debrid up front.** In every hold-OK menu (On Demand, the TV guide, On now) they now sit on the first screen, right under Play, instead of under More. On now's menu has them for the programme that's on, and the Info page has a Find sources button.
- **On now and the guide keep following the schedule with addons.** With Use addons as a main source on, a live programme that played from an addon was treated as On Demand, so when it ended it stopped ("That was the last episode") instead of going on to the next programme in the channel's schedule. It now carries on like the guide.
- **Film pages: Find sources and Cast & more like this.** A film's page has a Find sources button, and Cast & more like this opens its Info page, with the cast (OK on a name for what else they are in) and similar films.
- **Back to the Future has a hold-OK menu**, on its rows and in the wall view: Play or Resume, Play from the start, Find sources, Remove from Continue watching, Open, Options.
- **Find sources shows each link's addon first and lists them by resolution**, 4K first, then 1080p, 720p and the rest, with links that can't play at the bottom. (From 0.56.14 the addons come in the order they are set in Options, each one's links by resolution.) Auto play still prefers 1080p. A 1080p copy with UHD in its name ("UHD-BDRip 1080p") now counts as 1080p, not 4K.

## Alpha 0.56.12 — 2026-11-29
- **A smaller APK.** The app now carries the FFmpeg audio decoder for ARM TVs only (arm64-v8a and armeabi-v7a), dropping the two x86 copies that were only there for the Android emulator. The APK is about 2 MB smaller (11.6 to 9.8 MB); nothing changes on the TV.
- **The loading screens just say Tuning.** The start-up screen no longer counts the channels as they load ("TUNING 3 / 66", "Loading channels 3 of 66"); it says TUNING while the needle moves. With Use addons as a main source on, the loading screen says Tuning… instead of "Scraping your debrid…".

## Alpha 0.56.11 — 2026-11-29
- **Resume or start again in Back to the Future.** A part-watched title now has two buttons, like the rest of On Demand: Resume from where you stopped (with the time, and the episode for a series) or Play from the start (Restart the episode, for a series). Before, Play always carried on from where you left off. JavaScript only.
- **No more Classic BBC on the loading screen for addon titles.** A Back to the Future title, or anything picked with Find sources, borrows a channel to play on, so the loading screen and the playback bar showed that channel's name (Classic BBC, or whatever was on last). They now say Back to the Future or On Demand instead.

## Alpha 0.56.10 — 2026-11-29
- **Sources on the bar knows which film is playing.** Something played from an addon (Back to the Future, Find sources) now keeps its IMDb number, so pressing Sources on the playback bar asks the addons for exactly that title. Before, it searched by name with the year taken off, which could find nothing or the wrong film. JavaScript only.

## Alpha 0.56.9 — 2026-11-29
- **Up and Down don't change channel in On Demand.** While something from On Demand plays (a show, a film, a Back to the Future title), Up and Down on the d-pad bring up the playback bar instead of jumping to the next or previous channel. Playing from the TV guide, they change channel as before, and the remote's own Channel buttons still change channel everywhere. JavaScript only.
- **Hidden shows report (Options > Debug).** Lists every show and film hidden on this TV, with the date each was hidden (shows hidden before this version say so), and gives an address to open on a phone or computer on the same Wi-Fi with the list ready to send to the scraper, so they can be taken out of the library later. Nothing is removed yet.

## Alpha 0.56.8 — 2026-11-29
- **Fix artwork asks the source you chose.** Scrape artwork on a show now goes to the artwork source set in Options > Artwork first (TMDB, if that's what you picked), then the other keyed source, and TVmaze last. Before, it only ever tried TheTVDB and TVmaze, so a TMDB setting was ignored and things like A Charlie Brown Christmas came back "TVmaze has nothing". On TMDB, a TV special that's filed as a film is found too. JavaScript only.
- **Game On is off the Kids tab.** It was on the teen channel's list, but the Game On in the library is the 1995 BBC sitcom, not a children's show. It stays on Comedy and 90s Sitcoms. A list change: it reaches the TV once pushed, no new APK needed.
- **Disney Shorts.** The classic Disney cartoons are one show now, Disney Shorts, instead of a dozen (Mickey Mouse, Donald Duck, Goofy, Pluto, Silly Symphonies and the rest). Inside it each character has its own section in place of seasons, with the cartoons in date order. The YouTube uploads filed as Disney Animated Shorts join it too. The Disney TV series (Gummi Bears, DuckTales, TaleSpin, Darkwing Duck, Goof Troop, Rescue Rangers, Gargoyles) stay shows of their own, and are now on the Disney channel as well as CITV and the cartoon channels (a list change: it reaches the TV once pushed). The cartoons' names are tidied too: no uploader's catalogue number in front ("03B The Barn Dance Print" is The Barn Dance) and no "Print", "Colorized", "HD" or file ending after. A character picked as another show on this TV with Choose the right show (Donald Duck as Disney Animated Shorts, say) still goes in Disney Shorts, and Disney Shorts has its own poster. On Demand's saved show lists are rebuilt once to pick this up.

## Alpha 0.56.7 — 2026-11-29
- **The DeLorean leaves in a flash.** As it nears 88 mph the car glows in its own shape (no more see-through box around it), then vanishes in a burst of light with a bright streak along the road, leaving the fire trails behind.
- **Continue watching in Back to the Future.** The tab has its own Continue watching row at the top, kept apart from the main one: anything you start from a catalog addon goes in it, with a progress bar, and playing it again picks up where you left off (the same episode, for a series). A film watched to the end leaves the row; hold OK on a card to remove it by hand.
- **The DeLorean clears the snow in Back to the Future.** With Seasonal effects on, the pixel DeLorean drives across the bottom of the Back to the Future tab in place of Santa's snow plough. Everywhere else it's still Santa. JavaScript only.

## Alpha 0.56.6 — 2026-11-29
- **A truer DeLorean in the 88 mph jump.** The car is redrawn on a finer grid so it reads as the DMC-12: a low wedge nose, a short flat roof set well back, the side window behind the windscreen, louvres over the rear glass, stainless sides with the waist crease and gull-wing door line, black wrap-around bumpers, a bigger rear wheel than front, and glowing vents on the rear deck. JavaScript only.

## Alpha 0.56.5 — 2026-11-29
- **A jump through time into Back to the Future.** Opening the tab plays a short animation (under 3 seconds): a stainless gull-wing car (a pixel-art DeLorean DMC-12: wedge nose, flat roof, louvred rear window, black lower strip) races across a night road while the speedometer climbs to 88 mph, a flash, and it's gone, leaving two lines of fire burning where its tyres were. It doesn't hold up the remote, and the tab loads behind it. JavaScript only.

## Alpha 0.56.4 — 2026-11-29
- **Rows show their name only**, with no count beside it ("1990s films", "Action and adventure"), on every row and tab. A long row still ends with See more after 150. JavaScript only.

## Alpha 0.56.3 — 2026-11-29
- **Search results stop at 150 too**, with See more opening them all as a wall, like every other row.
- Continue watching on the Shows, Films and Kids tabs holds only that tab's titles again (0.56.2 had it show everything). JavaScript only.

## Alpha 0.56.2 — 2026-11-29
- **Every row stops at 150, with See more at the end.** A row with more titles than that (Films, the decades and genres, the channels' rows, on every tab) shows the first 150, then a See more card that opens the whole row as a wall of posters, as Back to the Future does. Rows used to stop at 150 with no way to the rest, or (on the Films tab) hold every film in one very long row. JavaScript only.

## Alpha 0.56.1 — 2026-11-29
- **See more in Back to the Future.** Each row ends with a See more card; it opens the whole catalog as a wall of posters, eight across, under the highlighted title's backdrop with its name and details at the top. More titles are asked of the addon as you move down (a catalog hands them out a page at a time: 20 or 50), so the wall runs as far as the catalog goes. OK opens a title, and Back from it returns to the same place on the wall; Back from the wall returns to the row. JavaScript only.

## Alpha 0.56 — 2026-11-29
- **Back to the Future**, a new tab after Favourites, for Stremio catalog addons. Add one in **Options > Back to the Future > Catalog addons**, from your phone with the QR code (same as the stream addons) or by typing its link. Each of its film and series catalogs becomes a row in the tab, with the addon's own posters, backgrounds and logos, and any year: "Only before 2000" does not apply there. Opening a title shows its details and, for a series, every season and episode (from the addon, else Cinemeta); playing one asks your stream addons for it by its IMDb number, so it plays through debrid, like any addon source. With no catalog addon added, the tab says where to add one. Catalog addons can be turned off, moved up or down, or removed in the same list.

## Alpha 0.55.10 — 2026-11-28
- **Logos are sized by their shape.** A logo was drawn at a fixed height, so a stacked one (A Bug's Life) came out small next to a long one (A Bridge Too Far). Each now gets about the same area, the way the streaming apps size them: a long title runs wide and low, a stacked one stands taller, within the room the top of the page has. JavaScript only.

## Alpha 0.55.9 — 2026-11-28
- **The hand-added films arrive on their own.** A TV only fetched data/filmdb-extra.json while it was building a film channel, so one whose film channels were already saved (the Streamer) never fetched it and kept showing 87 Christmas films. It's now checked a little after every start (at most every six hours), and when it has changed, the film channels are built again with the new films.
- **The Films row holds every film**, A to Z, from all the film channels (Kids Films and Christmas Movies too). It stopped at 150.
- **Film series stay together, in order**, in every film row and on the Channels page: A Nightmare on Elm Street, then Freddy's Revenge, then Dream Warriors and so on, where the first of them falls in the row. A film's series comes from TMDb (read once in the background and remembered); one TMDb doesn't put in a series is grouped by its title (Police Academy 2, Halloween III).
- **Films show their background at the top, never their poster.** Every film now has its TMDb backdrop (1,130 of 1,136, in data/filmdb-extra.json), and the big picture uses it; with none, the colour stands in. Picking the Films tab's big pictures no longer reads every film's details, which held the screen for three seconds when the tab opened. The film list (with the hand-added films and backdrops) loads a few seconds after start, so a TV with saved film channels gets them too.
- **Films show their clear logo** (the title as a picture) at the top when highlighted, not just when their page is open: 1,093 films have one in the film list, and for the rest the app fetches one from TMDb the first time the film is highlighted (with the TV's TMDb key) and remembers it. JavaScript only.

## Alpha 0.55.8 — 2026-11-28
- **284 more films from the 70s, 80s and 90s**, from the decade lists on mdblist (nobnobz/decades-70s, -80s and -90s-movies): every film the film database didn't have, with its certificate, genres, running time, summary, poster, logo and cast from TMDb, on The Video Shop (and Kids Films for U and PG family and animated films). They show in the Films tab's decade and genre rows and the film channels, and play through your addons. Explicit and erotic films on those lists were left out (Caligula, Emmanuelle, Salò, The Voyeur and the like), and a few with no certificate on TMDb don't show until they have one.
- The hand-added film list is kept in a file of its own on the TV (it's grown to hundreds of films). JavaScript only.

## Alpha 0.55.7 — 2026-11-28
- **24 more Christmas films**, from the Christmas list on mdblist (hdlists/christmas-movies): every film before 2000 that Christmas Movies didn't have, among them It's a Wonderful Life, Miracle on 34th Street, White Christmas, Holiday Inn, Meet Me in St. Louis, The Bishop's Wife, Scrooge (1951), Christmas in Connecticut, The Apartment, The Shop Around the Corner, Little Women (1994), and the Grinch, Charlie Brown, Rudolph, Frosty and Little Drummer Boy specials, each with its certificate, genres, running time, summary, poster, logo and cast from TMDb. Gremlins, Edward Scissorhands and Black Christmas (already in the Video Shop) are on Christmas Movies too. They have no file of their own, so they play through your addons (Magic EPG), like the other films without one.
- **Films can be added by hand** in `data/filmdb-extra.json`, which the app merges into the film database. The scraper never writes it, so nothing in it is lost when the scraper sends. JavaScript only.

## Alpha 0.55.6 — 2026-11-28
- **More rows on the Films tab.** 1970s, 1980s and 1990s films, each in year order, then Action and adventure, Comedy, Drama, Horror, Thrillers and Sci-fi and fantasy (from the film channels), and War, Westerns, Romance, Crime and mystery, Animated, Family and Music films (from each film's details: these fill in a moment after the tab first opens, and are remembered). They're on the Films tab only, so Home stays as it was, and they hold every film (a row elsewhere stops at 150). The older Sci-fi and fantasy and Thrillers and horror rows, which repeated the new ones, are now on Home and Shows only. JavaScript only.

## Alpha 0.55.5 — 2026-11-28
- **On Demand no longer rebuilds every channel after new artwork.** Its saved index was tied to the revision of the shared artwork file, so every Send to TV app that touched art.json made every TV build all 62 channels again: the first genre row took 22 seconds and Continue watching 46 on the Streamer tonight. New artwork now only refreshes the pictures in the saved rows, which takes a moment. The first start of this version builds the index once more (its key changed). JavaScript only.

## Alpha 0.55.4 — 2026-11-28
- **Game shows: only the British version.** The Telly Addicts addon now skips American, Australian, Canadian and New Zealand versions of the game shows, the same way the scraper does: a copy naming a foreign presenter, network or channel (Bill Cullen's Blockbusters, David Ruprecht's Supermarket Sweep, BUZZR, GSN, NBC…) is left out, and for the shows whose foreign version is common and usually unlabelled (Supermarket Sweep, Blockbusters, Wheel of Fortune, Jeopardy, Whose Line Is It Anyway and others) a copy must show something British: a UK presenter or channel, "UK", "Series 3", a British date, a pound sign, or a year only the British version was on. On YouTube a video that doesn't name the show is left out too (woodcarving under "Whittle", Casualty 24-7 under "Every Second Counts"). The rules come from the scraper's new `uk_versions.py` through addon-rules.json; `tools/test_tellyaddon.js` checks the app agrees with the scraper (it did on all 11,227 game show copies). JavaScript only.
- In the scraper's library, 3,021 archive.org copies and 916 YouTube videos of game shows that weren't the British version (or weren't the show) were removed; they reach the TV with the next Send to TV app.

## Alpha 0.55.3 — 2026-11-28
- **Daytime TV is off the Kids tab.** The Off School channel (Neighbours, Kilroy, This Morning, Changing Rooms, 999 Lifesavers and the like: telly for a day off school) was counted as children's TV, so its shows turned up on Kids and in "Kids' TV and cartoons". It now sits in the Entertainment row. JavaScript only.

## Alpha 0.55.2 — 2026-11-28
- **Shows, Films and Kids each show their own titles.** They used to open on the same picture and Continue watching as Home, and their rows mixed TV and films (horror films under Shows, *The Tripods* on Films). Now each tab's big picture, Continue watching and rows hold only its kind: TV on Shows, films on Films, and on Kids the children's channels' shows and films up to a PG. "A bit of everything" stays on Home, and a row with nothing for a tab is left off it.
- **A clearer On Demand.** The top menu has a dark fade behind it and brighter tabs, so it reads over a light picture. The snow is faint behind the words on the left and full over the picture. The highlighted poster shows its name along the bottom. The decade badge moves to the bottom-left corner, off the posters' own titles. A title with no backdrop (every film has only a poster) shows its poster, whole, on the right of the big picture instead of a plain colour, so the Films tab gets a big picture too. Film rows count films, not shows.
- **Channels' filters look like buttons**, with a ▾ on the ones that change when pressed.
- **Favourites** names its list for what is in it (Shows, Films, or Shows and films), says Channels instead of Browse, and uses the same poster size as the rest of On Demand. JavaScript only.

## Alpha 0.55.1 — 2026-11-28
- **Find sources lists your library's copies too.** Alongside what the addons find (debrid first), the list now shows the episode's own archive.org and YouTube copies from the library, marked *Library*, archive.org before YouTube. They're there at once, before the addons answer, and stay when an addon finds nothing. Picking one plays it the way On Demand does, with the other copies behind it if it fails. An addon result that is the same file as a library copy is listed once.
- **On Demand's Find sources and Auto play with debrid ask for the episode picked.** They always asked the addons for episode 1 of season 1, whichever episode was highlighted.
- **Every source says where it's from**, in the left-hand column: *Debrid*, *Telly Addicts* (the built-in addon), *Library*, or *Addon* for another addon that isn't a debrid service. The picture quality moves to the right, beside the size.
- **The Telly Addicts addon's sources say where they're from**: "archive.org · file name" or "YouTube · video title", short enough that the addon's name stays on the row (the upload's long title pushed it off).
- **No audiobooks from YouTube.** The scraper's YouTube junk words now include audiobooks, audio dramas and readings ("read by", "narrated by"); the Telly Addicts addon gets them through its rules, and looks again at what it found under the old rules. JavaScript only.

## Alpha 0.55 — 2026-11-28
- **The Telly Addicts addon, built in.** The Telly Addict Scraper's search now runs on the TV itself, as an addon called *Telly Addicts addon* at the end of Options > Experimental > Addons (added once, on; turn it off or remove it like any other). Asked for an episode, it finds the show on TVmaze, searches the whole show once on archive.org and YouTube, and keeps only what the scraper would: the show's name in the title, no junk words or box sets, a sensible file size, no American or foreign-language copies, no video game recordings, and on YouTube only full episodes. Episodes are matched by their number, their air date, or their title. Everything found is remembered for a week, so the show's other episodes answer at once. archive.org copies come before YouTube ones.
- The first ask for a show takes about 10 seconds; the addon answers as soon as a copy of that episode turns up and carries on with the rest. No computer or server is needed, at home or away.
- **Its rules are the scraper's own.** The scraper's `addon_rules.py` writes them to `data/addon-rules.json`, sent with every Send to TV app, and a copy comes with the app. `tools/test_tellyaddon.js` checks the app reads uploads the way the scraper does (435 checks from the scraper's own answers).
- YouTube searches go through the app's YouTube library (NewPipe), as playback already does. Needs this APK.

## Alpha 0.54.51 — 2026-11-28
- **An episode plays from the copies On Demand already has when no addon does.** On Demand puts every copy of an episode together (an addon's, archive.org's, YouTube's), but when the addon had nothing the app searched again by season and episode number. Copies numbered differently were never found: Top of the Pops on YouTube and archive.org is often numbered by year (S1976E30) where the guide and the addons use S13E30. The stored copies now play first, archive.org before YouTube.
- **The YouTube copy is also found by its broadcast date** when its numbers differ, for the guide's programmes too. JavaScript only.

## Alpha 0.54.50 — 2026-11-28
- **No blank cards in On Demand.** A show no artwork service has a poster for (Mickey Mouse, Pluto, Goofy, Donald Duck, MTV Christmas, VHS Christmas and about 160 others) now shows a picture from one of its own uploads: the archive.org upload's picture, or else a YouTube video's thumbnail, the same order the copies play in. A real poster found later (the artwork scan, a pick, or the scraper) still takes its place. The Disney shorts get a frame from one of the cartoons instead of the plain title card.
- **Top of the Pops by year and date.** Its copies were numbered three different ways (S23E04, S1965E04, a date in the file name), so On Demand showed a "Season 23" beside "1986" and the same edition more than once. Every copy is now filed by its broadcast date: a season per year, the editions in date order, each one named by its date ("25 September 1986"), with every copy of an edition (archive.org, YouTube, an addon) together.
- **Top of the Pops has its own episode guide**, built from the TOTP Archive (totparchive.co.uk) by tools/totp_guide.py: every edition from 1964, with its presenters and each act, song and chart position. The TV reads it from tools/totp-guide.json on GitHub, so it arrives once that is pushed.
- On Demand's lists are built again once to pick this up. JavaScript only.

## Alpha 0.54.49 — 2026-11-28
- **One show in On Demand, whatever its episodes came from.** Some shows were listed two or three times because archive.org and YouTube name them differently. Two fixes:
  - YouTube videos filed under a short name are moved to the show their title names: Delia Smith's Winter Collection and Summer Collection episodes are no longer under "Delia Smith", and the same for Bucky O'Hare, Captain N, Starcom, The Jenny Jones Show, Garfield and Friends, Noddy's Toyland Adventures and others (159 videos).
  - Names that are plainly the same show are brought together: Basil Brush, The Mr Men Show, MTV Most Wanted, Captain Planet, Supermarket Sweep, The Generation Game, Vic Reeves Big Night Out, Pebble Mill at One, Walt Disney Cartoon, and Delia Smith's Christmas. Sequels and spin-offs (Yes Prime Minister, Whatever Happened to the Likely Lads) stay apart.
- **Video game cartoons are off On Demand's Game shows row.** The row took in the Video Games channel, so Pac-Man, Donkey Kong Country, Darkstalkers, Dragon's Lair, Fatal Fury, Saturday Supercade, Tekken, Virtua Fighter and Zillion showed up among the game shows. They are still on the Video Games channel, and the cartoon ones on the cartoon channels.
- On Demand's lists are built again once to pick this up. JavaScript only.

## Alpha 0.54.48 — 2026-11-28
- **Artwork found by a scan stays after a restart.** On Demand's rows are saved with the picture each show had when they were built, and after a restart the cards used that picture, so a poster the scan found for a show with none (or with the scraper's stand-in) went back to the old one. A show this TV has found or picked its own artwork for now looks it up instead. JavaScript only.

## Alpha 0.54.47 — 2026-11-27
- **No YouTube on Christmas Movies, or any film channel.** YouTube is for TV episodes and specials: a YouTube show is never put on a film channel now, so Christmas Movies is its archive.org films only. That includes YouTube copies that used to come in because their name matched a show on the channel. The film channels' On Demand lists are built again once to drop them.
- **The 18 Christmas specials that were listed on Christmas Movies are on the TV Christmas channels instead** (tools/shows.json): The Snowman, Father Christmas, A Charlie Brown Christmas, the Grinch, Rudolph, Frosty, Robbie the Reindeer, Raymond Briggs and Santa's Last Christmas on Children's Christmas; A Ghost Story for Christmas, Carry On Christmas, Christmas Night with the Stars, The Queen's Christmas Message, Kenny Everett, Noel's Christmas Presents, Bing Crosby, Julie Andrews and The Flint Street Nativity on Christmas TV. The channel lists are read from GitHub, so this part reaches the TV once it is pushed.

## Alpha 0.54.46 — 2026-11-27
- **Playing again after Back works.** Back from a show you opened in Continue watching put it first in that row, and the open show page then belonged to whatever had moved into its old place: OK on Play did nothing (Count Duckula). The highlight now stays with the show when a row is put in a new order.
- **Back from something picked in the guide goes back to the guide**, not to On Demand, when On Demand is the start screen (as the comment in the code always said). Back again goes on to On Demand, and OK on the same programme goes straight back to the picture.
- **Starting a programme no longer freezes for half a second looking for its YouTube copy:** only that show's YouTube videos are looked at, not all 1,400 shows'.
- **A play that finds no source goes back to the show page at once.** It used to build On Demand again from scratch (3.5 seconds on the SHIELD, The Krypton Factor). The same quick way is now used when a show's last episode ends and when you answer No to "Still watching?". JavaScript only.

## Alpha 0.54.45 — 2026-11-27
- **Santa and the snow keep moving while you move around the guide.** Every button press stopped the snow, the drifts and Santa's plough for a fifth of a second, so moving through the guide made Santa stutter across the screen (stopped about one tenth of the time on the SHIELD). Measured with and without the pause, buttons answer just as fast without it (14 to 15 ms typical), so it is gone.
- **The debug log's "Santa's plough sets off" time is right again.** Those pauses pushed the plough later and later than the time the log gave (26 seconds out after a while). JavaScript only.

## Alpha 0.54.44 — 2026-11-27
- **Start-up holds the screen less.** The 35 channel lists read before the guide opens are now read in the background too (they took up to 2.8 seconds on the SHIELD, in one stretch).
- **Other shows' episodes no longer turn up under the wrong show.** An archive.org favourites list called "Wheel of Fortune Game Show Network" held A Charlie Brown Christmas, Barney and Jay Jay the Jet Plane, so they were on Game Shows as Wheel of Fortune. A file from a favourites list now has to name its show, and a file named for a different show in the library (Fireman Sam filed under Pingu) goes with that show. Checked over the whole library: it removes 10 files and nothing else. Each TV sorts the library again once.
- **A Charlie Brown Christmas, The Good Life, Mr Bean, The Snowman and 59 other YouTube shows are off Game Shows.** A YouTube show the scraper gave no channel was put on Game Shows; it now goes only on the channels that list it (every one of them is listed somewhere).
- **The YouTube list is kept on the TV again.** It grew to 6 MB, which no longer fitted where it was saved, so every start downloaded it again (the saved copy dated from 23 November). It is now kept as a file, read in the background, and fetched again every 6 hours as intended.
- **Looking for artwork that was never saved costs nothing.** Posters, backdrops and episode details are looked up for many shows at once (the hero, the rows); a show with nothing saved was still asked for its file each time, which added up to almost half a second. The app now knows which files exist. JavaScript only.

## Alpha 0.54.43 — 2026-11-27
- **Big saved files no longer freeze the screen while they are read.** The saved library (13 MB), the Magic EPG episode and film lists, each channel's schedule and On Demand's saved rows are now handed to the page in the background by the TV app. Reading them used to hold the screen: up to 1.5 seconds for the library and most of a second for each On Demand channel, again and again while the rows filled in.
- **Back from a video always puts On Demand back as it was, at once.** When On Demand had not been marked on the way out (for example after Options), Back built the whole page again, which took about 8 seconds. The page is only hidden while a video plays, so it is now simply shown again.
- **Start-up waits less:** the episode lists and channel schedules it reads before the guide opens are read in the background too.
- **Channels built after a library update no longer freeze the start-up.** Each channel is now worked out a row at a time, not in one go (that took up to 5 seconds per channel).
- Needs the new APK (the TV app now serves the saved files to the page).

## Alpha 0.54.42 — 2026-11-27
- **A show with no poster is looked up as soon as you stop on it.** In On Demand (the rows, a show's page and Browse), resting on a show that has no poster, or only the scraper's stand-in picture, asks the artwork services there and then: the one chosen under Options > Artwork first, then the others that can be asked (TheTVDB and TMDB need their keys). The poster appears as soon as one is found.
- **What each look found is written to the debug log** as a POSTER line (found on which service, or which services had nothing). Shows that no service has a poster for are listed together at the end of the debug log, ready to send to the scraper.
- **Options > Scan my artwork now looks up shows that only have a stand-in poster.** It used to skip any show with a picture and a backdrop, stand-in or not. JavaScript only.

## Alpha 0.54.41 — 2026-11-27
- **Fewer freezes in On Demand and Options.** Building On Demand's rows checked every show for a saved artwork fix by reading a file, one show at a time, even though almost no show has one. That held the screen for up to a second per channel, over and over while the rows were built. The app now knows which fixes exist and skips the rest.
- **The TV's own storage is no longer full.** Episode lists saved by earlier versions were left in the page's storage after they moved to files. They are never read from there, but they filled it (5 MB), so the debug log stopped being saved and settings were kept only in their files. They are cleared once at start. JavaScript only.

## Alpha 0.54.40 — 2026-11-27
- **YouTube episodes have pictures.** Episode cards for a YouTube copy (Beadle's About and the other YouTube-only shows) used to be blank; they now show the video's own thumbnail, as does an archive.org episode whose upload is shared with other episodes when it has a YouTube copy.
- **A missing episode tries its YouTube copy sooner.** When no addon has an episode, the app now plays the YouTube copy it already knows about before starting a fresh archive.org search (which could take 25 seconds). An archive.org link found before still comes first.
- **The missing episodes report counts what you actually have.** Since On Demand moved to its saved index, the report saw no episodes at all and listed every one as missing. It now counts the archive.org files and the YouTube copies, but not the guide's stand-in episodes. `tools/missing_report.py` counts the YouTube copies too.
- **No show is left without a poster.** When TMDb, TVmaze and TheTVDB have no poster, the scraper now sends the show's archive.org picture or a frame from one of its YouTube videos (marked as a stand-in), and the TV's own artwork scans keep looking for a real poster for those shows. This arrives with the next artwork send from the scraper.

## Alpha 0.54.39 — 2026-11-27
- **Back twice to quit is easier to do.** The two presses can now be up to 1.5 seconds apart (it was 0.8), and the gap is measured from when you pressed Back, not from when the busy screen got round to it, so a slow redraw after the first press no longer makes the second one miss. On the On Demand start screen, Back from a row now counts as the first press, so it takes two presses there, not three. Needs the new APK (the TV app now stamps each key press with its time).

## Alpha 0.54.38 — 2026-11-27
- **Season codes with a year in them (Top of the Pops S1976E01) are split properly in the guide**, so the show name is no longer shown with the code stuck on it. JavaScript only.

## Alpha 0.54.37 — 2026-11-27
- **62 shows that were on no channel now have one:** Christmas specials on Christmas Movies, classic sitcoms (The Good Life, Till Death Us Do Part, Only When I Laugh...) on Sitcoms, Rentaghost and T-Bag on Children's World, Reeves and Mortimer on Comedy and Saturday Night, and the rest on Light Entertainment, Cartoons or Drama. The lists are fetched from the web, so they reach the TV without a new APK; the version also adds ITV/BBC for six of them.

## Alpha 0.54.36 — 2026-11-27
- **Shows that exist only on YouTube now appear on every channel that lists them**, not just the one channel the scraper filed them under. Beadle's About was only on Saturday Night; it is now also on Entertainment, ITV and 80's TV. This was why many shows seemed to be missing from channels.
- **ITV, BBC, 80's TV and 90's TV now include YouTube-only British shows** (about 170 of them, from a built-in list of who made each show and when it began), as the library shows already did.
- The saved On Demand lists are rebuilt once in the background to pick this up. JavaScript only.

## Alpha 0.54.35 — 2026-11-27
- **Back from a video remembers where On Demand was left**, whichever way you left it, so Back restores the page instead of rebuilding it (the slow way took 8 to 10 seconds).
- **TMDB results are logged and shown.** The artwork scan now logs "TMDB found / no match / failed" for each show and film, and the TMDB key row in Options shows the running count.
- **The scan's first line is clearer:** shows and films are counted separately, with how long the list took to work out.
- A bogus "262625 ms" timing line in the log is no longer written. JavaScript only.

## Alpha 0.54.34 — 2026-11-27
- **Fixes a crash in Options > Artwork.** The new "Artwork from" row had no place on the screen, so opening Options crashed the app. JavaScript and layout only.

## Alpha 0.54.33 — 2026-11-27
- **Choose the artwork service in Options.** Options > Artwork now has an **Artwork from** row: TheTVDB, TMDB or TVmaze. The artwork scan asks that service first, and falls back to the next one when it has no match. A service without its key is marked as needing one and is skipped.
- **TMDB artwork.** The scan can now fetch posters and backdrops for shows and films from TMDB, using the key you enter under TMDB key. Attribution: this product uses the TMDB API but is not endorsed or certified by TMDB.
- The episode guide source row is unchanged. JavaScript only.

## Alpha 0.54.32 — 2026-11-27
- **On Demand's index builds run in slices and wait for Options.** Building a channel's index (tv70s, tv80s, citv and the rest) used to hold the screen for up to 13 seconds, and Options stalled while it ran. It now works in short slices and waits until Options is closed.
- **Closing Options with On Demand open remembers where On Demand was left**, so Back from a video restores the page. JavaScript only.

## Alpha 0.54.31 — 2026-11-27
- **Options stays responsive while the artwork scan works out what is missing.** The list of shows is now worked out in short slices, not one block, so opening Options during a scan no longer freezes for seconds.
- **Library sort takes smaller bites**, so Options does not stall while the library is being sorted into channels.
- **A changed YouTube list rebuilds On Demand after you leave On Demand and Options**, not while you are in them. JavaScript only.

## Alpha 0.54.30 — 2026-11-27
- **Going Back from a video no longer rebuilds On Demand.** Back used to redraw the whole page from scratch, which froze the screen for 11 to 14 seconds. It now puts back the page as it was, and the rebuild only happens if the page is no longer there. Starting an episode from On Demand (including Play Next) now always remembers where you were. JavaScript only.
- **Options no longer stalls while it is open.** Background jobs (episode names and the quiet artwork check) now wait until Options is closed. JavaScript only.

## Alpha 0.54.29 — 2026-11-27
- **On Demand stays smoother while artwork loads.** A poster or background that arrives while you are moving around used to redraw the rows straight away, in the middle of a key press. Redraws from new artwork are now batched and wait until you stop pressing keys. JavaScript only.

## Alpha 0.54.28 — 2026-11-25
- **Episode titles on a show's page are no longer cut off.** Every card started with the show name ("Stars In Their Eyes - 199…"), so the part that tells the episodes apart was hidden. The show name is now left off the card and a long title can use two lines. JavaScript and layout only.

## Alpha 0.54.27 — 2026-11-25
- **Christmas Cartoons & Kids has 93 shows instead of 36.** Every children's show whose files or guide say Christmas is now on the channel: Rupert Bear, Playdays, Richard Scarry, Walt Disney Cartoon, Oswald, The Flintstones, Care Bears, Pingu, Pinky and the Brain, Tiny Toons, Rugrats and many more, about 207 Christmas episodes in all (it was about 125). The same Magic channels update also re-checked the other Magic channels against the current library: Frasier joins TGIF, and Hit List UK, Room 101, Willy Fog, Roswell Conspiracies and two Christmas Pop search words are gone because the library no longer has them. Data only (channel list), no code change.

## Alpha 0.54.26 — 2026-11-25
- **The snow stays on while the small video plays.** It used to switch itself off whenever a video played in the small window. JavaScript only.

## Alpha 0.54.25 — 2026-11-25
- **Logging for the freeze when you press Back from a video.** Going back to On Demand froze the screen for 9 to 16 seconds after a stream (9.5 s, 12 s and 16 s in today's and yesterday's logs). The log now has "BACK from play:" lines saying which step the time goes in (paused picture, page on, snow, first picture, or the long way round when On Demand was not marked). No change in behaviour. JavaScript only.

## Alpha 0.54.24 — 2026-11-25
- **The channels are in a real-TV order.** Numbers 1 to 9 are the main channels (Classic BBC, ITV, ITV Morning, Saturday Night TV, Game Shows, Entertainment, Drama, Soaps, Classic Sitcoms), then quiz and light entertainment, comedy, drama, decades, kids, movies, music and games, food and Christmas, with Adverts last. The Magic EPG channels are mixed in beside their closest relatives instead of sitting in a block at 41 to 75, and the numbers have no gaps whether Magic EPG is on or off. Saved favourites and picks are by channel, not number, so they are not affected. `tools/magic_channels.py` carries the same numbers, so regenerating the Magic channels does not undo it.

## Alpha 0.54.23 — 2026-11-24
- **The snow comes back after you watch something.** Backing out of a video put On Demand back without starting the snow again, so it stayed off until Seasonal effects was switched off and on in Options. JavaScript only.

## Alpha 0.54.22 — 2026-11-24
- **The way back to the small video is now on screen.** While a video plays small, the big button at the top reads "Back to the video (full screen)" and OK on it takes the video full screen. The hint line says the same. JavaScript only.

## Alpha 0.54.21 — 2026-11-24
- **More pictures on the loading screen.** Early on only a couple of backdrops had finished loading, and the screen flicked between those. Until ten backdrops are in, the posters now join the pool, so there is more to tune through. The debug log gets a "SPLASH:" line at 3 s and 8 s after launch saying how many pictures had loaded, so if it is still only two we can see whether the pictures or the loading is the problem. JavaScript only.

## Alpha 0.54.20 — 2026-11-24
- **Back now walks up instead of flipping between the small video and full screen.** Video, Back: the episodes with the video still playing small. Back: On Demand home. Back at the top: the quit prompt. To take the small video full screen, go up to it (the picture at the top) and press OK. JavaScript only (no new Java needed beyond 0.54.19).

## Alpha 0.54.19 — 2026-11-24
- **The YouTube log line is shorter and says what NewPipe did first.** In 0.54.18 the line was cut off before NewPipe's result. Now: NewPipe's answer, then the servers that worked, then how many others failed. Logging only; needs a new build (Java).

## Alpha 0.54.18 — 2026-11-24
- **The debug log now says how each YouTube route did.** The "YOUTUBE stream" line lists NewPipe and every server that had answered (picture quality and milliseconds, or why it failed), and says when NewPipe had not answered yet. It also logs a "CONTINUE:" line when a show is saved in Continue watching but cannot be shown (which channel, and what it was missing). Logging only; needs a new build (Java).

## Alpha 0.54.17 — 2026-11-24
- **NewPipe now sends YouTube's consent cookie.** The first test of 0.54.15 reached YouTube but failed with "Could not get ytInitialData", which is what the consent page looks like to the extractor in the UK. Needs a new build (Java). Also includes the 0.54.16 change below.

## Alpha 0.54.16 — 2026-11-24
- **An episode with no source now stays on its show page.** Pressing an episode that no addon, archive.org or YouTube copy could play showed "No source found" and then dropped you back to the top of On Demand. It now returns to the same show with the same episode highlighted. (S06E04 of Telly Addicts has no copy anywhere yet; that is a library gap for the scraper.)

## Alpha 0.54.15 — 2026-11-24
- **YouTube is now asked directly, from the device, with the NewPipe extractor.** It is tried first; the public Piped and Invidious servers stay as the fall-back. This is a Java and build change: the first build needs to download the library (JitPack) and turns on core library desugaring. If the build fails on the new dependency, or YouTube stops working after a YouTube change, raise the version in app/build.gradle.kts to the newest NewPipeExtractor release. The debug log says "NewPipe" in the YouTube line when it was used.

## Alpha 0.54.14 — 2026-11-24
- **The YouTube error in the debug log now says what the live server lists gave** (how many servers, or why they could not be fetched). In 0.54.13 the failed play listed only the built-in servers, so the live lists added nothing and I could not tell why. No change to how YouTube plays. Needs a new build (Java).

## Alpha 0.54.13 — 2026-11-24
- **YouTube asks the current list of servers.** Playing a YouTube video failed because every server in the app's fixed list was down or refusing. The app now fetches the Piped and Invidious projects' live lists (at most every six hours) and tries the healthiest ones first, keeping the built-in list as a fall-back. If those lists cannot be fetched, nothing changes. Needs a new build of the app (Java change).

## Alpha 0.54.12 — 2026-11-24
- **On Demand no longer freezes when the YouTube list changes.** A channel's On Demand list was rebuilt whenever the scraper added or removed a single YouTube video, which took up to two minutes and stalled the screen for up to 16 s. It is now rebuilt only when the channel gains or loses a YouTube show. A show's page still reads the newest videos when you open it. The change rebuilds the lists once more on the first start after updating.

## Alpha 0.54.11 — 2026-11-24
- **No key-hint line along the bottom of On Demand** ("Next show, OK Play, Hold OK More info…"). It is gone, so the foot of the screen is clear for the snow drifts too.

## Alpha 0.54.10 — 2026-11-24
- **Snow builds up at the foot of On Demand again, and Santa's plough has something to clear.** The dark strip behind the hint line (added in 0.54.6) was covering the drifts and the plough. While the snow is on, the strip is gone and the posters just fade out above the hint line.

## Alpha 0.54.9 — 2026-11-24
- **The snow on On Demand shows again.** In 0.54.7 and 0.54.8 its picture layer was put inside the TV guide, which is hidden while On Demand is on screen, so nothing appeared. It is back inside On Demand.
- **Options > Seasonal effects now reads On or Off** (it said Auto or Off). On shows the snow, drifts and Santa's plough on both the TV guide and On Demand, from 1 November to 6 January.

## Alpha 0.54.8 — 2026-11-24
- **One seasonal setting for the TV guide and On Demand.** When Options > Seasonal effects is on (Auto), the snow, drifts and Santa's plough show on both. The separate Experimental option "On Demand seasonal themes" is gone, so On Demand no longer needs Experimental switched on.

## Alpha 0.54.7 — 2026-11-24
- **The On Demand snow is back.** Options > Experimental > On Demand seasonal themes works again, as in 0.54.5. The other 0.54.6 changes stay: the hint line on its own band, the title picture sized like the title, and the bigger "Next ..." line on the On now cards.

## Alpha 0.54.7 — 2026-11-24
- **More YouTube titles are numbered.** Titles like "Season One - Episode Two" and "2x05" now give a season and episode, as well as "S2 Ep5".

## Alpha 0.54.6 — 2026-11-24
- **No snow on On Demand.** (Put back in 0.54.7.)
- **The hint line at the foot of On Demand sits on its own dark band.** The bottom row of posters fades out into it, so "Browse, Rows, OK Open, Hold OK More, Back Top" no longer runs over the picture of a poster.
- **A show's title picture is the size of its title.** On the home screen a small logo picture used to show as a tiny speck where the title should be. It is now scaled to the title's height, both on the big hero and when the hero shrinks as you move down to a row.
- **The "Next 18:17 ..." line on the On now cards is bigger** and clear of the progress bar.

## Alpha 0.54.6 — 2026-11-24
- **YouTube videos use the scraper's new match scores.** Videos the scraper marks as loops, radio plays or clips are hidden. An episode number is trusted only when the match is high or medium; otherwise the video is placed from its own title, or goes under More from YouTube. Two-hour specials and volumes always go under More from YouTube.

## Alpha 0.54.5 — 2026-11-24
- **A highlighted poster is no longer cut off at the bottom.** Each row now keeps room under its posters for the highlight outline and the slight enlargement.

## Alpha 0.54.4 — 2026-11-24
- **The On Demand loading screen tunes in properly.** The green bar now moves along with the time and fills when everything is ready (before, it jumped because On Demand opens after two channels). The screen stays up for at least five seconds, and a new picture tunes in about every 0.9 s (was 1.7 s), each after a burst of static.

## Alpha 0.54.3 — 2026-11-24
- **Poster rows fill the row exactly.** The seven posters are sized to the row's width (12.1 wide) so none is cut off at the edge, and the sliding step matches.

## Alpha 0.54.2 — 2026-11-24
- **New Experimental option: On Demand seasonal themes.** Options > Experimental > On Demand seasonal themes (Auto or Off) draws the guide's Christmas snow, drifts and Santa's plough over On Demand, from 1 November to 6 January. It is off while a video plays behind the home page.

## Alpha 0.54.1 — 2026-11-24
- **The TV loading screen is the splash when the app starts in On Demand.** It stays up while the channels load, then On Demand opens. The saved On Demand picture is no longer shown first.

## Alpha 0.54.0 — 2026-11-24
- **Seven posters per row, a little smaller, and the 5 second zoom is off.** Poster rows on the TV show 7 across (was 6). The highlighted poster no longer grows after a pause.

## Alpha 0.53.99 — 2026-11-24
- **Guide now sits next to Home on the top menu.** The bar reads Home, Guide, Shows, Films, Kids, Channels, Favourites, with Search and Options on the right. Left and Right follow that order. The phone layout is unchanged.

## Alpha 0.53.98 — 2026-11-24
- **Bigger posters: six to a row on the TV.** The On Demand home rows now show six large posters (they were ten small ones), with a little more space between them. The title area and the first row have moved up a touch to make room. Live now cards, the grid, Favourites and the phone layout are unchanged.

## Alpha 0.53.97 — 2026-11-24
- **Rows with fewer than ten posters (Films 7, Sci-fi 8) fixed.** A film or show that sits in two of the rows on screen at once (a film in both Films and Sci-fi, say) had one poster tile shared between them, so the second row took it from the first and left a gap at the end. Every row now has its own tile for each poster.

## Alpha 0.53.96 — 2026-11-24
- **A poster left highlighted for 5 seconds grows by 30%.** In the On Demand rows, the highlighted poster zooms in after five seconds without a button press and goes back as soon as you press anything. The Live now cards grow a little less because they are already wide.

## Alpha 0.53.95 — 2026-11-24
- **The last poster in a row is no longer cut off.** Ten posters (and five Live now cards) were slightly wider than the space the row has, so the one at the right edge was cropped, on the Kids and Films rows and the rest. The posters are a little narrower so every row fits.

## Alpha 0.53.94 — 2026-11-24
- **The log now says what is saved of your show picks.** Each start writes a SAVED PICKS line (how many "Choose the right show" and artwork choices are in storage, and which). It is there to find out why a pick, such as Mighty Morphin Power Rangers renamed to Power Rangers, would not survive a restart.

## Alpha 0.53.93 — 2026-11-24
- **A debrid "Something went wrong" clip now moves on to the next link.** When a link has gone bad, the service plays a short video saying so instead of giving an error, so the app thought it had worked. An addon source under 45 seconds long is now treated as failed and the next link in the addon's list is tried, then the library.

## Alpha 0.53.92 — 2026-11-24
- **Menus wrap round.** Up from the first line goes to the last and Down from the last goes to the first in the hold-OK menus, the picture's pop-up lists (audio, subtitles and so on) and the channel list on the OSD. In that channel list, Left or Right now takes you back to the bar.

## Alpha 0.53.91 — 2026-11-24
- **Back while playing no longer restarts the app.** The app had restarted after Back with the picture in the hero. The player's window was being told its size again on every redraw of the page, many times a second; it is now moved only when the size actually changes.

## Alpha 0.53.90 — 2026-11-24
- **Continue watching appears all at once.** It used to add a poster or two each time another channel's list finished loading (6, then 8, then 12). It now waits until every channel it needs is ready and is drawn once, complete.

## Alpha 0.53.89 — 2026-11-24
- **The video now plays in the hero.** After Back, the picture fills the hero's backdrop (right side, behind the title and the rows, fading into the page) instead of a small box over the rows. Back again takes it full screen.

## Alpha 0.53.88 — 2026-11-24
- **YouTube copies are part of the show now, not a separate list.** The season and episode are read from the video's title when the scraper left them out ("S2 Ep1", "Series 3 Episode 4"), so those videos land in their season and sit behind the archive.org copy of the same episode. A YouTube upload with no numbers but a year goes into that year instead of "More from YouTube". Because of this, On Demand's saved lists are built again once.
- **Playing an episode now tries YouTube last.** The order for an episode with no file of its own is the addon, then archive.org, then the YouTube copy of that same season and episode.

## Alpha 0.53.87 — 2026-11-24
- **The video keeps playing when you press Back.** Back from a playing video now shrinks it into a small window at the top right of On Demand, with the sound still on, so you can carry on browsing. Press Back again and it goes full screen. Stop still stops it.

## Alpha 0.53.86 — 2026-11-24
- **Back while playing no longer rebuilds On Demand.** The log showed the page taking 6 to 25 seconds to draw after Back. On Demand is now only hidden while something plays, so Back just shows it again exactly as you left it (same row, same show) and refreshes Continue watching a few seconds later when you are idle.
- **The old blue bar stays away in On Demand.** It no longer pops up when an On Demand video loads; the On Demand bar is the only one.

## Alpha 0.53.85 — 2026-11-24
- **Back while playing: the freeze should be gone.** The log showed no background job in front of it, so the time was spent reading On Demand's saved lists while the player was still decoding. Back now puts up On Demand as it was last drawn at once, pauses the picture, and works out the page a quarter of a second later.

## Alpha 0.53.84 — 2026-11-24
- **Back while playing returns to where you were, and no longer freezes.** The log showed an 11 to 14 second freeze at the moment of Back, with the background episode-name check running behind the picture. Background jobs (episode names, artwork look-up, index building) now wait while a show is playing, and Back pauses the picture before drawing On Demand.
- **Back or Stop returns to the place you started from:** the same tab, row and card, or the show page with the same season and episode if you started from there.

## Alpha 0.53.83 — 2026-11-24
- **Back while playing no longer hangs.** With On Demand as home, Back from a show or channel now lands on the On Demand home page at once. It used to look up the playing show and open its page first, which showed a loading screen for several seconds. (The On Demand button on the remote still opens the playing show's page.)

## Alpha 0.53.82 — 2026-11-24
- **On Demand rows no longer shuffle as channels land.** A genre row used to be built from whichever of its channels had loaded and rebuilt each time another arrived, so posters slid and swapped while it loaded. A row now shows blocks until every channel in it is in, and is then drawn once in its final order.
- **More on the home page.** Every channel that no genre row covers gets a row of its own, after the genre rows, so all channels have shows on the home page.

## Alpha 0.53.81 — 2026-11-24
- **Stopping a show with On Demand as home goes to On Demand,** not the TV guide. Back while watching also goes to On Demand, so Back from the guide is never the first of two quick presses that asks to quit.
- **The big hero on the On Demand home no longer runs into the first row** (On now). It now sits just above the row and grows upward.

## Alpha 0.53.80 — 2026-11-24
- **No loading screen at launch when On Demand is home.** The channels still load in the background, but the screen with the animated TV and static is not shown, and its pictures are not fetched. If you open the TV guide before every channel is in, that loading screen appears over the guide until they are.

## Alpha 0.53.79 — 2026-11-24
- **Back from the TV guide returns to On Demand home** when On Demand is the start-up setting, instead of dropping to the picture or asking to quit.
- **The guide's episode look-ups wait until the guide is opened** when On Demand is home. They used to start 30 seconds after launch whatever was on screen.

## Alpha 0.53.78 — 2026-11-24
- **The artwork look-up no longer freezes On Demand.** Working out which shows still need artwork took a 3.6 second freeze on the Shield. It now waits until On Demand is closed and no button has been pressed for 6 seconds, and does the work a few dozen names at a time.

## Alpha 0.53.77 — 2026-11-24
- **On Demand moves lighter.** Moving along a row now swaps only the card that left and the card that came in instead of rebuilding the row, and moving Up or Down keeps the row that stays on screen and builds only the new one. The press costs a few cards, not sixteen.
- **Episode names wait for a quiet moment.** The background name check starts a show only after 2.5 seconds with no button pressed, and saves its result only after 1.5 seconds of quiet, so it no longer lands between two presses.
- The ad-break channel is left out of On Demand, so its (empty) list is no longer built.

## Alpha 0.53.76 — 2026-11-23
- **The film page has a row of other films.** A film in a series (when the scraper supplies `col`) shows the series, oldest first, with "This film" marked; any other film shows "More like this", scored on shared cast, genres and year. OK opens that film's page, and Back returns to the previous film with the same card focused (up to 5 deep); hold OK opens the film menu. The poster is bigger, with a certificate chip, runtime as `1h 39m` and a "Starring" line. With no row the cast is listed under the poster, and with no cast the poster and text are centred.

## Alpha 0.53.75 — 2026-11-23
- **On Demand has a top bar instead of the left rail on the TV.** Home, Shows, Films, Kids, Channels and Favourites on the left; Search, Guide and Options on the right. Up from the hero, the first row, the channel list or the favourites cards reaches it; Down goes back into the page. Left and Right stop at the ends. OK on a tab opens it; the current tab sits on the colour bars. Left at the first card no longer opens anything.
- The hero has two sizes: large with the bar or hero in focus, smaller (one-line title, no buttons) when you are in the rows. The phone keeps its rail.

## Alpha 0.53.74 — 2026-11-23
- **The saved On Demand screen keeps the new look's channel bug.** The screen shown at start-up kept only the hero's text, so the white network bug (and the certificate badge) were missing until the real screen took over. It now keeps them.

## Alpha 0.53.73 — 2026-11-23
- **On Demand has a new look ("Continuity").** Colour and type only; nothing moves and no key does anything different. Titles are in a condensed, heavy face (Archivo, now bundled in `fonts/`, so it works offline). The network shows as a white channel bug in front of the years on the home hero and the show page. The hero pager is five test-card colour bars, and the tab you are on (All, TV, Films, Kids, the seasons, the Browse sort chips) sits on the seven colour bars; the one with focus is amber. Play is amber, the other buttons are outlined glass. On now cards show their progress in live red. Browse keeps the amber ring on the channel you are on, with its count beside it. The hold-OK menu, the guide, Options and the OSD are unchanged. Design: the "On Demand redesign (Continuity)" canvas in the UI design project.
- **The home hero's text is two lines, not three,** so the bars never touch the "On now" heading.

## Alpha 0.53.72 — 2026-11-23
- **Order of play is now fixed: addon, then archive, then YouTube.** With Magic EPG on, the addon is asked first, then the archive copy, then YouTube. With it off, the archive copy then YouTube. An archive copy that was the wrong length or an .mkv could previously score below a long, well-titled YouTube copy; now any archive copy is always tried before YouTube, which stays as the fall-back if the archive file will not play.

## Alpha 0.53.71 — 2026-11-23
- **The big YouTube scrape shows up in On Demand.** On Demand's saved lists did not know the YouTube list had changed, so the new shows (1366 shows, 29,246 videos, 5.4 MB, up from 19 shows) would only have appeared when a list happened to be built again. Each channel's saved list now carries a stamp of its YouTube shows, the YouTube list is loaded quietly 20 s after start-up, and a channel whose YouTube shows changed is built again in the background. The log says `YOUTUBE: the list changed`. Expect a few slow minutes of background building the first time.

## Alpha 0.53.70 — 2026-11-23
- **Background work stays out of the way of the remote.** The artwork scan and the episode-name checks now wait 5 to 6 s after any button press before their next step, and run slower while something is playing. They were causing freezes of 1 to 4 s seen on the playing screen and when pressing Back out of On Demand.

## Alpha 0.53.69 — 2026-11-23
- **YouTube prefers the sharper stream when there is one.** The servers were all asked at once and the first answer won, which could be a soft 288p file (Telly Addicts S06E04). An answer of 720p or better is still used at once. A softer one now waits up to 3 s for the other servers, and a sharper answer from any of them is used; if none comes, the soft one plays as before, so nothing that plays today stops playing. The server picked this way is the one asked first next time.

## Alpha 0.53.68 — 2026-11-23
- **More on the On Demand home screen.** Four new rows: **A bit of everything** (60 shows and films picked from across the library, shuffled once a day), **Throwback telly** (70s, 80s and 90s TV, cartoons and sitcoms mixed), **Sci-fi and fantasy** and **Thrillers and horror** (each mixing TV and films). Drama stays first so the first genre row still appears quickly. The TV, Films and Kids chips show the rows that fit them.

## Alpha 0.53.67 — 2026-11-23
- **Hold OK works on On now.** Holding OK on a programme in the On now row did nothing. It now opens a menu: Watch live, Add (or Remove) channel from favourites, and Options. Favourite channels come first in On now.

## Alpha 0.53.66 — 2026-11-23
- **A film in On Demand opens its info page, like a show.** OK on a film used to start it playing at once, which also meant holding OK never got to open the menu. It now opens the film's page (poster, year, summary, rating, Play film and Favourite), with no seasons or episode list. Hold OK on a film, on the page or on a card, for the same menu as a show: Play, Add to favourites, Info, and More (search, fix artwork, options, hide).

## Alpha 0.53.65 — 2026-11-23
- **With Start up in set to On Demand, On Demand is home.** Back while watching something you started from On Demand now returns to On Demand (on that show's page), not the TV guide. Something you started from the guide still goes back to the guide. Back at the top of On Demand no longer drops into the TV guide: it says "Press Back twice quickly to quit", and a second quick Back asks to quit, like the guide does when EPG is home. The guide is still one press away on the Guide button or in On Demand's menu. With Start up in set to EPG nothing changes.

## Alpha 0.53.64 — 2026-11-23
- **Starting in On Demand shows the last On Demand screen at once.** The home screen (rows, hero and background) is saved as you use On Demand, about every 20 s while it is open. With Start up in set to On Demand, the app shows that saved screen straight after it starts, in place of the loading screen, while the channels load behind it. Buttons do nothing until the real On Demand takes over (about 8 s); then the rows redraw with the live On now. The first start after an update has no saved screen and shows the loading screen as before. The log says `START: showing the saved On Demand screen`.

## Alpha 0.53.63 — 2026-11-23
- **Starting in On Demand opens after two channels, not eight.** In 0.53.62 the loading screen was gone after 7.6 s (it was about 16 s), but eight channels were still waited for. On Demand now opens as soon as two are ready, and the rest of the channels join the rows as they finish.

## Alpha 0.53.62 — 2026-11-23
- **Starting in On Demand no longer waits for the TV guide's channels.** With Start up in set to On Demand, the loading screen held until the channel that was on last and the top ten guide rows were ready (about 15 s). It now opens On Demand as soon as eight channels are ready, and the rest join the rows as they finish: On now, the genre rows and Continue watching redraw a moment after each lands (never while a button is pressed). Starting in the EPG is unchanged.

## Alpha 0.53.61 — 2026-11-23
- **On Demand fills the rows below while you look at the top.** The genre rows were only loaded as you scrolled onto them. With On Demand open the app now loads them in the background, one row at a time, and only when no button has been pressed for a moment, so scrolling down finds each row ready.
- **Episode-name checks slow right down while On Demand is open.** They were running between button presses and caused the 400 ms freezes seen at the start; they now take a long breath between shows while On Demand is on screen.

## Alpha 0.53.60 — 2026-11-23
- **The log times the parts of an On Demand draw that take over 150 ms.** The long freezes in On Demand were all tagged "draw On Demand". Any draw over 150 ms now logs `DRAW slow … ms: rows …, background …, text and logo …, lookups …`, so the slow part can be found and fixed. Nothing else changes.

## Alpha 0.53.59 — 2026-11-23
- **The log now names what caused each long freeze.** On Demand still froze for up to 4 s at times. Every stall over 250 ms is now logged as `STALL … ms on <screen>, jobs just before: …` with the jobs that had just started (reading a saved list, grouping a channel, drawing On Demand, episode-name checks, artwork look-ups, opening a show), so the next fix can aim at the real cause. Nothing else changes.

## Alpha 0.53.58 — 2026-11-23
- **On Demand's Continue watching fills first.** Continue watching waited for its channel's list to be built behind the genre rows, so it appeared late. On Demand now loads the channels your Continue watching shows are on first, redraws as each is ready, and logs `ONDEMAND: Continue watching ready … ms after opening` so the time can be checked.

## Alpha 0.53.57 — 2026-11-23
- **YouTube copies show on every channel that lists the show.** An episode's YouTube copy was only attached to the one channel named in the YouTube list (Telly Addicts only on Game Shows), so Telly Addicts opened from Classic BBC had no copy to play. Any channel listing the show now gets its YouTube copies too. On Demand's saved lists are rebuilt once to pick this up, so the first On Demand after the update is slower.
- **Picking an episode in On Demand that has no source no longer plays a different show.** It used to move on to the next programme on the channel (Telly Addicts S06E04 played Dear John). It now says "No source found" and returns to On Demand.

## Alpha 0.53.56 — 2026-11-23
- **Settings are saved even when the page's storage is full.** The page's storage on this TV is full, so saving a setting failed before its file copy was written and the setting went back at the next start (Start up in was the one noticed). Settings are now written to the file first, and a full page storage no longer stops them.

## Alpha 0.53.55 — 2026-11-23
- **Settings changed just before closing the app are kept.** Settings were written to the app's file at once but to the page's storage a few seconds later, and the app read the page's copy first. A setting changed and then closed quickly (such as Experimental's Start up in) came back to its old value on the next start. The app now reads the file's copy first, which is always the newer one.

## Alpha 0.53.54 — 2026-11-23
- **Start-up log shows which screen it opened.** With Start up in set to On Demand, the app still opened in the TV guide on one start. The debug log now says at start whether the setting was On Demand or EPG, whether Experimental is on, and how many On Demand channels were ready, and logs each time the setting is changed with what was saved, so the cause shows up in the log.

## Alpha 0.53.53 — 2026-11-23
- **Experimental: start up in On Demand.** Options > Experimental has a new row, **Start up in**: EPG (the TV guide, as before) or On Demand. With On Demand chosen the app opens on On Demand's home screen instead of the guide. Back from On Demand goes to the guide as usual. It needs Experimental on, and takes effect from the next start.

## Alpha 0.53.52 — 2026-11-23
- **YouTube streams try up to five servers before giving up.** A YouTube video was given to one public server, and when that server's stream never started the player gave up after about 25 seconds, so the library's YouTube items kept failing. Each server whose stream has not started within 12 seconds (or refuses it outright) is now skipped and the next one is tried, up to five servers in all; the number of tries is set by one constant in the player, so it can be raised if five is not enough. Each try is written to the debug log as `YOUTUBE stream:` or as a note naming the server that did not start, so it shows which servers are failing. The on-screen give-up timers for YouTube items are longer so all five tries can finish.

## Alpha 0.53.51 — 2026-11-23
- **On Demand's side menu lets go of the focus.** Choosing Browse or Favourites from the icon strip left the strip highlighted as if it still had the focus while the new page was on screen. It now hands the focus to the page when an item is chosen (Back from Favourites still returns to the strip).

## Alpha 0.53.50 — 2026-11-23
- **On Demand opened from a movie (or show) in the guide now goes to it.** From the guide, the On Demand button (and Menu) opened On Demand at the top, wherever the cursor was. It now goes straight to the programme under the cursor, the same as when On Demand is opened from what is playing: a film lands on its poster and details, a series on its show page. Adverts do not count, and the hold-OK menu's own Episodes and artwork entries are unchanged.
- **On Demand is less laggy while it loads.** The live view showed On Demand's buttons taking up to 2.8 seconds to answer: after a new library, every channel's list has to be rebuilt, and On Demand did that for all of them one after another (up to 2.9 seconds each) while you were pressing buttons. Channels that need building are now only built while no button has been pressed for two and a half seconds, with a pause after each. The channels you move to are still built when you get there.

## Alpha 0.53.49 — 2026-11-22
- **The Disney cartoons share one poster and backdrop.** Donald Duck, Goofy, Pluto, Mickey Mouse, Minnie Mouse, Daisy Duck, Humphrey the Bear, Scrooge McDuck, Silly Symphonies, Disney Classic, Disney Short and Walt Disney Cartoon had no series of their own on TheTVDB ("no match for Donald Duck" and so on in the log), so they had no picture. They are all part of TheTVDB's "Disney Animated Shorts" series, so for pictures only they now borrow its poster and backdrop. Their names stay as they are, and episode names, numbers and summaries are not taken from it (its numbering is not theirs). The next picture scan asks for these again.

## Alpha 0.53.48 — 2026-11-22
- **The snow no longer stutters for the first minute or two after a start.** The guide's log showed stalls of up to three seconds while the app checked episode names in the background (1,986 shows, about 15 seconds of reading). The check paused only 4 ms between shows, so it kept the TV busy about two thirds of the time. It now pauses four times as long as the last show took to read (at least 40 ms), so the picture and the snow keep drawing; the whole check takes a little longer but is done in the background.
- **The snow speed check is not fooled by start-up work.** It measured during those stalls (25 fps, a 3-second frame) and locked the snow to its lightest tier, and remembered that. A measurement with a stall of a second or more, or while episode names are still being checked, is now thrown away and repeated 30 seconds later, with a log line saying so. Because an earlier spoilt measurement may have been saved, the saved tier is reset once so every TV starts at full snow again.

## Alpha 0.53.47 — 2026-11-22
- **The snow speed check now waits for the guide.** The check that measures the snow's frame rate (and lightens it if it is under 60 or 30 fps) ran once, 15 seconds after the snow started, and gave up silently if the guide was not on screen at that moment. The live log from 0.53.46 shows exactly that: no "SNOW: tier" line at all, because the guide was opened after the 15 seconds had passed. It now tries again every five seconds (for up to ten minutes) until the guide is up, and starts again if the guide is closed part-way through the eight seconds.
- Nothing else changes in this build.

## Alpha 0.53.46 — 2026-11-22
- **One short file no longer fills every gap on a channel.** 0.53.45 fixed US Drama's slot lists, but The X-Files still took 90 of the week's 228 programmes. The cause: the timetable pads gaps (the overnight run and any slot that ends early) with the channel's short programmes, and US Drama had exactly one, a five-minute X-Files file, so that one file was the padding everywhere. Padding now needs at least eight short programmes from at least three shows; otherwise each show's shortest programme is used, so the gaps are shared across the channel.
- Saved schedules are rebuilt once.

## Alpha 0.53.45 — 2026-11-22
- **US Drama (and every Real time EPG channel) uses its whole library, not the same few shows.** The half-hour slots on a channel cover about 100 hours a week, but only a handful of programmes are short enough to be "half", so on US Drama those ten or so files (mostly The X-Files and Buffy) looped all week: X-Files filled 47% of the airtime. Each kind of slot now checks it has enough programmes to cover its time, and if it does not, adds the nearest-length programmes of the other shows in turn (the hour-long Murder She Wrote, Waltons, Hill Street, MacGyver, Kojak and the rest). No show can hold more than about one and a half times an even share of a slot's list. On a test channel with 22 shows plus a 200-episode X-Files and a Buffy, Buffy drops from 43 programmes a week to 12.
- Saved schedules are rebuilt once to pick this up.

## Alpha 0.53.44 — 2026-11-22
- **The snow looks after its own speed.** Once the guide has been up for 15 seconds the app counts frames for eight seconds. If it is under 87% of what the screen can show (60, or 30 on a screen that only does 30), it moves to a lighter tier and measures again, up to tier 3, and remembers the tier for next time. Tier 1 removes the mask round the words (a mask makes the TV draw all the snow into a spare full-screen picture every frame; the words get a dark halo instead so a flake behind a letter does not hurt reading). Tier 2 uses two depths of flakes, not four. Tier 3 has fewer flakes and no side-to-side sway. The log shows each measurement and each step ("SNOW: tier 0: 41 fps ...").
- **Smaller snow layers for every tier.** The drifts, their build-up layers and Santa's lane were each a full-screen layer that is empty except for the bottom strip. They are now only as tall as the strip, which is five or six full-screen layers fewer for the TV to blend every frame.
- **EPG debug shows what the timetable is given.** Each channel now lists how many programmes were fed in, how many were filled in from the episode lists, how many fall in each length (bite, half, hour, long, film) and the biggest shows. That is what is needed to see why one show takes over a channel such as US Drama.

## Alpha 0.53.43 — 2026-11-22
- **The balance fix no longer adds one show's whole run.** In 0.53.42 the programmes added to a one-show slot came from whichever show was first in the list (The Colbys ran five in a row on Dallas, Dynasty & Co). They are now taken from the other shows in turn.
- **EPG debug reports airtime, not just programme counts.** "Fills 49% of the schedule" counted programmes, and Santa Barbara's many short files made it look bigger than it is. The "fills" warning and the most-common list now go by hours (for example "Santa Barbara: 118 (49 h)").

## Alpha 0.53.42 — 2026-11-22
- **One show no longer takes over a channel's timetable.** With Real time EPG on, slots are filled by programme length, so a show whose episodes are all one length can own a whole kind of slot: Santa Barbara's files run about 40 minutes, so every half-hour slot on Dallas, Dynasty & Co was Santa Barbara (71% of the week). When one show is more than a third of the programmes that fit a kind of slot, the nearest-length programmes of the channel's other shows are added until it is about a quarter. On a test channel built like that one, Santa Barbara drops from 63% to 30% of the week. Channels with an even mix are unchanged.

## Alpha 0.53.41 — 2026-11-22
- **The Neighbours numbering now applies to saved lists too.** 0.53.40 only worked when a channel's list was built fresh, but at a normal start the list is read back from storage with the old names ("Neighbours 1215"), so nothing changed on the guide. The lookup now also runs on a list read from storage, before the schedule is laid out.

## Alpha 0.53.40 — 2026-11-22
- **Neighbours files named by episode number now get their season and episode.** About 1,500 Neighbours files ("Neighbours Episode 2965", "Neighbours 1000") had no season or episode in the name, so they were filed as Specials and Magic EPG could fill the same episode in again. A small table made from the episode guide (`absnum.js`, written by `tools/make_absnum.py`) turns the number into the season and episode, with nothing to download and no new scrape. 1,799 of the 1,871 Neighbours files are covered; the rest are named by date, which the scraper already handles.

## Alpha 0.53.39 — 2026-11-22
- **No programme is in a guide channel twice.** The same episode or film could arrive from two places (a file and a filled-in gap, or two sources) and then came round twice in the loop. A guide channel now keeps one copy of each, and a file we have always beats a filled-in one. On Demand is not touched and still lists every episode.
- **EPG debug is accurate.** A programme only counts as a repeat when it is on more than twice in the day, judged by the programme itself (not its link, which empty filled-in episodes all shared), and different films no longer count as "in a row". Each channel also shows its pool in hours and whether it is long enough for each programme to come round at most twice a day.
- Only Magic EPG adds programmes that have no file of ours (the missing episodes and films); every other setting plays library files only. Checked in the code, no change needed.

## Alpha 0.53.38 — 2026-11-22
- **The loading TV, its green channel number, the tuner needle and the room backdrop now change together.** Before, the needle swept on its own timer, the green "P" number was a random one, and the picture and backdrop each changed on their own. Now the TV surfs the dial: every couple of seconds the needle moves to the next channel's place on the scale, the green number shows that channel, and after a burst of static the picture and the backdrop change to the same new picture. With no picture loaded yet it shows static with the number, not a blank or bars.
- **No more colour bars stuck on the loading TV.** A flash of colour bars fired each time a channel finished loading, and with many channels finishing close together it looked like the TV was stuck on bars. The flash is gone.
- **Santa is smaller.** The plough is three quarters of the size it was in 0.53.37, so it sits mostly in the strip under the guide.

## Alpha 0.53.37 — 2026-11-22
- **Lighter snow for the TV.** The Shield was measured dropping frames with the snow on (23 to 34 fps, with about 24 animations and eight full-screen layers). The flakes now use one sheet per depth instead of two, and the sway and the drift build-up are shared, so there are about 13 animations and half the layers to blend each frame.
- **Santa is bigger.** The plough was drawn tiny (34 by 26 pixels) because the strip under the guide is short. It is now drawn at full size and drives over the bottom edge of the guide, above the last row, then is taken away when the snow stops.
- **More snow, and the build-up shows.** About 50% more flakes, and each cycle starts with lower drifts, so the growth is easier to see.

## Alpha 0.53.36 — 2026-11-22
- **The snow now falls over the episode picture in the guide.** It used to be cut away from the whole top-right block, so it vanished wherever the picture was. It is now cut away only round the words themselves (each line as wide as its own text), so flakes drift over the picture and stay clear of the title, channel and time. The grid is still kept clear, with the drifts in the strip below it.
- **Santa's plough clears the snow smoothly.** The cut that removes the drifts behind the plough was an animated clip-path, which the TV redraws every frame and which fell out of step with the plough, so the clearing jumped. It is now moved the same way the plough is, so the blade and the cut stay together.
- The debug log adds a line for the plough's crossing: frames per second and the slowest frame while it drives.

## Alpha 0.53.35 — 2026-11-22
- The debug log adds a line at the end of a start: how many saved things of each kind were read, how big they were, and how long reading and parsing them took, to show which saved data holds up a cold start.

## Alpha 0.53.34 — 2026-11-22
- **The guide opens sooner: episode names are checked after it is up, not while the channels load.** On the Shield that check read about 2,000 shows' saved episode lists (over 10 s of a 26 s start) before the guide could open. It now waits until the guide is showing, then goes through the channels one at a time in the background, pausing whenever a button is pressed. Names appear a little later on a start; nothing else changes.

## Alpha 0.53.33 — 2026-11-22
- **The loading TV no longer loses its picture partway through.** It showed each picture once from a small set loaded at the start, and by about channel 17 they had all been shown, so the screen and its backdrop went blank. It now loads more pictures up front, keeps topping up, and reuses one rather than show nothing.

## Alpha 0.53.32 — 2026-11-22
- **Episode names are no longer looked up again at every start.** After each channel loaded, the app re-checked every show's saved episode list (a storage read and a parse for about 635 shows) to swap in real episode names, even when they were already right, because the "checked" mark was not saved with the channel. It is saved now, so the second and later starts skip the work. The first start after this update does it once.
- The debug log adds how many shows were checked and how long it took.

## Alpha 0.53.31 — 2026-11-22
- The debug log adds a "busy frames" line at the end of a start: how long the page was too busy to draw, how much of that was scripts and how much was drawing, and which parts of the code took longest. It is there to find where a cold start spends its time.

## Alpha 0.53.30 — 2026-11-22
- **On Demand > On now: film channels now show the film.** Christmas Movies, Kids Films, The Video Shop and the other movie channels used to show a plain coloured card named after the channel. They now show the film that is on, with its own picture and title.
- **Updating the app no longer throws away every saved schedule.** The saved schedules were keyed on the app version, so the first start after each update laid all 65 channels out again (35 s on the Shield). They now stay valid until how a schedule is laid out actually changes.
- The debug log adds a wall-clock line for a start (when the channel lists and the Magic EPG data came in), to find where the rest of a cold start goes.

## Alpha 0.53.29 — 2026-11-22
- With Debug connection on, three more pages can be opened from a browser on your Wi-Fi, each built fresh when asked: `/epg` (the EPG debug for every channel), `/gaps` (the missing-episodes report; add `?fresh=1` to check again) and `/log` (the whole debug log). No code, no need to open them on the TV first.

## Alpha 0.53.28 — 2026-11-22
- **Options > Debug > Debug connection** (was Live view) is the one On/Off switch for reading the app from a browser on your Wi-Fi. It stays on across launches, and the address no longer carries a code, so the same plain address works every time. The code can be brought back later.
- The debug text it serves now holds the last 400 log lines instead of 80, so a whole start-up can be read without sending it.

## Alpha 0.53.27 — 2026-11-22
- **The guide opens much sooner on a cold start.** It used to wait until all 66 channels had loaded, so a start took as long as the slowest channel. It now opens as soon as the channel you were last watching and the first ten channels in the guide are ready; the others finish behind it and appear as they land.
- The hidden loading list is no longer redrawn once the guide is up, which saves work while the last channels finish.

## Alpha 0.53.26 — 2026-11-22
- **Pressing Home no longer closes the app.** On a TV, Home used to close Telly Addicts on purpose, so every return was a cold start that laid out all 66 channels again. It now pauses and stays alive; coming back is instant. A live channel is tuned to what is on now if you were away more than 20 seconds, and anything else carries on where it stopped. (If the system needs the memory it can still close it, and then it starts as before.)
- The debug log notes when the app goes to the background and returns, and where a start spends its time (preparing lists, schedules, real-world order, names), so the slow part of a cold start can be found.

## Alpha 0.53.25 — 2026-11-21
- **Options: OK confirms a choice.** On a row with choices, Left and Right pick one (applied straight away, as before) and OK now confirms it: the choices fold away and the row shows its value again, so there is no need to press Back to come out of it. OK again opens the choices; moving to another row also folds them. Rows that open a screen or run something are unchanged.

## Alpha 0.53.24 — 2026-11-21
- **Options no longer jumps about**: the highlighted row opens up to show its choices, so the rows around it changed height with every press and the list scrolled in uneven jumps. The highlighted row is now held at one place a little way down the panel and the list slides past it a row at a time, stopping naturally at the top and bottom. The opened row is still kept whole inside the panel.

## Alpha 0.53.23 — 2026-11-21
- The snow cycle (drifts build, then Santa's plough clears them) is 45 seconds for now, so it can be watched. It goes back to 15 minutes later.

## Alpha 0.53.22 — 2026-11-21
- **Snow build-up and Santa's plough are part of the ordinary Christmas snow.** The Test choice is gone: Seasonal effects is just Auto or Off, and Auto does everything (snow, drifts building over 15 minutes, the plough crossing at the end of each cycle).
- The debug log says when the plough is due after the snow starts, and when it sets off, so a crossing can be checked afterwards.

## Alpha 0.53.21 — 2026-11-21
- **Snow log is cleaner**: the debug log says which mode the snow started in (Auto or Test), whether Experimental is on, the screen size, and then a speed check taken 20 s later, when start-up work is over, with the number of animations really running. A check interrupted by the guide closing is dropped.

## Alpha 0.53.20 — 2026-11-21
- **Settings survive a relaunch or an update**: saved settings (Experimental, Seasonal effects Test, favourites, looks and so on) are now also written to a file the moment they change. The page's own storage is written to disk some seconds later, so closing or updating the app soon after changing one could lose it. Settings from earlier versions are copied across a few seconds after start.
- **Snow performance check**: 12 seconds after the snow starts the debug log gets a line `SNOW: N fps ... slowest frame ... ms`, so Santa's plough can be judged from the log.

## Alpha 0.53.19 — 2026-11-21
Start-up TV (Set in the room look), from a screenshot on the Shield.
- **Fits the screen**: the logo, set and "Loading channels" lines no longer run off the top and bottom. The set is sized by height as well as width.
- **Backdrop follows the TV**: the blurred backdrop is now made of the same pictures as the TV, on the same timing, so it shows what the screen shows (and goes dark when the screen is on static). Before, it followed one picture in twelve.
- **No more hanging on the colour bars**: the flash of bars when a channel locks on now ends by itself after a third of a second, even while the app is busy building guides.

## Alpha 0.53.18 — 2026-11-21
- **Santa's plough is never skipped**: when the free strip under the last guide row is short, the plough is drawn with smaller pixels to fit it, instead of not appearing at all.

## Alpha 0.53.17 — 2026-11-21
- **Seasonal effects > Test** (Experimental on) now also runs the snow on a 30 second cycle, so the build-up and Santa's plough can be watched without waiting 15 minutes. Auto keeps the 15 minute cycle.
- Fixes a syntax slip pushed a moment earlier that stopped the seasonal script loading.

## Alpha 0.53.16 — 2026-11-21
- **Seasonal effects** has a third choice, **Test**, shown only with Experimental on: it forces the Christmas snow on out of season, so the build-up and the plough can be checked any time.
- The debug log records the free strip under the last guide row (`SNOW: free strip ...`), and says when it is too small for the plough.

## Alpha 0.53.15 — 2026-11-21
From the designer's snow notes (build-up, then the plough).
- **Guide snow builds up**: the drifts under the last row start low and rise slowly over 15 minutes, a pixel at a time, running from app start so opening and closing the guide does not restart it.
- **Santa's snow plough**: at the end of each cycle he drives a green plough across the screen in 12 seconds and the snow is cut away exactly at his blade. The cycle then starts again from low. With too little room under the last row the plough is skipped and the snow just clears.
- The snow holds still while a hold-OK menu is open, and carries on when it closes.

## Alpha 0.53.14 — 2026-11-21
From the design review of Browse, Options and the guide menu, plus the Disney shorts note.
- **Browse**: cards are 2:3, the "1 of N" counter sits at the right end of the hint bar so it no longer collides with it, every channel shows its show count (they load in turn), and Left from the list reaches the rail.
- **Guide hold-OK menu** now has five items: Watch from the start, Episodes, Add show to favourites, Add channel to favourites, More... Channel schedule, Show favourites only, Info, Teletext and the rest are under More...
- **Options** list fades at the foot so it is clear that it scrolls.
- **Version label** now reads the current version (the changelog dates were in a format the version tool skipped, so the app said 0.53.2).
- **Disney shorts**: a show flagged `shorts` in the library is a plain list of shorts with no season or episode labels, no series art or TVmaze lookups, and a generated title card. Needs a scraper rebuild, then Sync episode meta and Send to TV app.

## Alpha 0.53.13 — 2026-11-21
From the design reply on 0.53.12.
- **Playback bar** is shorter: the poster stub is smaller, the time sits at the end of the progress line, padding is tighter. The lettered placeholder poster is gone (the title moves left when there is no real picture). Pause carries an amber tint so it reads as the main button.
- **Rail** focus dims the page behind its label. Favourites now has the rail too (Left from the first item), so it is not a dead end.
- **Favourites** shows two rows: Channels, then Shows. The "On <channel>" row is gone (use Open in On Demand from a channel's menu). The empty-state text wraps in balanced lines.
- **Guide:** titles such as "The Bill (1983) S11 DVD Rip" or "The Bill (1983) - S15E067 - …" now show "The Bill" with "S11" or "S15 E067" under it. The snow no longer falls over the header, the programme title or the grid; it stays in the margins, beside the little TV and along the foot.
- **Loading screen** reads "Loading channels 12 of 31", and after 20 seconds adds "The first start takes longest".

## Alpha 0.53.12 — 2026-11-21
- **Playback bar: every button is back.** Pause, Next, Restart, Stop, Guide, Sources, Audio & subs and Options all sit on the bar again, in the new thin dark style. Nothing is hidden behind a More… list.

## Alpha 0.53.11 — 2026-11-21
From the UI review of 0.53.8.
- **Playback bar.** A thin dark bar over a bottom fade instead of the blue slab: channel number, title and episode on the left, what is next on live channels as a quiet line on the right, progress and time below. Four buttons only: Pause (first), Next, Audio & subs (when the file has tracks) and More…, which lists Restart, Stop, TV Guide, On Demand, Sources (Experimental) and Options. The poster sits inside the bar, and the mini guide appears only when you press Up from the progress line.
- **Guide.** Episode codes written as "S15 E03" or "S15 Ep 3" are now split off the title so cells show the show name and the episode in full. Seasonal snow falls behind the text. Toasts show at the bottom while the guide or On Demand is open (the clock is no longer covered).
- **On Demand.** The left rail is wider with larger icons, and the focused item shows its name. The key hints sit higher, clear of the screen edge. A card whose next programme is the same show reads "more <show>" instead of repeating it.

## Alpha 0.53.10 — 2026-11-21
- **Start-up waits for every channel.** The loading screen now stays up until all channels have loaded into the guide, then the guide opens complete, instead of opening early and stalling while the rest filled in. A 60 second limit remains only for a connection that never answers; the guide then opens on what is ready and tunes to your last channel as soon as it is. This replaces the early open from 0.53.1.

## Alpha 0.53.9 — 2026-11-21
- **My list and Favourites are now one thing in On Demand.** The My list row is gone from the home page. Hold OK on any title and choose *Add to favourites* (on a show's page the button reads ☆ Favourite). The ★ Favourites screen in the rail shows both: favourite channels as live cards, favourite shows as a poster row, then the shows of the focused channel. Hold OK on a show there to play, open or remove it. Shows saved earlier on My list carry over.

## Alpha 0.53.8 — 2026-11-21
- **Favourites screen.** On Demand's left rail has a ★ Favourites item between Browse and Guide. It shows your favourite channels as cards (what is on now, progress, what is next) and, below, the shows of the channel in focus. OK watches live; hold OK offers Watch live, Open in On Demand and Remove from favourites. With none chosen it explains how to add one and offers Open Browse or Open the Guide.
- The first time the guide opens with no favourites, a toast says how to add one (once only). Toasts now read "Added … to Favourites" and "Removed … from Favourites".

## Alpha 0.53.7 — 2026-11-21
Following the design reply on 0.53.0 to 0.53.6.
- **Favourite channels in On Demand.** Favourite channels come first in the On now row with a ★. Browse lists them first with a ★, has a *★ Favourites* chip that shows only them, and hold OK on a channel adds or removes it. Titles go on My list only.
- **Title menu.** Hold OK on a title now shows at most five items: Resume or Play, Remove from Continue watching (only in that row), My list, Info, More… (Search, Fix artwork, Options, Hide). Focus starts on the first item. Removing a title keeps the highlight on the next card, and a show removed while it plays is not put straight back.
- **Badges.** The certificate shows on every card; the decade only in Browse and search results; phones show the certificate only.
- **Playback.** The next-episode card reads "Next in N s" with "OK plays now, Back stays", and hides while the bar or mini guide is open. "Are you still watching?" is now a centred prompt with Keep watching (default) and Stop, and stops on its own after 5 minutes with no key.

## Alpha 0.53.6 — 2026-11-21
- **On Demand: next episode and "Are you still watching?"** In the last 12 seconds of an On Demand episode a card names what plays next (OK plays it now, Back hides the card). After 3 episodes in a row, or 90 minutes, with no key pressed, playback pauses and asks before the next one (OK carries on, Back returns to On Demand). Live channels are not affected.

## Alpha 0.53.5 — 2026-11-21
- **Guide programme menu.** Hold OK on a programme now offers *Episodes* (opens the show in On Demand), *Watch from the start*, *Add to My list* and *Add to favourites* near the top.

## Alpha 0.53.4 — 2026-11-21
- **Badges on On Demand cards.** Show posters carry the age certificate (top left) and the decade, such as 80s (top right). They come from the index, so they appear as soon as the row does.

## Alpha 0.53.3 — 2026-11-21
- **Favourites.** Hold OK (or Info) on a guide channel and choose *Add to favourites*. Favourites show a ★ in the guide. *Show favourites only* trims the guide to them (the header reads ★ Favourites); channel surfing and digits still reach every channel. Saved across restarts.

## Alpha 0.53.2 — 2026-11-21

- Mini guide: the bar that comes up with OK over a channel now has a list above it: this channel and the ones either side of it (higher numbers above, as Up moves), each with what is on now and what is next. Press Up from the progress line to move into it, Up and Down to choose, OK to tune to that channel (the bar closes) and Down to come back. Up and Down on the remote still change channel at once, as before. Not shown on On Demand programmes, adverts or the phone.

## Alpha 0.53.1 — 2026-11-21

- Faster start: the guide no longer waits up to 10 s for every channel. It opens as soon as the channel that was on last is ready (waiting at most 5 s for it) and the rest fill in behind. If that channel is slower than 5 s, the guide opens on what is ready and the app tunes to the last channel by itself the moment it is ready, unless a key has been pressed in the meantime.

## Alpha 0.53.0 — 2026-11-21

- On Demand opens straight away. The "Getting your shows ready…" popup is gone from the home page, and nothing blocks the keys while rows fill in.
- On Demand now has an index: one small row per show (name, slug, poster, logo, backdrop, certificate, year, episode and season counts), kept per channel under the library revision like the sorted lists, and built in the background after the guide is up. The home rows, the hero and Browse read only from it; opening the home page no longer loads a channel's list, fills in episodes or groups them.
- A show's episodes, seasons and copies are put together (Magic EPG fill included) only when its page is opened, for that show alone. Compared with the old whole-channel build on 2,700 shows, the episodes, seasons and certificates are identical.
- First run, or a new library revision: the chips, rail and hero draw at once and each row fills in as its channel is indexed (placeholder posters, no popup).
- The debug log now says how long it took from pressing On Demand to the first row (ONDEMAND: first row drawn … ms, warm start or index being built).
- Still shown: the short wait when On Demand opens straight onto the show that is playing.

## Alpha 0.52.11 — 2026-11-21

- Loading screens: Set in the room and Whole screen now use the classic TV style (its brown cabinet and grey knobs, the green channel number and tuning scale) at the larger size. The aerials, wood cabinet, ribbed knobs and the big white TUNING / READY word are gone.
- The Please stand by TV tunes again like the start-up one: green channel number and tuning scale with a sweeping needle on the glass, the knobs turning, and colour bars flashing now and then.

## Alpha 0.52.10 — 2026-11-21

- VHS, VHS OLED and VHS 2: live-action video could drift out of step with the sound because the colour filter made the TV drop frames. The check now reacts sooner (a few dropped frames, every 3 seconds) and, when it fires, takes the whole filter off the video, not only the blur. The scan lines stay.

## Alpha 0.52.9 — 2026-11-21

- Fixed: the app would not get past the loading screen (stuck on "Opening the guide"). Release 0.52.4 removed a helper by mistake. 0.52.4 to 0.52.8 are affected, so update to this one.

## Alpha 0.52.8 — 2026-11-21
- Loading screens, from the design review: (1) in Whole screen the "Please stand by" plate now grows with its words, so the last line is no longer on its edge; (2) in Set in the room the start-up TV's aerials no longer poke through the logo; (3) while a programme is being found the last line steps through what is happening (Scraping your debrid / Found a source, starting / Playing the library copy / Found it on archive.org) and after 8 seconds shows how long it has been; (4) the start-up TV says READY and "Opening the guide…" once every channel has answered, instead of sitting on "TUNING 31 / 31".

## Alpha 0.52.7 — 2026-11-21
- Debug > Live view now remembers it is on: if it was on when the app last ran it starts again by itself at launch (it retries for 40 s while the home network comes up), and stays off once you switch it off. With Open debug address on, the address is the same every time, so no code to type.

## Alpha 0.52.6 — 2026-11-21
- On-screen display: a film, an episode and anything else now read the same way. The title line is the film or the show (no more raw "S01E01" codes), the line under it is year, certificate and length for a film or Series, Episode and the episode's name for an episode, and the addon's name is no longer repeated (the badge already says it). A picture tile is always on the left (the poster, or a coloured tile with the first letter until one is found), so the bar never changes shape. "Next" shows the show and its series and episode.
- Seasonal snow: the flakes now come in a range of sizes in a 16-bit look, from single pixels up to big shaded snowflakes, near ones larger and quicker, far ones smaller and slower.

## Alpha 0.52.5 — 2026-11-21
- On-screen display: the button row always fits. On a film (which adds Sources and Audio & subs) the Options button was clipped at the right edge; the buttons now step down in size until all of them are on screen.

## Alpha 0.52.4 — 2026-11-21
- Loading a programme is now one screen. "Scraping your debrid…" and "No addon had it, trying archive.org…" are written on the "Please stand by" screen itself (in whichever Loading screen look is set), so it no longer shows one TV screen and then swaps to a different one when the video starts to load.

## Alpha 0.52.3 — 2026-11-21
- Loading screen: Surprise me now picks again for every loading screen (start-up, finding a programme, loading a channel, episode or film), not once per start. Switching Experimental off or on changes the look at once.

## Alpha 0.52.2 — 2026-11-21
- Loading a channel, episode or film now uses the Loading screen look you chose (Set in the room or Whole screen) for its "Please stand by" screen too, with the programme's picture on the glass or blurred behind the set. Classic keeps the old test-card screen.

## Alpha 0.52.1 — 2026-11-21
- Loading screen: the Classic TV no longer flashes up before the look you chose (Whole screen, Set in the room); the screen stays blank until the app has picked it.

## Alpha 0.52.0 — 2026-11-21
- TV Guide: opening the guide puts the channel that is playing on the top row (it used to be on the bottom row), so you see what comes after it. Near the end of the list it shows the last screenful.
- Finding a programme: "Scraping your debrid…" and "No addon had it, trying archive.org…" are now written on the loading screen with the pictures instead of a message along the bottom.
- Options > Experimental > Loading screen now changes at once, and every loading screen (the start-up one and this one) uses the look you pick, Set in the room, Whole screen, Classic or Surprise me.

## Alpha 0.51.6 — 2026-11-21
- TV Guide snow: the drifts along the bottom no longer paint over the last row of the guide; they stay in the space under it.

## Alpha 0.51.5 — 2026-11-21
- On Demand: the top of the highlighted poster (its amber ring and the enlarged card) was cut off by the row above. The rows now have room for it.

## Alpha 0.51.4 — 2026-11-21
- Show page: the season chips no longer carry an unexplained number ("Season 2  6"); the heading above the episodes already says how many there are. "2 more" now sits on the heading line at the right instead of at the bottom, where it ran into the key legend.

## Alpha 0.51.3 — 2026-11-21
- TV Guide: with Interface size on Large the bottom channel row was cut off by the screen edge. The guide now shows as many rows as fit at the chosen size (6 on Large, 7 otherwise).

## Alpha 0.51.2 — 2026-11-20
- On Demand, from the design review: the hero now has Play and More info buttons (OK plays it, hold OK opens the show page), a year / seasons / genre line with the certificate in a small badge when it has one, and amber dots showing which of the five slides is on. The highlight ring on cards is now amber, 3 px with a gap. The rail has a Guide icon that jumps to the TV guide.

## Alpha 0.51.1 — 2026-11-20
- On Demand: the hero is now a large banner. At the top of the page (chips or hero) the show's backdrop fills the top two thirds of the screen, with its logo or a big title over it and one row below. Moving down into the rows shrinks it back to the compact layout.

## Alpha 0.51.0 — 2026-11-20
- On Demand reworked. Top of the page: filter chips (All, TV, Films, Kids) and Search, with a rotating hero under them (five random shows with a backdrop, a new one every 7 seconds; Left and Right step it by hand; it pauses once you go down into the rows). A slim rail down the left (Home, Browse, Search, Options) opens when you press Left from the first card.
- New rows: **On now** (what is on each guide channel at this moment, with a LIVE tag, a progress bar and what is next; OK tunes to it), Continue watching, **My list**, then rows by genre (Drama, Kids' TV and cartoons, Films, Kids' films, Comedy, Game shows, Entertainment, Soaps, Music TV, Food and factual, Christmas, By the decade). Genre rows are built from the channel lists and loaded only as you get near them, so nothing is built up front. Each row remembers its position.
- Show page: buttons (Resume, Start from S1 E1, + My list), the seasons as chips, and one row of episode cards with their stills and a progress bar for the one you were part way through.
- Browse (the second icon on the rail): the channels down the left with their show counts, a 6-wide poster grid, and Sort (A-Z, newest, oldest), Decade and Hide watched across the top.
- Back goes: close the rail, then up to the top of the page, then out of On Demand. Opening On Demand while something is playing still lands on that show's page, and Back from it goes to the top.
- On Demand no longer loads every channel in the background when it opens; the search still does.

## Alpha 0.50.10 — 2026-11-20
- New in Options > Experimental: **Interface size** (Small, Normal, Large). Makes the whole app, guide, On Demand and Options included, about 8% smaller (room round the edges if your TV cuts them off) or 8% bigger (easier to read from the sofa). It changes at once, and Normal is exactly how it looked before. Needs Experimental on; turning Experimental off puts it back to Normal. Large shows slightly fewer guide rows.

## Alpha 0.50.9 — 2026-11-20
- New in Options > Experimental: **Loading screen**. Pick how the start-up TV looks: Classic (as before, the default), Set in the room (a bigger wooden set with rabbit ears over blurred artwork, a big TUNING on the glass), Whole screen (the picture is the TV, with the dials and tuning scale in a strip along the bottom), or Surprise me (one of the two new looks each start). It needs Experimental on and shows from the next start. Everything is drawn in screen-relative sizes, so it looks the same on 1080p and 4K.

## Alpha 0.50.8 — 2026-11-20
- Faster start: each channel's finished schedule (what plays when) is now kept on the device and read back at the next start, instead of being laid out again for all 60-odd channels. It is used only when the channel's list, the guide span, the Broadcast schedule setting and the app version are all the same; otherwise that channel is laid out again and kept. Live TV mode's daily episodes are still worked out at each start, so they move on as before. "Build every channel afresh" clears the kept schedules. The debug log shows how many were read and how many were laid out.

## Alpha 0.50.7 — 2026-11-20
- Magic EPG films: a guide channel now takes at most 800 programmes in all from the film database, like the missing episodes do, so a big film database cannot slow the guide down at start. On Demand still shows every film.

## Alpha 0.50.6 — 2026-11-20
- No more freezes in the minutes after start: On Demand used to get every channel ready in the background, and with Magic EPG each one froze the screen for a second or more while it sorted its shows, again and again for several minutes. Now only the channel you were watching and the channels in Continue watching are got ready. The rest load when you open them in On Demand, and search still covers every channel.
- The TV guide's day labels show the short month again ("Fri 20 Nov"). A second list of month names had been overwriting them with the long names.

## Alpha 0.50.5 — 2026-11-20
- Faster guide with Magic EPG on: each channel now gets at most 800 missing episodes (the earliest of each show, taken in turn) instead of every gap in every show. 80's and 90's TV were carrying over 20,000 programmes each, and all 66 channels were laid out again at every start, which froze the guide for half a minute after it opened. On Demand still lists every episode.

## Alpha 0.50.4 — 2026-11-20
- Info screen: the episode strip now shows each episode's real still (from the scraper's episode guide, else TVmaze) instead of a green box. Before, it only used an archive.org thumbnail, so most shows (Buffy, for one) showed empty boxes. The stills arrive a moment after the strip, and episodes that are not in the library yet get theirs too.

## Alpha 0.50.3 — 2026-11-20
- Two Options names no longer clash. In Guide, "Realistic TV schedule" is now **Broadcast schedule** (it sets when things air). In Experimental, "Real world" is now **Live TV mode** (a new episode each day, and a channel plays only what is on now). The Live TV mode help now says all of that.

## Alpha 0.50.2 — 2026-11-20
- The Christmas Movies channel now follows the watershed like the Video Shop: U, PG and 12 films through the day, 15s from eight, and 18s (Die Hard, Lethal Weapon and the like) only after nine at night. Before this it had no rules, so any film could air at any time.
- Magic EPG films with no certificate are no longer given PG on the Christmas channel (they are skipped, as on the Video Shop). The Kids Movies default of U stays.

## Alpha 0.50.1 — 2026-11-20
- Magic EPG films: a film with no certificate in the film database is now kept on the Kids Movies channel (as U) and the Christmas movie channels (as PG). The Video Shop and the Magic genre channels still skip it, because it could be an adult film.

## Alpha 0.50.0 — 2026-11-20
- Magic EPG now covers films. With Magic EPG on, every film in the new film database (`data/filmdb.json`, published by the scraper) appears in the film channels and the Magic movie channels even when no file was scraped for it. It plays through your addons, exactly like the missing TV episodes. Nothing changes until the scraper publishes the database.

## Alpha 0.49.16 — 2026-11-20
- On Demand home redesigned: a slimmer title area so two full rows fit, ten posters across each, and a count on the row ("3 of 140"). The channel badge and the fake "OK Open" button are gone.
- On Demand: a Search button in the header. Press Up from the top row to reach it and OK to search (Yellow still works, but most remotes have no Yellow). A search with no match now shows a page with "Search again" and "Back to browsing" instead of a short message.
- On Demand: key hints along the bottom, with what each key does.
- Show page: the season list and episode list say how many more there are ("▼ 20 more"), the episode list says "Season 1 · 43 episodes · 3 of 43", only the highlighted episode shows its picture and description (so six episodes fit), and an episode you can resume says so. With no artwork the poster is the same coloured tile as on the home page.
- Hold OK menu: Info, Search, Fix artwork…, Options and Hide on top level. Scrape artwork, Choose the right show, Choose a poster, Choose a background and Back to automatic are inside Fix artwork….

## Alpha 0.49.15 — 2026-11-20
- Options: the explanation of each setting now has its own strip under the panel, so it can no longer be pushed out of sight by a long list (it was cut off in TV Guide, Artwork and Experimental). The section heading stays at the top while the rows scroll under it.
- Options > Experimental: the rows that need Experimental (Addons, Use addons as a main source, Magic EPG, Join in progress) are greyed out while it is off, with a note on the Experimental row, instead of each saying "Turn Experimental on first".
- Guide: a cell now shows the show's name, with the episode code (S03E04) on the second line, so names are no longer cut short by the code. Cells too narrow for a whole word show a dot instead of half a word or "The". Cells holding several programmes say "3 programmes" instead of "+2 more". A tag such as "| [WRR]" is no longer part of the title.
- Playback bar: the show's name on top, then the episode code and title; "Next" the same.
- On Demand: five episodes show at once (was three), so a season of six no longer hides half the screen. The button says "Play from the start" instead of "Play S01E00".
- The update message now sits bottom right, so it no longer covers the Options hints or the playback bar.
- The hold-OK menu's heading reads "4 Classic BBC · 1 of 9" instead of running together in capitals.

## Alpha 0.49.14 — 2026-11-20
- Artwork is back on the "Please stand by" screen. A show or film with a backdrop shows the backdrop; one with only a poster shows it as a dim, blurred background (never as a framed poster) while the app looks for a backdrop, and swaps it in when one is found. Films need your TheTVDB key for that lookup.
- New in Options > Experimental: **Open debug address**. On, the debug log and Live view addresses have no code on the end, so the same plain address works every time. Anyone on your home network can then open them, so it is off unless you turn it on. This needs the app rebuilt and installed.

## Alpha 0.49.13 — 2026-11-20
- The "Please stand by" TV now comes and goes through static like a real set: a burst of snow when it comes up that clears to the picture, and the picture breaking into snow and fading out when the programme starts.

## Alpha 0.49.12 — 2026-11-20
- The screen shown while something starts to play now only ever shows a backdrop (fan art). A show or film with only a poster, such as Ace Ventura: When Nature Calls, now gets the tuned-to-static screen instead of a poster.
- Fixed the TMDB key check ("Could not reach TMDB to check the key"). The app's list of allowed web addresses did not include TMDB's lookups, so the check, and TMDB as the episode-list source, could never get an answer. This needs the app rebuilt and installed, not just a restart. TheTVDB was not affected.

## Alpha 0.49.11 — 2026-11-20
- Fixed Options moving the wrong way. In Experimental, pressing Down from Magic Channels went to Content and then back up to Real world, because the two were listed in a different order from the screen. In TV Guide, opening the section started on the second row (On Demand) instead of the top one. Down now always goes to the row below.

## Alpha 0.49.10 — 2026-11-20
- Quicker guide fill after start-up. Every channel waited for the "Content: British" list before its guide could be built. That list isn't published yet, so the request came back empty, but it queued behind the other downloads and took anywhere from 5 to 40 seconds. "Nothing published yet" is now remembered for six hours, and a new list is still picked up as soon as one is published.
- Laying out each channel's week (Real time EPG) does less repeat work: the season and episode of a programme are read once, not at every comparison. The schedules come out exactly the same.

## Alpha 0.49.9 — 2026-11-20
- Fixed the slow start. The metadata scrapers were not the cause: the app was sorting the whole 60,000-episode library on the TV itself, and doing it again every time On Demand loaded. Now each channel's sorted list is saved the first time and read back at the next start, and the sort works in small pieces so the tuning counter keeps moving instead of freezing.
- The channels now build with a short pause between each, so the "TUNING 0 / 66" count really counts up.
- The debug log has new START lines saying how many channel lists were found already saved and how many had to be built, so a slow start can be traced exactly.

## Alpha 0.49.8 — 2026-11-20
- Fixed 0.49.6 and 0.49.7, which broke start-up: a piece of the app that saves and reads everything kept on the TV was deleted by mistake, so the tuning screen showed no pictures or static and the guide never opened.
- Taken back out: the 60-day clear-out of saved artwork and episode guides added in 0.49.6. It went by when a file was last saved, not last used, so it could delete artwork the TV still shows. Anything it already removed is fetched again as needed, so the first start may be a little slower.

## Alpha 0.49.7 — 2026-11-20
- Fewer stutters just after the guide comes up. The background jobs that start a few seconds later (saving episode links for Play Next, and pre-loading On Demand) now wait until no button has been pressed for 4 seconds, and the link saving works in smaller pieces with longer gaps. Not yet tried on the Shield.

## Alpha 0.49.6 — 2026-11-20
- Magic EPG: when its episode list comes in several files and one of them does not arrive, what did arrive is used for this start but no longer saved as if it were the whole list (the missing shows stayed without filled-in episodes until the scraper sent a new one). Those files also get the library's longer download time (2 minutes, was 40 seconds).
- Buffering: if archive.org ignores a request to start part-way through a file and sends the whole thing, the TV no longer saves it at the wrong place (the picture after a jump could be garbage). It stops buffering that file instead.
- Faster start: the list of what is saved on the TV is read once per start, not again for every channel built (up to about 100 times with Magic Channels on).
- Saving no longer waits for each file to reach the disk.
- Tidy: removed the built-in copy of the channel lists (autodata.js, 450 KB, last updated by a tool no longer used), that tool (tools/import_scrape.py) and four one-time clean-ups that had long since done their job. With no published lists reachable, a channel now uses its live searches.
- New check: `node tools/test_libroute.js` tests how the library is sorted onto channels.
- Not yet tried on the Shield; the Java changes are compile-checked only.

## Alpha 0.49.5 — 2026-11-20
- The start-up loading screen no longer sits at "TUNING 0 / 66" for a minute. With Magic EPG on, every channel's running order took seconds to build and all 66 were built in one unbroken stretch, so the screen could not move and the count only jumped at the very end. Long stretches of building now give way to the screen every 40 ms or so, so the count climbs and buttons answer.
- The loading screen waits at most 10 seconds for every channel (it was 30). A box that is slower than that opens the guide with the first rows built, in guide order, and the rest fill in a moment later.

## Alpha 0.49.4 — 2026-11-20
- Guide: stepping onto the On Demand button no longer leaves the programme gold as well. One highlight at a time; moving back drops you where you were.
- Playback bar: a two-digit channel number (31, 32 ...) no longer sits on the gold edge when there is no picture beside it.
- On Demand: a show whose poster will not load now shows its name on the card instead of a blank tile.

## Alpha 0.49.3 — 2026-11-20
- Faster rebuild of the guides (first start, Refresh listings, turning Magic Channels on). Every channel build re-saved every film's details to the TV's storage even when nothing had changed, thousands of synced file writes with Magic Channels on. A film is now saved only when it differs from the copy already there, and checked once per start. Not yet timed on the Shield.

## Alpha 0.49.2 — 2026-11-20
- Faster start after the scraper sends a new library. The TV used to download and sort the whole library (12 MB) before the guide could open, every time a new one had been published (several times a day). It now opens on the lists it already has, then sorts the new library in the background once the guide is up, ready for the next start. New episodes from the scraper appear one start later. The very first start, Refresh listings and turning Magic Channels on still build everything first.

## Alpha 0.49.1 — 2026-11-20
- Fixed: the Christmas channels (Christmas TV, Children's Christmas and the four Christmas Magic Channels) were showing ordinary episodes. With Magic EPG on, one Christmas special pulled the rest of its show onto the channel, and Real world then played them in order. Christmas channels now get neither: no filled-in episodes, and their specials keep their shuffle.
- A Christmas episode now has to say Christmas (Christmas, Xmas, Santa, Boxing Day, Noel, panto ...) or be a British show that aired on 24, 25 or 26 December. Episodes marked only because they aired in Christmas week are left off: US cartoons and sitcoms that happened to air then (DuckTales, M.A.S.K., Benson, The Jeffersons) and anything on New Year's Eve or New Year's Day. About 1 in 6 fewer episodes on those channels.

## Alpha 0.49.0 — 2026-11-20
- Options > Experimental: new "Magic Channels" (off by default). Adds 35 themed channels built from the whole library, after the usual ones:
  Movies by genre (Action, Horror Night, Sci-Fi & Fantasy, Comedy, Crime & Thrillers, Drama & Romance, all keeping the watershed); TV: Sci-Fi & Fantasy, Cops & Detectives, Action Heroes, Period & Prestige Drama; Quiz Time, Challenge: Big Games; Sitcom Gold, Nineties Sitcoms & Cult Comedy, TGIF Family Sitcoms, Sketch Shows & Stand-up, Light Entertainment, Daytime & Talk, Factual & Features; kids: Saturday Morning Toons, 90s Toon Zone, Cartoon Classics, Children's TV Favourites, Toytown & Nursery, Teen TV; music: Pop & Chart, Rock & Alternative; soaps: Aussie Soaps, Street Life (UK), Dallas, Dynasty & Co; Kitchen Table; and four Christmas channels (Comedy, Soaps & Drama, Cartoons & Kids, Pop) that carry only the Christmas episodes. A show can be on a magic channel and its usual one. Turning it on or off restarts the guides.
- The lineup is in tools/magic_channels.py (it writes tools/shows.json and channels.js), so a channel's shows can be changed without a new APK by editing shows.json.

## Alpha 0.48.4 — 2026-11-20
- Fixed: the episodes row on Info never showed a thumbnail picture at all (only the dashed box). It now shows the episode's own picture where the library has one for it.
- Films can now show a clear (transparent title) image on their On Demand page and poster, the same way TV shows do, once the scraper sends one. Nothing changes until it does.

## Alpha 0.48.3 — 2026-11-16
- Info is now a screen you can use, not just read. Up/Down move between its rows, Left/Right along a row, OK presses what is highlighted (gold) and Back goes back a step. OK no longer closes it.
- Buttons: Watch now (Keep watching if you opened Info while watching), Next episode for a series, and Hide this film / show.
- Cast: OK on a name lists everything else with them that this TV can play, with their part in each, and OK on one opens its Info. A small gold number on a photo says how many others there are. Films are all included; a series joins once its Info has shown its cast. Films now really get their cast from the library (it was being dropped on the way to the film channels).
- A gold line under the summary says when it is on next in the guides ("Next on Kids Movies: 19:49", or "On now on ...").
- A series shows its episodes in a row, starting at this one: the series numbers across the top, how many of that series are in your library, and the episodes the episode guide (data/epdb.json) knows but the library has not got shown dashed as "Not in library". OK plays an episode and carries on through the show.
- More like this: for a film, other films that share a genre, the same decade first; for a series, more shows on its channel. OK opens its Info, Back comes back.
- A film's title no longer shows its year twice.

## Alpha 0.48.2 — 2026-11-16
- The bar you get with OK while watching has fewer, clearer buttons: Stop, Restart, Play/Pause, Next, then Guide, Sources, Audio & subs and Options. Guide opens a short list (TV Guide, Channel schedule, On Demand); Sources (only with Experimental on and an addon) holds Auto play from addons and Find sources. Up/Down pick in the list, OK runs it, Left/Right or Back close it.
- New Stop button: stops the programme and opens the TV Guide. Back from the guide joins the channel again where it is now.
- Skip adverts is no longer a separate button: during an ad break Next reads "Skip adverts".

## Alpha 0.48.1 — 2026-11-16
- On Demand > hold OK > "Choose the right show" now really changes the show. The show is renamed to the one you pick, its episodes are filled in from that show (Magic EPG, the scrapers' episode guide, TVmaze) and the pictures change with it. The choice is remembered. "Back to automatic" puts the original name and episodes back. Scrape artwork, Choose a poster and Choose a background do not rename anything.

## Alpha 0.48.0 — 2026-11-16
- Real world: a channel now plays only what is on at that time. You can still move around the guide as usual, but pressing OK on a programme that is not on now opens it in On Demand with a "Play it now?" Yes / No box. Yes plays that episode, No takes you back to the guide where you were. The box starts on No.

## Alpha 0.47.9 — 2026-11-15
- Real world now lives day by day. Each show's run carries on where the last day stopped: today S01E01 and S01E02, tomorrow S01E03 and S01E04, and so on round the whole show. The change happens at midnight by the TV's own clock (UK time on a UK TV) and the guide updates by itself if it is open. Weekly channels move on once a week.

## Alpha 0.47.8 — 2026-11-15
- Options > Experimental: new "Real world" (off by default). A show's episodes come in order down the guide (S01E01, S01E02 ...) instead of a shuffle, starting at the beginning of a season. Guide times do not change: each show keeps the slots it already had, and only which episode goes in each is decided. Programmes with no episode number (specials, one-offs, music, films) are left where they are. Turning it on or off restarts the guides. It works best with Magic EPG, which fills the gaps in a show's episode run.

## Alpha 0.47.7 — 2026-11-15
- Magic EPG: the addons are now asked with the IMDb number the scraper found for each show (data/epdb.json has 704 of them), instead of searching TVmaze by name first. Shows the file has no number for still use the old lookup.

## Alpha 0.47.6 — 2026-11-15
- Magic EPG: when none of your addons has an episode, the app now looks for it on archive.org (the same lookup Play Next uses, for that exact episode) and plays it if the link works, before skipping to the next programme. An episode with no addon source and no archive.org link is still skipped and remembered.
- Debug log lines for Magic EPG now start "MAGIC EPG:".

## Alpha 0.47.5 — 2026-11-15
- Content: British now writes to the debug log which shows it hid and how many programmes, so a wrongly hidden show is easy to spot.

## Alpha 0.47.4 — 2026-11-15
- Options > Experimental: new "Content" (Everything by default, or British). British hides the shows the scraper has flagged as never shown on UK TV (mostly US drama) from the guides, On Demand and Magic EPG; UK-made shows, US shows that aired here, and any show it is unsure about stay. It reads data/uk.json (flags with u:0 are the ones hidden), which the scraper has still to publish: until then nothing is hidden. Turning it on or off restarts the guides.

## Alpha 0.47.3 — 2026-11-15
- Magic EPG reads the scraper's own episode file (data/epdb.json, v2): several files when it is split (epdb-1.json ...), a new copy only when the revision in index.json changes, and each episode's running time when it has one. Until the scraper publishes it, the packed copy from tools/build_epdb.py is used (the tool no longer overwrites a v2 file).
- The episode database and the TV's own episode lists are kept in files, not the page's small storage.

## Alpha 0.47.2 — 2026-11-15
- Magic EPG now means the addons for everything: with it on, every episode and film in the guides is looked up with your addons first (the library link is only the fallback), and the diamond mark and "From your addons" line are gone.
- Magic On Demand: with Magic EPG on, On Demand lists every episode the scrapers know for each show (from data/epdb.json), not only the ones with a file, and plays them through your addons. An episode no addon has is skipped when you play it.
- Turning Magic EPG on or off restarts the guides, as before. Needs Experimental on and an addon.

## Alpha 0.47.1 — 2026-11-15
- Options > Experimental: new "Join in progress" (off by default). For programmes played from your addons (Magic EPG episodes, and everything when Use addons as a main source is on), the picture starts where the guide says the programme has got to, instead of from the beginning. The debug log says "joining ... at Ns" when it does.

## Alpha 0.47.0 — 2026-11-15
- Magic EPG (Options > Experimental, off by default): fills the channel guides with every episode of each show, not only the ones the library has a file for. Missing episodes are marked with a diamond, and play through your addons when the clock reaches them. If no addon has one, it says so and moves on to the next programme (and remembers, so it is left out next time).
- It reads one new file, `data/epdb.json`, packed from the scraper's per-show episode files by `python3 tools/build_epdb.py` (no internet needed). Shows with no entry fall back to the TV's own lookups from Options > Artwork > Episode lists from, done slowly in the background and used the next time the app starts.
- Needs Experimental on and an addon. Turning it on or off restarts the guides.

## Alpha 0.46.99 — 2026-11-15
- API keys from your phone: OK on "TheTVDB key" or "TMDB key" now shows a QR code. The phone page has a "Get your key" button that opens the sign-up page (thetvdb.com or themoviedb.org), then you paste the key and press Send. "Type it with the remote instead" is the second row.
- Needs the new APK (the phone page is part of the app).

## Alpha 0.46.98 — 2026-11-15
- Options > Artwork: "Episode lists from" now sits above the two keys, and its help text fits on one line.

## Alpha 0.46.97 — 2026-11-15
- Options > Artwork: new "Episode lists from" (TVmaze by default, or TheTVDB, or TMDB) and a "TMDB key" row beside the TheTVDB key, with an on-screen keyboard and a check when saved. A source with no key, or with no result, falls back to TVmaze.
- Groundwork for the Debrid EPG experiment (nothing uses the choice yet).

## Alpha 0.46.96 — 2026-11-15
- Guide header: the show name is big, with the episode ("S02E46 · Episode name") on the line under it; the series year is dropped.
- Guide cells and header clean up file-style names: dots/underscores become spaces, codec and release tags (HEVC, x265, 1080p, WEB-DL...) and leading track numbers go.
- Very narrow guide cells (under about 170 px) show the first word or a dot, with no arrows or "…".
- On Demand "OK Open" hint is bigger; the guide's episode line is bigger.

## Alpha 0.46.95 — 2026-11-15

- **A paused picture now dims too**: the five-minute dim only counted the guide, On Demand, the bar and the other panels, so a paused frame could sit on an OLED screen for hours. A paused programme now fades to the dim after five minutes with no key pressed, like any other still screen.
- **VHS OLED has no fixed edge tint**: the VHS look adds a faint red strip down the left edge and a blue one down the right. In VHS OLED they stayed in the same place for ever, so those pixels wore differently from the rest. The tint is now left out in VHS OLED (the normal VHS look keeps it).
- **The key that wakes a dimmed screen only wakes it**: before, pressing OK to bring the guide back also pressed OK on the highlighted programme and tuned to it. The first key is now used up waking the screen.

## Alpha 0.46.94 — 2026-11-15

- **Subtitle diagnostics**: after you choose a subtitle track, the debug log now records the first few subtitle lines the player delivers ("SUBTITLE cue: 1 text, 0 picture, 38 characters"), with no words from the film. If a subtitle track is selected but nothing shows, the log now says whether the player sent nothing (an empty or forced-only track) or the screen failed to draw it.

## Alpha 0.46.93 — 2026-11-15

- **English sound first**: when a file has several sound tracks, the app's own player now picks the English one unless you have chosen another language in Audio & subtitles. Before, it took whichever the file listed first, so a Lethal Weapon with Turkish and English tracks played in Turkish. If a file has no English track it plays as before. A language you choose is still kept for the next programme.

## Alpha 0.46.92 — 2026-11-15

- **Screen dims when left on a still screen**: with the TV Guide, On Demand, the bar, Info, Options, Teletext or a menu open and no key pressed for five minutes, the screen fades to a dim. Any key (or a touch on the phone) brings it back at once. A screen that stays put wears an OLED panel far more than moving video, so this matters most for OLED TVs. Nothing changes while a programme plays with nothing open.
- **VHS OLED lines are softer** (lighter, a smaller step between line and gap), so they put less uneven wear on a panel. The VHS look itself is unchanged.

## Alpha 0.46.91 — 2026-11-15

- **VHS OLED made fairer**: which of the two line positions shows now comes from the clock (a new one every ten minutes), not from when the app started. Before, every start began in the same position, so short viewings could leave one set of pixel rows dimmed far more than the other. The lines are also now a whole, even number of device pixels apart, so the swap lands exactly on pixel rows.

## Alpha 0.46.90 — 2026-11-15

- **VHS OLED**: a new picture look, first in the list after Off (Options > Picture). It is the VHS look, but the scanlines swap places with the gaps between them every ten minutes (and when a new video starts, after two minutes), so no row of pixels on an OLED TV is always the dimmed one. The other looks are unchanged.

## Alpha 0.46.89 — 2026-11-15

- **Films played from an addon keep their own details**: a film started from your addons lost its link to the library's film record (the TMDb plot, cast and poster), so Info and the artwork looked it up as a TV show by name. "Lethal Weapon" could pick up the 2016 series, "Jumanji" the cartoon. It now keeps the library's film record, also when replayed from Saved sources.
- **Film backdrops never come from a TV show**: a film's picture is its own poster, or one you chose by hand. A TV show with the same name (Jumanji, Police Academy, Back to the Future, Dumb and Dumber) is no longer used for its backdrop.

## Alpha 0.46.88 — 2026-11-15

- **Saved film sources cleared once**: the app remembers the source that last worked for each title and plays it again without searching, so the wrong *Blackadder's Christmas Carol* link would have kept playing for Mickey's Christmas Carol for three days even after 0.46.87. Sources saved for films (in the replay memory and in Options > Saved sources) are forgotten one time, and looked up again with the stricter search. Saved sources for series are untouched.

## Alpha 0.46.87 — 2026-11-15

- **Wrong film from an addon**: Mickey's Christmas Carol played *Blackadder's Christmas Carol* with a green ADDON badge. When the film search found no result with the right name, the app took the first result, whatever it was, and remembered it. It now only accepts the same name (or a close name with the same year) and otherwise says it could not find the film, so the library copy plays instead. Films matched wrongly before are forgotten, so they are looked up again.

## Alpha 0.46.86 — 2026-11-15

- **Rescrape a film from the TV Guide**: "Fix artwork & details" on a film used to say "Films use the details that came with them" and do nothing. It now opens that film's artwork menu in On Demand: Scrape artwork, Choose the right film (for when the wrong film was matched), Choose a poster or background. Film artwork needs the TheTVDB key (Options > Artwork), as in On Demand.

## Alpha 0.46.85 — 2026-11-15

- **Oswald the Lucky Rabbit** (about 365 cartoons in the library) is now on the Disney channel too.

## Alpha 0.46.84 — 2026-11-15

- **More Disney shorts**: the library's "Walt Disney Cartoon", "Silly Symphony", "Disney Classic" and "Disney Cartoon" uploads were on no channel. They are now on the Disney channel (about 580 more shorts). This comes from the show list, so it reaches the TV at the next start even before this version is installed.
- **Game Shows takes dated episodes**: a quiz show with no episode number now plays on Game Shows when it is dated 1999 or earlier, by its air date or a date in the file name ("Blockbusters - 1:21:82", "Fifteen to One - TX 15 January 1988"). That adds about 450 programmes: Blockbusters, Supermarket Sweep, Fifteen to One, Bullseye, University Challenge and others. Undated files still stay off, which keeps namesakes and fan videos out.

## Alpha 0.46.83 — 2026-11-15

- **Audio & subtitles**: a new button on the bar (next to Options) lets you pick the sound track and turn subtitles on or off, like other media players. It shows up when the file has more than one sound track or any subtitles. Each choice shows the language and details such as "Dolby Digital, 5.1", "Commentary", "Forced" or "SDH". Both text subtitles and picture subtitles (DVD/Blu-ray style) are drawn over the picture, and move above the bar while it is open.
- **Your choice carries on**: the sound language and subtitle setting you pick are kept, so the next programme starts the same way when it has a matching track. Turn subtitles off in the same menu to stop them.
- Only the app's own player can see the tracks inside a file. Addon files and anything with Dolby/DTS sound already play there; plain archive files play in the web view, which has one sound and no subtitles, so the button stays hidden for those. Options > Videos that won't play > Always sends everything to the app's own player.

## Alpha 0.46.82 — 2026-11-15

- **Debug log keeps your debrid key out**: addon and debrid addresses are now written down as just the site's name (for example `torrentio.strem.fun/…`), and any long key-shaped run of letters and digits is blanked. Before, a Torrentio-style link (`…/realdebrid=KEY/…`) went into the log whole. Logs already saved on the TV are cleaned the first time this version starts.
- **Live view and the shared log need the code on screen**: the Live view code is now 10 random characters instead of 4 digits, so it can no longer be guessed. The shared debug log (and the EPG and gaps pages) now has a code in its address too; before, anyone on the same Wi-Fi could read it. Open the address exactly as the TV shows it, including the part after the question mark.

## Alpha 0.46.81 — 2026-11-15

- **Tiny guide cells**: a programme cell only a few letters wide no longer shows a useless "Sc..." or "O...". It shows the first word if that fits, otherwise a dot; the full title is in the big header when you focus it.
- **Update message moved**: "Updated to Alpha ..." now appears at the bottom of the screen instead of over the TV Guide header and clock.

## Alpha 0.46.80 — 2026-11-15

- **Shorter hold-OK menu on a programme**: Fix artwork, Hide this show/film and Report a problem now sit behind one "More..." entry (Back returns to the main menu). Options stays last. When a menu has more entries than fit, its heading says which one you are on ("item 10 of 11").
- **Bigger supporting text**: the small lines under menu entries, the dates inside guide cells, On Demand's menu and the Options hints at the bottom are a little larger, so they read from across the room.

## Alpha 0.46.79 — 2026-11-15

- **The debug log now times the scraper's library**: how long it took to download, to read and to sort into channels. Nothing changes on screen; it is there to show what the library really costs on this TV.

## Alpha 0.46.78 — 2026-11-15

- **The debug log hides more of an addon's address**: an addon whose settings are a 36-character ID (the AIOStreams style) now shows as ... in the log and live view, like the long ones already did. Lines saved by earlier versions are cleaned when the log loads.

## Alpha 0.46.77 — 2026-11-15

- **The "Scraping your debrid..." message goes away** when you change channel while it is still looking.
- **One ranking for addon links**: Find sources and Use addons as a main source now pick the best link the same way (English audio first, the release group that worked last time, then 1080p over 720p). The unused debrid switch behind the old code is gone.
- **Teletext page text moved out of app.js** into its own file (ttpages.js), about 200 lines. Nothing changes on screen.

## Alpha 0.46.76 — 2026-11-15

- **Saved sources opens again** (Options > Experimental): two things in the app shared a name, so the screen could not start.
- **Use addons as a main source keeps your place in On Demand**: Next goes to the right episode, also when the library link has to take over.
- **Use addons as a main source waits at most 6 seconds on the loading screen** before falling back to the library.

## Alpha 0.46.75 — 2026-11-15

- **Source badge on the OSD**, beside the channel name: a blue ARCHIVE.ORG badge when the programme plays from the archive, and a green ⚡ ADDON badge (with the quality, such as 1080p, when the addon says) when it plays from an addon link.

## Alpha 0.46.74 — 2026-11-15

- Use addons as a main source no longer puts the NO SIGNAL screen up while it looks: at start-up it uses the normal loading screen, and after that a small "Scraping your debrid..." message appears over the picture.

## Alpha 0.46.73 — 2026-11-15

- **New experimental option: Use addons as a main source** (Options > Experimental; needs Experimental on and an addon on). With it on, every programme with an episode number, and every film, is first looked up with your addons and plays from the best link they find. While it looks, the loading screen (at start-up) or a "Scraping your debrid..." message (when you change channel or move on) is shown. If the addons find nothing in about 15 seconds, or the link will not play, the library link plays instead. It plays from the start of the programme rather than joining part way through, and when it ends the channel carries on to its next programme. Off by default.

## Alpha 0.46.72 — 2026-11-15

- **OSD buttons wrap round**: pressing Left on the first button (TV Guide) goes to the last (Options), and Right on Options goes back to TV Guide.

## Alpha 0.46.71 — 2026-11-15

- Auto play with debrid and Find sources show in the long-press menus only when Experimental and an addon are on, as in 0.46.70 (a change to always show them was withdrawn).

## Alpha 0.46.70 — 2026-11-15

- **300 more shows on the channel lists** (from the scraper): CITV +76, US sitcoms +44, Drama +34, 70s TV +29, Off School +18, Game shows +16, TV archive +15, Sitcoms +14, Comedy +14, Children's +13, Music +12, Soaps +10, Cooking +5. They appear on each channel as the scraper finds episodes for them.

## Alpha 0.46.69 — 2026-11-15

- **Channels renumbered into groups** (the channels themselves are unchanged; only their numbers move):
  - **1–3 Music**: Music, MTV, Video Games
  - **4–9 Classic TV**: Classic BBC, ITV, ITV Morning, 70's TV, 80's TV, 90's TV
  - **10–14 Comedy and entertainment**: Classic Sitcoms, US Sitcoms, Comedy, Entertainment, Game Shows
  - **15–19 Drama and soaps**: Drama, US Drama, Soaps, Noel's House Party, Saturday Night TV
  - **20–22 Films**: The Video Shop, Kids Movies, Christmas Movies
  - **23–27 Kids**: CITV, Children's World, I'm Off School, Disney, Children's Christmas
  - **28–32 The rest**: Food & Cooking, TV Archive, Christmas TV, Christmas Music, Adverts
  Remembered things (the last channel, Saved sources, On Demand choices) follow the channel, not its number, so they carry over. Teletext schedule pages move with the numbers (page 200 plus the channel number).

## Alpha 0.46.68 — 2026-11-15

- **Fix: the bottom of the guide was cut off**: the guide's rows are a little shorter, so the last row clears the bottom edge of the screen.
- **Fix: Options stuck out of the on-screen bar**: the **Info** button is removed from the bar (hold OK on the guide or On Demand still has Info) and the buttons sit a little closer together, so all of them fit inside the bar.
- **Fix: films played the wrong version**: Find sources and Auto play for a film now use the film's year (as well as its name) to pick it, so "Robin Hood" finds the right Robin Hood.
- **Auto play prefers English-only links**: links that say English only come first, then links that say nothing about language, and last links that are English plus other languages (a dual-audio link with Hindi first could still play the Hindi track).
- **Privacy**: the debug log no longer writes down the long settings part of an addon's address (it holds your debrid key), and older lines already in the log are cleaned when the app starts. If you shared the live-view page or log before this version, your debrid key was in it: it is worth making a new key on your debrid account.

## Alpha 0.46.67 — 2026-11-15

- **New channel: US Drama (32)**: American drama from 1970 to 1999 as shown in the UK (Columbo, Magnum PI, The A-Team, Miami Vice, Hill Street Blues, The X-Files, Quantum Leap, Buffy and more, 38 shows), modelled on US Sitcoms. Like US Sitcoms it stays hidden until the scraper has put its list (`usdrama`) in the data. It has its own show list for the genre check and the Auto EPG searches, runs episodes of about 30 to 70 minutes, and gets prime-time adverts like the other drama channels.

## Alpha 0.46.66 — 2026-11-15

- **Teletext: play a programme**: on the pages that list programmes (110 On now, 120 Tonight, 130 Coming up next, and each channel's schedule page 2xx), the arrows now also step down the programme rows, and OK on one asks **Play it? Yes / No**. Yes closes Teletext and plays it (joined where it is now if it is on, otherwise from its start); No goes back to the page. Tapping a row on a phone does the same.

## Alpha 0.46.65 — 2026-11-15

- **Logo on the phone page**: the page that opens on your phone to send an addon link to the TV now shows the Telly Addicts logo at the top.

## Alpha 0.46.64 — 2026-11-15

- **Hold-OK menu on the channel schedule**: hold OK on a programme in a channel schedule to get **Auto play with debrid**, **Find sources** and **Options** (the first two appear when Experimental is on and an addon is installed; hold OK used to just close the schedule, Back still does).

## Alpha 0.46.63 — 2026-11-15

- **Polish links caught**: a stand-alone `PL` in a result's text (as in `Show.S01E01.PL.1080p`), or LEKTOR, NAPISY, PLDUB, is now read as Polish audio, so with Audio language on English only those links are greyed out and tagged `[PO]`. A link that also says ENG or Multi is kept.

## Alpha 0.46.62 — 2026-11-15

- **Russian links caught**: addon results in Russian are now recognised by their Cyrillic letters and by the usual Russian release names and sites (LostFilm, HDRezka, NewStudio, Kerob, Rutor and so on, or RUS), so with Audio language on English only they are greyed out and never auto-played. Links that clearly say English now also rank ahead of links that say nothing about language.

## Alpha 0.46.61 — 2026-11-15

- **Audio language for addon links** (Options > Experimental > **Audio language**, default **English only**): the app now reads the language flags and words addons put in their results (the French or German flag, FRENCH, VOSTFR, ITA, LATINO and so on). A link that names another language and no English is greyed out ("French audio") so Auto play with debrid never picks it, and in the Find sources list it is tagged like `[FR]`. Links that say nothing about language, and Multi or Dual Audio ones, are kept. Words that are part of the title itself (The Italian Job) are ignored. Set it to **Any** to take everything.

## Alpha 0.46.60 — 2026-11-15

- **Guide menu**: **Watch now** is removed from the hold-OK menu (plain OK on a programme still joins it where it is now).

## Alpha 0.46.59 — 2026-11-15

- **Options at the bottom of every hold-OK menu**: the guide's and On Demand's long-press menus now end with **Options**. It is moved to the end, not added again, so it appears once (before it sat in the middle of the list).

## Alpha 0.46.58 — 2026-11-15

- **Find sources and Auto play with debrid are now two separate things**, on the On Demand hold-OK menu, the guide's hold-OK menu and the on-screen bar:
  - **Find sources** only asks your addons and shows what they found, so you choose.
  - **Auto play with debrid** asks them and plays the best link by itself (reusing a link that worked in the last three days, trying the next if one fails, and carrying on to the next episode of a show).
  The "Auto play" setting in Options > Experimental is gone, since each button now does its own thing.

## Alpha 0.46.57 — 2026-11-15

- **On Demand menu**: the hold-OK item **Find sources** is now called **Auto play with debrid**, like the bar and the guide. It does what it did before: asks your addons and plays the best link.

## Alpha 0.46.56 — 2026-11-15

- **Auto play with debrid from the bar and the guide**: while watching, the on-screen bar (OK) has a new **Auto play** button after On Demand; on the guide, hold OK on a programme and choose **Auto play with debrid**. Either one asks your addons for that episode (or film) and plays the best link by itself, closing the guide or bar. From the bar on something an addon is already playing it looks again and skips a saved link. It needs Experimental on and an addon installed; programmes without an episode number (like "Top of the Pops") say so.

## Alpha 0.46.55 — 2026-11-15

- **Auto play with debrid**: the Find sources auto-play setting (Options > Experimental) is now called **Auto play with debrid** and is **on by default**. Find sources asks every addon you have installed (your debrid addon included), and plays the best link it scrapes by itself with nothing to choose: 1080p first, then 720p, and the next link if one fails. The separate "Debrid links" setting from 0.46.54 is gone: the addon does the debrid, the app just plays what it returns (links the debrid service has not cached yet are still skipped). Saved sources stay.

## Alpha 0.46.54 — 2026-11-15

- **Find sources: debrid option and saved sources** (Options > Experimental):
  - **Debrid links**: for addons you have set up with your own debrid account (Real-Debrid, AllDebrid, Premiumize, TorBox and similar, as Torrentio-style addons tag them, for example `[RD+]`). **Debrid first** (the new default) tries those links before any others and auto-plays one as soon as a 720p or better one arrives. **Debrid only** greys out everything else. **Off** treats them like any other link. Links the debrid service has not cached yet (`[RD download]`) are never played, because they would only show a waiting video.
  - **Saved sources**: every source that works is recorded (up to 100 titles, newest first). Options > Experimental > Saved sources lists them with the quality, addon and how long ago; OK plays one again straight away. A saved source is also reused automatically for three days (it was one hour) when you use Find sources on the same title; if the link has died the app looks again by itself. Debrid links in the list are marked.

## Alpha 0.46.53 — 2026-11-15

- **Fix: Find sources for films said "Could not find this film"**: the film lookup now (1) searches a film as its plain title (a title like "Family Plot (1976)" is searched as "Family Plot", and the year picks between films of the same name), (2) understands the newer way addons say they can search (`extraSupported`), and (3) if no addon can find the film, asks Stremio's public film catalogue (Cinemeta) for its IMDb number. What it tried and found is written to the debug log lines starting `ADDON film search` / `CINEMETA`.

## Alpha 0.46.52 — 2026-11-15

- **Teletext: film of the day**: page **320** shows one film from your guide, chosen by the date (so it stays the same all day): year, certificate, running time, genres, the plot, the cast and which channels show it. The details are the TMDb ones the app already holds, so it needs no internet. Page **321** lists the other films with their years.

## Alpha 0.46.51 — 2026-11-15

- **Teletext: weather and news**: page **300** is the weather now in six UK cities (London, Birmingham, Manchester, Cardiff, Glasgow, Belfast), **301** is a three-day forecast (from Open-Meteo). Page **310** is the news for today's date, taken from Wikipedia's "On this day" list, in a year from the timeline (1970 to 1999) that changes each day. Both need the TV online and say so if they cannot load. The app is now allowed to reach those two addresses only.

## Alpha 0.46.50 — 2026-11-15

- **Teletext is now fully on the TV**: the "other services" pages (900, 990, 991) and anything to do with a phone are gone. Instead there is page **150** (a list of channels) and a schedule page for every channel, **200 plus its channel number** (for example 209 is channel 9), with times for what is coming up. Pages are built from your own guide, so everything works with no setup and no network.

## Alpha 0.46.49 — 2026-11-15

- **Teletext: other services**: page **900** lists teletext services you add yourself. A service is an https address of `.tti` page files, either one file holding many pages or an address with `{page}` in it (for example `https://example.com/p{page}.tti`). Add one by typing the address (page 990) or from your phone (page 991, same Wi-Fi). Its pages open in the same viewer, links and number pad work the same, the footer says whose pages they are, and Back returns to your list. Remove one with its `x91n` link. Only the address is kept; nothing from any service is bundled. Please only add services you have permission to use.
- Fix: the on-screen keyboard and messages now sit above the Teletext screen; Fastext links in `.tti` files are read as page numbers.

## Alpha 0.46.48 — 2026-11-15

- **New: Teletext**: a Ceefax-style viewer inside the app. Hold OK on a programme in the guide and choose **Teletext**. Pages are built from your own guide: 100 index, 110 On now, 120 Tonight at 20:00, 130 Coming up next, 140 On this day (BBC Archive clips), 190 About. No coloured buttons needed: the arrows move between page numbers and the coloured links on the bottom row, OK opens one, hold OK brings up a number pad to type any page, Back goes to the page before and then out to the guide. Long pages turn over by themselves. Nothing outside the app is used.

## Alpha 0.46.47 — 2026-11-14

- **Fix: an addon file played behind the On Demand screen**: choosing a source started the video but left On Demand covering it, so it looked as if nothing played. On Demand now closes first. Addon files also always use the app's own player, since they are often mkv files with Dolby audio that the web view cannot play.

## Alpha 0.46.46 — 2026-11-14

- **Clear message when an addon cannot be added**: instead of a brief pop-up that was easy to miss, a screen now says why (could not reach it, or the address answered with an error) and stays until you press Back. The reason is also written to the debug log.

## Alpha 0.46.45 — 2026-11-14

- **Fix: adding a Stremio addon failed with "no answer"**: the app only let its page reach a short list of sites (archive.org, TVmaze and so on), so an addon's own address was blocked before it was ever asked. The app now makes addon requests itself: https only, never to a private or local address, at most 3 MB back. This needs the new app version. Plain http addon links are no longer accepted. The phone add page now uses its own port (8767) so it cannot clash with Live view (8766).

## Alpha 0.46.44 — 2026-11-14

- **Scan a QR code to add an addon from your phone**: on the Add from your phone screen the TV now shows a QR code. Point your phone's camera at it and it opens the add page, with the code already filled in, so all you do is paste the addon link and press Send to TV. The address and code are still shown in words as a back-up. The code is made by the app itself (nothing downloaded) and changes with the TV's address.

## Alpha 0.46.43 — 2026-11-14

- **Add an addon from your phone** (experimental): Options > Experimental > Addons > Add from your phone. The TV shows an address and a 4-digit code. Open the address in a browser on a phone or computer on the same Wi-Fi, type the code, paste the addon link and press Send to TV. The TV then checks the addon and shows what it is before it is installed. The page only runs while that screen is open, and five wrong codes lock it. (Needs this new app version: it is the first time the app has been able to receive anything from a phone.)
- **Add-an-addon screen now fits**: the keyboard's Add button had the whole instruction written on it and overflowed; it now just says Add. The keyboard has a row for the characters a web address needs (. : / ? = & % @ + ~), and long addon names and addresses are trimmed to fit the header.

## Alpha 0.46.42 — 2026-11-14

- **Addon auto-play: quicker and steadier** (experimental): it no longer waits for the slowest addon. As soon as a 1080p source arrives (or one from the release group that played the last episode), it plays. Otherwise it waits for all addons, up to 8 seconds, and plays the best. The source that worked for an episode is remembered for an hour, so coming back goes straight to it, and if it has stopped working the addons are asked again. When an episode ends, auto-play looks for the next episode, preferring the same release group (same quality and language) as the one before.

## Alpha 0.46.41 — 2026-11-14

- **Experimental: Auto-play best source**: Options > Experimental > Auto-play best source (off by default). With it on, Find sources plays the best working source straight away (1080p, then 720p, skipping torrents and other things that cannot play here). If that source fails, the next best is tried, and so on; when none work it tells you and goes back to On Demand. Picking a source by hand also falls back to the ones below it.

## Alpha 0.46.40 — 2026-11-14

- **Experimental: Stremio addons (first version)**: Options > Experimental. Turn it on, then Addons > Add an addon and type the link of a Stremio addon (it ends in manifest.json; stremio:// links work too). The app ships with no addons and recommends none. Addons can be turned on or off, moved up or down, tested and removed. On Demand's hold-OK menu gets **Find sources**: your addons are asked, with only the title's IMDb number, for streams, listed best first (1080p, then 720p). OK plays a direct web link or YouTube video. Torrents, usenet, archives and website links are shown greyed and never start. Only https addresses (http on your own network), adult-flagged addons are refused, and "Only before 2000" keeps it to what this app is about. Films need an addon with a film search to find their number. Not yet: addon catalogs in On Demand, auto-play, subtitles, special-header streams.

## Alpha 0.46.39 — 2026-11-14

- **The guide comes back where you left it**: press Back to go to the picture, then open the guide again, and it opens on the same channel, rows and time you had selected instead of jumping back to what is playing and scrolling the list. If you started something else, or it was more than ten minutes ago, it opens on what is playing as before.

## Alpha 0.46.38 — 2026-11-14

- **PLAYING marker made small**: the red tag on the programme you are watching took up most of a narrow guide cell and hid its title. It is now just a small red ▶ badge; the red outline and the channel marker stay.

## Alpha 0.46.37 — 2026-11-14

- **Start-up TV moves again, and shows the real tuning**: the last change drove the needle, knobs and picture from the page itself, which is frozen while the guides are being built, so on the TV nothing moved. The needle, knobs, static and pictures are back on their own animations (they keep going while the app is busy), and the real progress is added on top: a green bar fills along the scale and the label counts the channels that have finished (TUNING 7 / 16), with a flash of colour bars as each locks on.

## Alpha 0.46.36 — 2026-11-14

- **What's playing is marked in the guide**: the programme you are watching now carries a red PLAYING tag (like NOW in the channel schedule), and its channel has a red marker, so it stands out from everything else that is on right now.

## Alpha 0.46.35 — 2026-11-14

- **American Thomas blocked**: the "Model Series (US Restored)" upload (and the other US Thomas uploads: George Carlin, Ringo Starr US, US VHS, US CGI) were playing as the real Thomas and Friends. All ten are now hidden; the UK ones stay.

## Alpha 0.46.34 — 2026-11-14

- **Start-up TV follows the real tuning**: the needle on the little TV's scale now moves along as channels really finish loading, the knobs click round one step for each, the pictures are labelled with the numbers of channels that have actually loaded, and the colour bars flash as each one locks on (and stay when every channel is in). Before, it all just looped on a timer.

## Alpha 0.46.33 — 2026-11-14

- **No blue bar over the loading screen**: the channel/programme bar that flashes up when something starts no longer sits on top of the "please stand by" loading screen; the loading screen covers it.

## Alpha 0.46.32 — 2026-11-14

- **Realistic TV schedule is on by default**: new installs, and anyone who had never touched the setting, now get the real-week layout. If you had switched it off yourself it stays off. The guides rebuild once after the update.

## Alpha 0.46.31 — 2026-11-14

- **Clearer Options**: confusing settings now say what they do. *Video player* is now **Videos that won't play** (Automatic / Never / Always, and "rescued 5 videos so far" instead of "(5 files)"), *Buffer* is **Download ahead**, *Enhancements* is **Picture style**, *Real time EPG* is **Realistic TV schedule**, *Keep listings for* is **Shuffle guide every** and *EPG debug* is **Guide check (debug)**. The help line under each is rewritten in plain English.

## Alpha 0.46.30 — 2026-11-14

- **Channel schedule fixes**: OK on any programme in the schedule now plays it (a later one starts from the beginning, like the guide does); before, only what was on right now did anything. "Channel schedule" also moves up to sit straight under On Demand in the guide's hold-OK menu.

## Alpha 0.46.29 — 2026-11-14

- **Smoother On Demand**: the big backdrop behind a show is now decoded in the background before it is shown, so moving along the rows no longer stalls while a large picture loads.

## Alpha 0.46.28 — 2026-11-14

- **More American game shows blocked**: the MVG Productions Archive uploads (Joker's Wild, Sale of the Century, Big Jon's Price Is Right and Wheel of Fortune) are all US versions and were showing as the UK shows. All of them are now hidden.

## Alpha 0.46.27 — 2026-11-14

- **Back from On Demand goes to the TV guide**: it used to drop you on the picture when On Demand had been opened from the remote or the OSD. Now Back always takes you to the guide.

## Alpha 0.46.26 — 2026-11-14

- **YouTube picture in the guide's little TV**: videos played by the app's own player (all the YouTube ones, and some files) disappeared from the preview window when the guide opened, because that player draws behind the page. The picture now moves into the little TV and goes back to full screen when the guide closes. Needs the new app, not just a refresh.

## Alpha 0.46.25 — 2026-11-14

- **Channel schedule**: a full list of everything on a channel with its start time and length, like a real EPG. Open it from the guide's hold-OK menu (Channel schedule), from the new Schedule button on the OSD, or from Options > TV Guide. Left/Right change the day (yesterday to a week ahead), Channel +/- change channel, OK watches what is on or plays an earlier programme from its start. It uses the colours of whichever guide theme you have, and on the phone the rows are tappable.

## Alpha 0.46.24 — 2026-11-14

- **American Price Is Right blocked**: the US game show (hundreds of Barker-era episodes) was filling the TV. All of it is now hidden everywhere; Bruce's Price Is Right (the UK one) stays.

## Alpha 0.46.23 — 2026-11-14

- **Fake Thomas episode blocked**: a fan-made "A Very Evil Christmas" upload was playing as a real Thomas and Friends episode on Children's Christmas. That upload is now blocked everywhere.

## Alpha 0.46.22 — 2026-11-14

- **Not Seinfeld**: "Comedians in Cars Getting Coffee" was turning up on US Sitcoms as Seinfeld episodes. That upload is now blocked everywhere.

## Alpha 0.46.21 — 2026-11-14

- **Telly Addicts Mobile: On Demand on the remote.** A purple On Demand button at the top of the on-screen remote opens On Demand from the guide or while watching.

## Alpha 0.46.20 — 2026-11-14

- **Telly Addicts Mobile: move the remote button.** Drag the round button anywhere on the screen. The on-screen remote opens beside it, and the app remembers where you put it. A tap still opens and closes the remote.
- **A selected programme you can read**: a programme that runs in from the left edge of the guide now starts its words at the edge you can see, and tapping a programme that is mostly off the side scrolls it back into view.

## Alpha 0.46.19 — 2026-11-14

- **Telly Addicts Mobile: the guide now scrolls like a phone** (the TV app is unchanged). It follows your finger smoothly, up and down through the channels and sideways through the time line, and glides to rest when you let go. Scrolling no longer moves the highlight, so a tap picks what you touch.
- **Fixed overlapping**: the small TV window no longer sits over the time line and the first channel.
- **The bar over the picture can be touched**: tap its buttons (TV Guide, Play, Next, Restart, Info, On Demand, Options), tap or drag along the progress line to jump around, and tap anywhere else to close it. The buttons and text are bigger.
- In lists and menus, dragging now moves the way the list is dragged (finger up shows the next items).
- The remote button in the bottom right stays on every screen.

## Alpha 0.46.18 — 2026-11-14

- **Telly Addicts Mobile, better touch** (the TV app is unchanged):
  - Dragging up and down now scrolls the guide, a row at a time as you drag. Dragging sideways moves along the time line. The same drag scrolls lists and menus.
  - Press and hold on a programme selects it and opens its menu (Watch now, Watch from the start, On Demand, Options and so on).
  - The menus, On Demand menus and Options are much bigger for a phone. You can tap a menu row, an Options category, row or choice to use it, and tap outside a menu to close it.
  - Long menus scroll to keep the highlighted row in view.

## Alpha 0.46.17 — 2026-11-14

- **Telly Addicts Mobile gets touch controls** (the TV app is unchanged):
  - A round remote button, bottom right, opens an on-screen remote: arrows, OK, Back, Guide, Info (the hold-OK menu), Play, channel up/down, rewind/forward and the four colour buttons (the yellow one is Search). It works on every screen.
  - Swipe to move, tap for OK, press and hold for the hold-OK menu.
  - In the TV guide, tap a channel or programme to select it, and tap it again to watch it.
  - A much bigger guide on the phone: four channels at a time with large text.
  - The phone app stays in landscape for now.

## Alpha 0.46.16 — 2026-11-14

- **The Telly Addict Builder keeps working**: splitting the build into TV and Mobile moved the TV app's APK, which the Builder looks for. The TV build now also leaves its APK where the Builder expects it. The Builder installs the TV app only; the Mobile APK comes from the GitHub build for now.

## Alpha 0.46.15 — 2026-11-14

- **Two apps from one build**: each build now gives you `tellyaddicts-tv.apk` (the TV app, unchanged) and `tellyaddicts-mobile.apk` (called "Telly Addicts Mobile", for phones). They install side by side, keep separate data and have separate settings, so nothing done on the phone version can affect the TV. For now the mobile one is the same app; the touch controls and phone layout come next.

## Alpha 0.46.14 — 2026-11-14

- **Blocked shows really disappear now**: two wrong versions you reported (Mr and Mrs North, the American Wheel of Fortune) were already on the block list but kept playing, because the TV was still using lineups it had saved earlier. The saved lineups are now rebuilt whenever the block list changes, so a block takes effect straight away.
- Blocked the American Shining Time Station episodes that were showing as Thomas and Friends.

## Alpha 0.46.13 — 2026-11-14

- **Classic Blue looks livelier**: gradient channel tiles with rounded corners, the programme showing now glows brighter with a gold edge on every channel, and later programmes are darker so it is easy to see what is on right now.
- **Options > Guide theme fixed**: the preview of the theme now shows all three rows instead of being cut off, and the Options panel no longer spills its rows over the button hints at the bottom; it scrolls to follow the highlighted row.

## Alpha 0.46.12 — 2026-11-14

- **No second loading screen**: a programme that starts part-way through (like G.I. Joe) could show the loading screen, drop it, then show it again when the player jumped to the right spot. Each programme now gets its loading screen once.

## Alpha 0.46.11 — 2026-11-14

- **Options now leaves a trail in the debug log**: where it was opened from, how many button presses it handled, and whether it closed by itself. This is to pin down any further report of Options hanging.
- **Three more wrong matches blocked** from your reports and the log: Care Bears was playing the 2007 series, CITV had a 2018 CGI Thomas & Friends, and The Lion King (1994) was a recording of the stage musical.

## Alpha 0.46.10 — 2026-11-14

- **Options no longer hangs when opened from On Demand.** Opening Options from the On Demand hold-OK menu showed the Options screen, but the remote was still moving On Demand underneath it, so Options looked frozen until it closed itself. The remote now works Options, and Back returns to On Demand.

## Alpha 0.46.9 — 2026-11-14

- **Search in On Demand.** Press Yellow on the On Demand screen (or hold OK and choose Search), type part of a name on the on-screen keyboard and press Search. Every channel is searched, and the shows and films that match appear as a "Search" row at the top. Search again with the box empty (Clear, then Search) to remove the row.
- The on-screen keyboard has a Space key.

## Alpha 0.46.8 — 2026-11-14

- **Three wrong YouTube videos are out of Blind Date.** They were modern short dramas ("A Billionaire CEO hides her identity for a blind date…") that matched on the show's name. Videos like that are now left out.

## Alpha 0.46.7 — 2026-11-14

- **YouTube episodes no longer play behind a frozen picture.** Starting a YouTube episode (or anything else in the app's own player) straight after a normal programme left that programme's last frame stuck on screen, with the new one playing behind it. The old picture is now let go and hidden whenever the app's own player is showing.

## Alpha 0.46.6 — 2026-11-14

- **Films get backdrops and an artwork menu** (needs a TheTVDB key). Hold OK on a film in On Demand: Scrape artwork finds its backdrop on TheTVDB, Choose the right film lists the matches when it picked the wrong one, and Choose a poster / Choose a background list its pictures. Back to automatic forgets the choices. A film keeps the poster it came with unless you pick another.
- **Scan my artwork now covers films too**: with a key it looks up a backdrop for every film that has none, after the shows.
- The backdrop is used wherever a show's is: the loading screen, On Demand and the guide.

## Alpha 0.46.5 — 2026-11-14

- **The library is no longer downloaded on every start.** The app fetched the whole 10 MB library a few seconds after every launch, even when nothing had changed. It now keeps the copy on the TV with its revision and only downloads when the scraper publishes a new one. Saving it is also lighter (the text is stored as it came instead of being wrapped a second time).
- **VHS looks stop dropping frames at the start of every programme.** When two programmes in a row needed the blur taken off, the rest of the session starts without it instead of finding out again each time. Choosing a look in Options gives it a fresh try.

## Alpha 0.46.4 — 2026-11-14

- **Wrong matches from your reports are blocked.** The Comic Strip Presents (was playing a Get Smart episode), The Word (a Bible study talk on Music), Wheel of Fortune S02E06 (the American version) and Mr and Mrs (Mr and Mrs North, a 1950s American detective show) no longer play those files. Also out: three unrelated clips that Soaps had picked up for "Angels" (one of them repeated all day).

## Alpha 0.46.3 — 2026-11-14

- **Real time EPG no longer plays the same programme over and over.** Small channels (Christmas Movies, Kids Movies, Christmas Music, Children's Christmas, Games, Cooking and others) could show one film or episode back to back for hours, because a time slot with only one suitable programme just repeated it. Now nothing is shown twice running while there is anything else on the channel: when a slot has only the one that has just finished, it is filled with the channel's other programmes instead, and the filler never repeats the one that has just ended. In a test rebuild of every channel, the ones with back-to-back repeats dropped from 14 to 1.

## Alpha 0.46.2 — 2026-11-14

- **Scan my artwork** (Options > Artwork). OK looks up every show in the library that is missing a poster, a backdrop or its episode pictures: TheTVDB first when a key is entered, then TVmaze. It runs one show at a time with a progress bar ("37 of 168 · show name"), and OK again cancels it. Shows that already have everything are skipped, so a second scan is quick. It finishes with a summary of what it found, and writes each step to Options > Debug log. Shows whose episode guide the scraper publishes are left to the scraper. Films are not covered yet.

## Alpha 0.46.1 — 2026-11-14

- **Scrape artwork and the other On Demand menu choices now use TheTVDB too** (when a key is entered). Scrape artwork searches TheTVDB first and falls back to TVmaze when it has no match. Choose the right show lists TheTVDB's matches. Choose a poster and Choose a background list TheTVDB's pictures for a show picked from it. Each attempt is written to Options > Debug log (for example "TVDB scrape found … " or "TVDB scrape: no match for …"), so a scrape that finds nothing now says why.

## Alpha 0.46.0 — 2026-11-14

- **You can now see whether TheTVDB is working.** The TheTVDB key row in Options > Artwork shows a running count, such as "On · 12 found, 3 no match", and each lookup is written to Options > Debug log. Pressing Save (even with the same key) now checks the key and then looks up a test show, and says "TheTVDB is working" when it all comes back.

## Alpha 0.45.99 — 2026-11-14

- **TheTVDB for artwork and details.** There is a new **TheTVDB key** row in Options > Artwork. OK opens an on-screen keyboard (arrows to move, OK to type, Shift for capitals; the number keys on the remote type digits). Save checks the key with TheTVDB and says whether it was accepted.
- With a key, posters, backdrops, summaries, episode details and the cast on the Info screen come from TheTVDB first, and TVmaze fills in whatever TheTVDB has no match for. The scraper's own artwork list still comes before both. With no key, or a key TheTVDB will not accept, nothing changes. Clear the key to go back to TVmaze alone.
- Needs the new app build (it adds a network call for TheTVDB), so install this version rather than just reloading the page.

## Alpha 0.45.98 — 2026-11-14

- **Options is in the On Demand hold-OK menu.** Hold OK on a show and you can open Options without leaving On Demand. Films now get a small menu of their own: Info, Options and Hide this film.

## Alpha 0.45.97 — 2026-11-14

- **The start-up tuning screen no longer repeats a picture early on.** While only a few pictures had loaded, the same ones came round again and again. Until there are plenty, a gap now stays empty until a new picture arrives. Each load also starts afresh, so a picture is never shown twice in one load.

## Alpha 0.45.96 — 2026-11-14

- **Films now use their backdrop on the loading screen.** A film such as Dogma showed only its poster before it started, even when a backdrop was on file for it. The loading screen now looks the film up by title, so the backdrop is used when there is one, and the poster only when there isn't.

## Alpha 0.45.95 — 2026-11-14

- **The loading screen shows a poster only when a show has no backdrop.** Before a programme starts, the picture behind the channel name is the show's backdrop on its own. The poster used to sit on top of it as well.

## Alpha 0.45.94 — 2026-11-14

- **Options is back in the guide's hold-OK menu**, above Hide this show. The menu now has ten choices, so it shows eight at a time and scrolls with the highlight (arrows in the corner show there are more above or below).

## Alpha 0.45.93 — 2026-11-14

- **Back twice now brings up the quit question.** From the picture, the first Back opens the guide and a second one straight after (within about a second) asks whether to quit. Before, the guide the first Back opened swallowed the second one, so it only worked when nothing was playing.

## Alpha 0.45.92 — 2026-11-14

- **No more small gaps in the guide with Real time EPG on.** Programmes now simply follow one another in the ordered week; the short clips used to pad out start times are gone, so the guide has no tiny boxes between programmes. Start times drift a few minutes off the round marks instead.
- **Three wrong matches hidden:** a Budgie the Little Helicopter episode listed as Surprise Surprise, a Richard Scarry episode listed as Treasure Hunt, and a 1935 film listed as Mr and Mrs.

## Alpha 0.45.91 — 2026-11-14

- **Fixed: anything playing in the app's own player was skipped after about five seconds.** The check for "sound but no picture" counted frames, which the app's own player cannot report, so it always decided there was no picture and moved on to the next programme. It now takes a known picture size as a picture. This hit YouTube videos, and any file that had been handed to the backup player.

## Alpha 0.45.90 — 2026-11-14

- **Real time EPG (Options > TV Guide).** When on, every channel is laid out like a real week of television: short programmes in the morning and at lunchtime, half hours through the early evening, hour-long programmes and longer in prime time, films and long programmes on weekend afternoons and evenings, and Saturday and Sunday different from the weekdays. Children's channels get a school-day pattern (early morning, after school, a longer programme at teatime). Programmes start on a round five minutes, and a series plays in order, episode after episode, from one day to the next. Channels that already have a plan of their own (News, Saturday Night, Soaps, Drama, Video Shop) keep it. Turning it on or off rebuilds the guides. It shapes the week by how long each programme runs; showing each programme at its real slot needs a slot list from the scraper.

## Alpha 0.45.89 — 2026-11-14

- **Start-up pictures no longer repeat.** When the pictures flicking by on the tuning screen had all been shown once (more likely on a slow start, when new ones arrive slowly) it started over and could pick the one it had just shown, or one of the last few. It now skips the last six shown, and never picks the very last one again.

## Alpha 0.45.88 — 2026-11-13

- **YouTube through public Piped and Invidious servers.** The app no longer asks YouTube's own player directly. It asks several community-run Piped and Invidious servers at once and plays the first good stream (no adverts, no sign-in); the last server that worked is asked first next time. If none answer, the debug log lists why. These servers come and go, so expect some days when it is patchy. YouTube videos are on again (Options > Play > YouTube videos turns them off).
- The debug log now says which server and quality each YouTube video came from.

## Alpha 0.45.87 — 2026-11-13

- **YouTube is off by default for now.** On a first try, YouTube refused every lookup with a "sign in to confirm you're not a bot" check, so none of its videos played. They stay out of On Demand until that is sorted; Options > Play > YouTube videos turns them back on.
- **One failed YouTube video no longer skips down the list.** A refusal that hits every video is reported once, and only a video YouTube calls gone or private is left out.

## Alpha 0.45.86 — 2026-11-13

- **YouTube as a second source (trial).** Episodes the scraper found on YouTube (Telly Addicts, Big Break, Gladiators, Blind Date and more) now show in On Demand, from `data/yt.json`. They play through the app's own player with no adverts and no sign-in; the stream is looked up when you press play. Episodes with no season or number sit under "More from YouTube". Needs the TV app, not a browser.
- **Best copy first.** Where an episode exists more than once, the app now ranks the copies: archive.org first, then YouTube; a copy of the right running time beats one that is far off, and a copy that keeps adverts or is an .mkv ranks lower. The rest stay behind it: if the first will not play, the next is tried by itself, and "Try another version" now offers the YouTube copies too.
- **Options > Play > YouTube videos** turns the source off. A video that fails to play is left out for a day.
- If a YouTube video will not play, the debug log says why (YouTube changes this from time to time).

## Alpha 0.45.85 — 2026-11-13

- **No more empty Dragon Ball Z.** It had no videos but was still listed under Children's, so it showed as an empty show. Removed.

## Alpha 0.45.84 — 2026-11-13

- **Hide a show you don't want.** Both hold-OK menus now have "Hide this show" (or film). It goes from On Demand straight away and from the guide after Refresh listings. Options > TV Guide > Hidden shows brings them all back (OK twice).
- **Report a problem** in the guide menu writes the programme, show and file to the debug log, so a wrong video can be traced.
- **Menu tidy.** "Scrape this show" is now "Fix artwork & details", the Options shortcut is gone from the guide menu, and the On Demand menu gains Info.

## Alpha 0.45.83 — 2026-11-13

- **The hold-OK menus match Options.** The menu on a programme in the guide and the one on a show in On Demand now use the same navy panel, yellow highlight and two-line rows as Options, with a short line under each choice saying what it does.

## Alpha 0.45.82 — 2026-11-13

- **Options tidied up.** The screen behind Options no longer shows through. "Help & tools" is split into **Help** (What's new, About) and **Debug** (Live view, Debug log, EPG debug, Missing episodes). The one-item "Watch" category is gone: On Demand is now the first line under TV Guide, and Options opens there. The Live view address is shown large and green so it can be read from across the room. "Match the channel" has been taken out of the guide themes, so the theme only ever changes when you change it.

## Alpha 0.45.81 — 2026-11-13

- **The guide only changes theme when you change it.** Until a theme is chosen in Options, the guide is now Classic Blue (before, it was "Match the channel", which dressed the guide as the 70's, 80's or 90's whenever one of those channels was involved). "Match the channel" is still there in Options for anyone who wants it. If it was picked on purpose it stays picked.

## Alpha 0.45.80 — 2026-11-13

- **Hid two music uploads that had been matched to the BBC drama "Angels".** "Angels in Heat" is a band: the items are live concert recordings ("Live from The Freight") whose names happened to contain "Angels". They are hidden until the scraper drops them.

## Alpha 0.45.79 — 2026-11-13

- **One Poirot, not two, on each channel.** The library names it both "Poirot" and "Agatha Christies Poirot", and On Demand listed each as a separate show with the same episodes (and one of them was missing an episode the other had). They are now one show, "Agatha Christie's Poirot", on every channel.

## Alpha 0.45.78 — 2026-11-13

- **The guide no longer flashes through its themes.** With the theme on "Match the channel", scrolling down the guide changed the whole screen's look each time the cursor passed the 70's, 80's or 90's channel. It now follows the channel you are watching, and stays put while you browse.

## Alpha 0.45.77 — 2026-11-13

- **Live view now reports performance.** While it is switched on, the page's text includes how long the screen takes to answer each button press (median, 90th percentile and worst, for the guide, On Demand and Options separately) and how many stalls over 50 ms there have been in the last five minutes. It only measures while Live view is on.

## Alpha 0.45.76 — 2026-11-13

- **Faster start-up.** Working out which channel a programme belongs on (the genre check, and routing the library to channels) searched every programme's name against thousands of known show names, one by one. It now looks each run of words up in a table. The results are identical (checked against all 877,000 genre checks and the whole routed library) but the genre check is about 6 times quicker and the routing about twice as quick. In a test the guide appeared after 3.1 seconds instead of 5.4. A slow TV will gain more in seconds, and this is also the work behind Refresh EPG.

## Alpha 0.45.75 — 2026-11-13

- **Hid two home-video uploads on The Video Shop** ("1992 Video Shop, Ted's Books, Adams Caining, Magic Mt" and "1993 The Video Shop 128 W Mission St"). They are not films, they only have "Video Shop" in their names.

## Alpha 0.45.74 — 2026-11-13

- **Hid a fake "Sonic Underground" upload.** The item "Tamers12345 Sonic Underground All Episodes (In Order)" is a fan-made collection with invented episode titles ("…A Tragic Death On Christmas"), not the cartoon. It is hidden on every channel until the scraper drops it.

## Alpha 0.45.73 — 2026-11-13

- **Smoother navigation while the app is still setting up.** Pressing buttons in the guide was already instant, but for the first minute after start-up the app was quietly building each channel's On Demand list in the background, and the big channels (BBC, ITV, Music, CITV) each froze the screen for a moment. That work is now done in tiny slices, and it waits while you are pressing buttons. In a test the number of freezes over 50 ms in the first 40 seconds went from 13 to 1.

## Alpha 0.45.72 — 2026-11-13

- **Live view (debug).** Options > Tools > Live view (debug), off until switched on and off again each time the app starts. When on it shows an address with a four-digit code; open it in a browser on the same Wi-Fi to see what the TV is showing (updating a few times a second, including video), press the remote's buttons from the page or the keyboard's arrows, and read the app's current screen, programme and recent debug log. It only sends a picture, text and button presses; nothing on the page can run code in the app. This one changes the Android app itself, so it needs a full build.

## Alpha 0.45.71 — 2026-11-13

- **Start-up TV never repeats a picture.** Each background is shown once per start-up, picked at random from the whole art list. More are fetched in the background as they get used up, so the TV only starts over if it has genuinely shown every one.

## Alpha 0.45.70 — 2026-11-13

- **Soaps can have a year as the season.** Episode codes such as `S1988E56` are now read everywhere (the guide, On Demand, next episode, link matching); before, only one or two digits were accepted for the season, so they would not have been recognised. In On Demand such a season is shown as just "1988".

## Alpha 0.45.69 — 2026-11-13

- **Quieter tuning hiss.** The static heard while a channel tunes in is now well under half as loud.
- **Start-up TV shows backgrounds, not posters.** Its pictures are now the shows' wide backgrounds; a poster is only used for a show that has no background, or until the first backgrounds have loaded.

## Alpha 0.45.68 — 2026-11-13

- **The start-up TV keeps tuning until the guide is ready.** It used to freeze on static while the app was busy building the guides, because the picture changes and the knobs were driven by the same thread that was doing the building. Now everything that moves (the static, twelve pictures taking turns, the turning knobs, the channel number and the occasional flash of colour bars) is a pure animation that carries on whatever the app is doing. Each time a picture comes round again it is a different show or film.

## Alpha 0.45.67 — 2026-11-13

- **YouTube Poop remixes are gone from Disney.** Three uploads called "Donald Duck Comedy vs ..." (fan-made "ytp" remixes with crude filenames) had been filed under Donald Duck on the Disney channel and its guide, and in On Demand. Anything with "ytp", "YouTube Poop" or "Donald Duck Comedy vs" in its name is now blocked everywhere, and those three items are hidden by name.

## Alpha 0.45.66 — 2026-11-13

- **No more block sticking out of the guide.** A programme that starts just before the right edge of the guide (a few minutes of a two-hour film, say) was drawn wider than its real length because of its padding, so it poked out past the grid as a yellow or blue stub. Slivers like this now have no padding and stay inside the grid.

## Alpha 0.45.65 — 2026-11-13

- **"Auto EPG (experimental)" is gone from Options > TV Guide.** The switch was already unused since Auto EPG became the only guide, but its empty row was still left on the page; it has been removed.

## Alpha 0.45.64 — 2026-11-13

- **A Santa hat on the guide clock.** A little 16-bit Santa hat sits centred on the clock in the TV guide while Seasonal effects is on and Christmas is on (1 November to 6 January), on every guide theme. It goes with the snow: Seasonal effects set to Off removes both.

## Alpha 0.45.63 — 2026-11-13

- **The snow falls again.** In the last two versions it drifted upwards from the bottom; it now falls from the top of the screen as intended.

## Alpha 0.45.62 — 2026-11-13

- **Snow falls at more varied speeds.** Each of the three depth layers is now two sheets of flakes falling at slightly different speeds (and swaying at different paces), so the snow no longer looks like it moves as one block. The number of flakes is unchanged.

## Alpha 0.45.61 — 2026-11-13

- **Smoother snow.** The snow used to be redrawn 15 times a second and flakes could only move in whole steps, which looked jerky. Each layer of flakes is now painted once and slid down by the graphics chip at the screen's own refresh rate, with a gentle sway on top, so it moves smoothly and costs the TV almost no work. Still pixel-art, and it still holds still while you scroll the guide.

## Alpha 0.45.60 — 2026-11-13

- **Seasonal effects: Christmas snow on the guide.** A light pixel-art snowfall and snowdrifts drawn over the TV guide from 1 November to 6 January. It cannot be focused and does not touch the remote. It runs at about 15 frames a second, holds still while the guide is being scrolled, and keeps the drifts off the last row of programmes. Options > TV Guide > Seasonal effects: Auto (follows the date) or Off.

## Alpha 0.45.59 — 2026-11-13

- **New channel: Christmas Movies (18).** Christmas films and specials from 1970 to 1999 (Home Alone, Scrooged, The Snowman, The Muppet Christmas Carol and the rest of a 125-title list in `tools/christmas-movies.json`). It stays hidden until the scraper has found some of them, then appears by itself and also shows in On Demand as a film row. The channels after it moved up one number; the Adverts channel is now 31.

## Alpha 0.45.58 — 2026-11-13

- **The old TV is back on the start-up screen.** It no longer reports each channel loading (no channel names, counts or progress bars). Instead the set just tunes around: static, then a show's picture or a film's poster, the knobs turning and the channel number changing with each one, with a flash of colour bars now and then, until the guide is ready. This replaces the full-screen picture version from 0.45.56.

## Alpha 0.45.57 — 2026-11-13

- **The Addams Family with Russian audio is hidden.** The two big uploads (season 1 and season 2) have Russian as the first sound track and English second, so they played in Russian. They no longer appear; the few single English episodes stay.

## Alpha 0.45.56 — 2026-11-13

- **A new start-up screen.** The old TV set that showed each channel loading is gone. Now shows and films tune in one after another behind the logo, full screen, each arriving with a flick of static and a slow zoom, with "Tuning in to the archives..." and a gentle moving bar until the guide is ready. It no longer reports each channel as it loads. Pictures come from the artwork already saved on the TV (shows' backdrops, plus posters of films seen before), so the very first start after installing may show only the logo for a moment.

## Alpha 0.45.55 — 2026-11-13

- **The exit menu no longer pops up by accident.** Back used to count towards quitting even when it was only closing something: pressing Back to close the guide, the on-screen bar, Options or a panel and then once more quickly opened the exit menu. Now only Backs pressed on the plain picture count, so you must press Back twice in a row while just watching (or in the guide with nothing playing).

## Alpha 0.45.54 — 2026-11-13

- **Clear logos now show on a show's page as well.** The scraper's clear logos (published in art.json from today) replace the plain title on On Demand. They were only picked up on the home rows after the highlight rested on a show, so going straight onto a show page, or opening On Demand on what is playing, never loaded them. The show page now looks them up itself.

## Alpha 0.45.53 — 2026-11-13

- **Japanese-language Sailor Moon is gone.** The 1992 1080p upload and the Japanese live-action series are hidden everywhere; the English-dubbed uploads (DIC and Cloverway) stay.

## Alpha 0.45.52 — 2026-11-13

- **Auto EPG is now the only guide.** Every channel is built from the scraper's library, so the Auto EPG switch has gone from Options > Guide. A channel the library has nothing for still falls back to its hand-picked list, so none goes empty. The first start after updating builds the guides afresh.

## Alpha 0.45.51 — 2026-11-13

- **Adverts are just On or Off.** The Options setting no longer asks for 1970s, 1980s or 1990s: each break now picks adverts from the year of the programme you are watching (or the middle of the decade on a 70s, 80s or 90s channel), falling back to the same decade, then any. Anyone who had Off keeps Off; everyone else is now On.

## Alpha 0.45.50 — 2026-11-13

- **Skip adverts.** While an advert break is playing, open the on-screen bar and a new **Skip adverts** button appears next to Pause. Press OK on it (or the Next key on the remote) and the break ends and the next programme starts straight away. It only appears during a break, and not on the Adverts channel, which is all adverts.

## Alpha 0.45.49 — 2026-11-13

- **The foreign-language "The Goonies" is gone.** That archive.org copy of The Goonies (1985) turned out not to be the English film, so it no longer shows on the Kids Movies channel, the guide or On Demand. A single hidden-items list in the app now makes it easy to drop any other wrong copy the same way.

## Alpha 0.45.48 — 2026-11-13

- **On Demand moves smoothly.** The highlighted poster now grows and its white outline fades in instead of snapping. Moving left or right slides the posters across by one place, and moving down the episode list slides the episodes up. The big title, details and background fade into the next show rather than cutting, and the episode and season highlights fade between rows. The slides get quicker while you hold a button so they keep up. Nothing else changed in how it works.

## Alpha 0.45.47 — 2026-11-13

- **Smoother browsing on the On Demand home screen.** Moving along a row or between channels no longer rebuilds the posters from scratch each time: every poster is built once and reused, so the TV doesn't have to decode the pictures again on every press. The list of rows is also worked out once per key press instead of several times.

## Alpha 0.45.46 — 2026-11-13

- **On Demand loads only as long as it has to.** Opening it now builds just the channel you are on (or the show that is playing) and nothing else, so the loading screen goes away as soon as that one is ready. The other channels are built in the background afterwards, nearest first, instead of competing with it. If the lists were already built in the background after start-up, there is no loading screen at all.

## Alpha 0.45.45 — 2026-11-13

- **No more half-empty On Demand while it loads.** If the lists are not ready when you open On Demand, you now get a plain loading screen (spinner, "Getting your shows ready...") that goes away the moment the first row is ready, instead of a page of "Loading..." text. Opening straight onto the show that is playing waits behind it too, so you never see the home screen flash first. A row further down that is still loading shows blank poster blocks, not text. The background build of the lists now starts four seconds after start-up instead of twenty, so it is usually ready before you open it.

## Alpha 0.45.44 — 2026-11-13

- **On Demand: the highlighted row is always the top one.** Moving down to the second row used to leave its posters half off the bottom of the screen, so the highlight was cut off. Now the row you move onto slides up to the top and the next one peeks below it.

## Alpha 0.45.43 — 2026-11-13

- **Clear logos in On Demand.** When the scraper's `art.json` gives a show a logo (`"l"`: the address of a transparent title picture), On Demand shows it instead of the plain title, on the home banner and on the show page. Until the picture has loaded, and for shows without one, the text title stays. Nothing changes until the scraper publishes logos.

## Alpha 0.45.42 — 2026-11-13

- **On Demand posters fill the row.** They are a little wider (and taller), so the seventh poster ends at the right edge instead of leaving a gap. The highlighted one still grows without touching its neighbours.

## Alpha 0.45.41 — 2026-11-13

- **On Demand redesign.**
  - **Opens faster.** Every channel's On Demand list is now built quietly in the background a little after start-up (one at a time, only when nothing else is loading), so opening On Demand finds them ready instead of building them while you wait.
  - **Continue watching.** A new first row with the shows you were part-way through, with a progress bar on each poster. The show page's button says **Resume** and starts where you stopped (not if you left in the first 30 seconds or the last minute). A show drops out when you reach its last episode.
  - **Bigger posters.** Seven across instead of nine, with the channel shown as a tag above the title.
  - **Show page.** The seasons are a list down the left (up and down change season), the episodes sit beside it with their big pictures. Left goes onto the seasons, right comes back to the episodes. This replaces left/right changing season from 0.45.37.

## Alpha 0.45.40 — 2026-11-13

- **ThunderCats** episodes from the 2011 remake (a Portuguese-dubbed upload) are left out, and so is anything whose file or item name says it is dubbed or foreign-language (Portuguese, Spanish, Hindi, Korean, German "Staffel", French "saison"). That also removes the Korean drama "Taxi Driver" that was turning up on Christmas TV.

## Alpha 0.45.39 — 2026-11-13

- **Christmas adverts.** The scraper's catalogue now flags 121 Christmas adverts (about 72 minutes: 5 from the 70s, 32 from the 80s, 84 from the 90s). The four Christmas channels (Christmas TV, Noel, Kids Christmas, Christmas Music) play those in their breaks, topped up with their usual kind when an era has few. Every other channel, and the Adverts channel, leaves them out until December, when they join every break.

## Alpha 0.45.38 — 2026-11-12

- **Donkey Kong Country** episodes that were really the "Super Beard Bros." game-play videos are left out (the cartoon stays). Other YouTube game-play series (Game Grumps, Achievement Hunter, Yogscast, "Let's Play") are turned away from every channel the same way.

## Alpha 0.45.37 — 2026-11-12

- **On Demand: left and right change season** while you are in the episode list (they already did on the season strip). The episode pictures are 50% bigger, so three episodes show at a time instead of four.

## Alpha 0.45.36 — 2026-11-12

- **No colour-button bar at the bottom of the guide, on every theme.** The grid now shows seven channels instead of six. The coloured remote buttons still work (red Now, green Later, yellow Earlier, blue Watch).

## Alpha 0.45.35 — 2026-11-12

- **Long programme names in the Teletext, 1980s and Radio Times guides.** The big title above the grid was too large for those fonts, so a long name wrapped and its second line was cut off. Smaller title size in those three themes, so two lines fit.

## Alpha 0.45.34 — 2026-11-12

- **Guide themes tidied.** Channel names fit in the guide (they were cut off), programme names no longer run into the line below, the arrow on a programme that carries on past the edge no longer sits on top of its title, and the 90s and Teletext colour-button row no longer touches the bottom channel. The same spacing fix applies to Classic Blue.

## Alpha 0.45.33 — 2026-11-12

- **The Adverts channel is rebuilt and moved to the end.** It no longer searches archive.org for random compilations. It is now a run of commercial breaks, each filled from the checked advert catalogue (UK adverts only, nothing after 1999) and following the Adverts option in the OSD: All, 70s, 80s or 90s. With the option on Off the channel still plays, from every era. Drink and gambling adverts only come on after 9pm. It is now channel 30, so the channels that were after it (ITV and up) are each one number lower.

## Alpha 0.45.32 — 2026-11-12

- **Guide themes.** Options > TV Guide > Guide theme: Classic Blue, Teletext, Radio Times (print), 1970s, 1980s and 1990s, with a live preview of each as you flick through. "Match the channel" (the default) gives the 70s, 80s and 90s channels a guide from their own decade and keeps Classic Blue everywhere else. The fancy fonts load from the internet; offline a theme falls back to a plain system font.

## Alpha 0.45.31 — 2026-11-12

- **Mr. Bean is the sitcom again.** The 134 episodes of the 2002 cartoon (Mr. Bean: The Animated Series) that the library filed under Mr. Bean are left out; the live-action episodes and specials stay.

## Alpha 0.45.30 — 2026-11-12

- **Episodes filed under the wrong show are dropped.** When the file clearly belongs to a different show and only the episode's title matches (Mobile Suit Gundam Wing's "Eternal Flame of the Shooting Stars" listed as Shooting Stars; Community's "Advanced Dungeons & Dragons"; Sooty & Co's "Surprise Surprise" and "Blind Date"), it no longer appears on any channel or On Demand. Checked against the whole library: 18 episodes, all wrong.

## Alpha 0.45.29 — 2026-11-12

- **Video game playthroughs are kept off the channels.** The Kids Movies channel was showing a Lego Star Wars PS3 playthrough as the 1977 film, and the Disney channel had a run of NES/SNES/Mega Drive "Longplay" videos. Anything titled as a longplay, playthrough, walkthrough, gameplay or with a console tag like [PS3] now stays off every channel except Video Games (and On Demand).

## Alpha 0.45.28 — 2026-11-12

- Fixes the build again: the backup player's libraries need the app compiled against Android 35 (it still runs on the same TVs as before). Nothing else changed.

## Alpha 0.45.27 — 2026-11-12

- Fixes the build of 0.45.26: the backup player's libraries need AndroidX switched on in the project settings. Nothing else changed.

## Alpha 0.45.26 — 2026-11-12

- **Backup video player.** Files the web view's player can't handle (AC3/E-AC3/DTS/TrueHD sound, some MKVs) are now handed to the app's own player (Media3 ExoPlayer with FFmpeg audio decoders), which picks up from the same spot. New **Options > Playback > Video player**: **Auto** (default: the normal player first, the backup only for a file with no sound or that won't load, and that file is remembered), **Standard only**, or **Always backup**. The VHS and Smart ratio looks don't apply to the backup player, and while the guide is open its mini-TV shows black. Needs this version of the app (a first build that adds libraries, so it's a bigger download). The FFmpeg decoders are GPL-3.0; see the README.

## Alpha 0.45.25 — 2026-11-12

- **Adverts now come from the scraper's checked catalogue** (1,680 adverts, 1975-1999, each with a verified year, brand, category and length) instead of searching archive.org while the app runs. Kids channels get toys, sweets and food; daytime gets household, food and shops; games and music channels get their own; prime time takes everything. Drink, tobacco and gambling adverts only run on prime-time channels after 9pm. The old searching is kept only as a fallback if the catalogue cannot be loaded.

## Alpha 0.45.24 — 2026-11-12

- **Advert breaks reworked.** Breaks are now listed inside the programme's time in the guide (three minutes after a prime-time programme, a minute and a half on kids channels), so the guide stays right to the minute. A break is a time budget filled with adverts, not a fixed count. There are no breaks on the film channels (Video Shop, Kids Movies, Disney), after films, or after anything shorter than 15 minutes.
- **Adverts follow the programme.** A break aims for the year of what just played (the episode's air date, or the middle of a decade channel's decade), then the same decade. Adverts are not repeated within a couple of dozen breaks. Drink, tobacco and gambling adverts stay out of kids and daytime breaks and before 9pm.
- **Nothing after 1999, and no guessing.** Adverts with no year are no longer played unless the archive's own date puts them in 1970-1999 or they are hand-picked. Turning adverts on or off rebuilds the guide.
- Spec for a checked advert catalogue from the scraper: `tools/adverts-contract.md`.

## Alpha 0.45.23 — 2026-11-12

- **Less background work.** The loading-screen static kept redrawing nine times a second for as long as the app was open, and the start-up check kept waking four times a second; both now stop once the first channel is playing.

## Alpha 0.45.22 — 2026-11-12

- **70's, 80's and 90's TV channels are back.** They are built from the library, but the app only used the library for a channel whose published revision matched, and the scraper's index lists none for 80's and 90's (and a stale one for 70's), so all three came up empty and hid themselves. They now always take what the library routes to them.

## Alpha 0.45.21 — 2026-11-12

- **Options from the guide.** The long-press menu on a programme in the TV guide now ends with Options, which closes the guide and opens the Options menu.

## Alpha 0.45.20 — 2026-11-12

- **TV Archive is the On This Day channel again.** Daytime is now the BBC Archive On This Day clips, with the news at one, six and ten. The BBC News 24 recordings (which made up three quarters of the channel, with titles like "145D5B6D-Business-Briefing") are cut to one of each programme under a clean name, and anything dated is still kept only if it aired on today's date.

## Alpha 0.45.19 — 2026-11-12

- **EPG debug can be opened from a browser, like the debug log.** The page now shows an address to open from a phone or computer on the same Wi-Fi, with the report for every channel at once: problems first, then each channel's next 24 hours.

## Alpha 0.45.18 — 2026-11-12

- **Options redesigned as two panes.** A category list down the left (Watch, Picture, TV Guide, Artwork, Playback, Help & tools) and the chosen category's settings on the right. Up and Down choose a category, Right or OK goes in, Back returns to the list. A highlighted setting shows all its choices as buttons (Guide length: 24 hours, 48 hours, 1 week, 1 month) so you can see them without cycling, and Left and Right change it. EPG debug now sits under Help & tools.

## Alpha 0.45.17 — 2026-11-12

- **No more three of the same show in a row.** The running order now mixes shows so the same one does not come round again straight away, and on the timetable channels (Saturday Night TV and the others) a programme that has already been on today is passed over for another. This fixes Noel's House Party playing three times in a row.
- **EPG debug (Options > EPG debug).** Shows how each channel's guide was built and what it will show for the next 24 hours, and flags problems such as the same show three times in a row, repeats within the day, or one show taking over. Left and right change channel.

## Alpha 0.45.16 — 2026-11-12

- **The guide length now starts at 24 hours**, so a fresh install starts up quickly. Choose a longer one in Options > Guide length.

## Alpha 0.45.15 — 2026-11-12

- **Guide length option (Options > Guide length): 24 hours, 48 hours, 1 week or 1 month.** It sets how much airtime each channel's guide covers before it repeats. For the everyday channels the app picks a varied mix of programmes (one from each show in turn, so no show takes over) from what the channel's rules already allow. Soaps, Saturday Night TV, The Video Shop, TV Archive and Drama, which follow a clock timetable, now lay out each day (or week) afresh instead of repeating the same 24 hours, for as many days as you choose. The default is 24 hours. On Demand is not affected and still lists everything.

## Alpha 0.45.14 — 2026-11-12

- **Ordinary channels only take episodes tracked by season and episode.** The library's dated or numbered videos (Top of the Pops, soap episodes, news, cartoon shorts and the like) no longer fill the drama, comedy, kids, decade and other everyday channels. They stay on the channels built for them (Soaps, Music, MTV, TV Archive, Disney, I'm Off School) and on the Christmas channels. Films and songs are unaffected.

## Alpha 0.45.13 — 2026-11-12

- **Files that play with no sound are noticed.** Some .mkv files carry audio this TV cannot decode, so the picture plays in silence. The app now checks a few seconds in; on the TV it skips to the next programme and leaves that file out next time, and in On Demand it tells you to use Try another version. The debug log records "NO SOUND" with the file.

## Alpha 0.45.12 — 2026-11-12

- **The missing episodes report is now a proper import file.** It starts with `format: "telly-addicts-missing"` and a version number, and each show carries TVmaze's id when it is known, so the scraper can load it and go and find what is missing.

## Alpha 0.45.11 — 2026-11-12

- **Every film in The Video Shop and Kids Movies no longer shows the same wrong picture.** When the library could not load, the background artwork search looked up the channel names ("The Video Shop", "Kids Movies") as if they were TV shows, found an unrelated programme, and gave its picture to every film. Channel names are no longer looked up, and films without their own poster show a plain card with the title.

## Alpha 0.45.10 — 2026-11-12

- **The show library downloads again, which fixes missing film posters, wrong lengths and shows listed as raw file names.** The library file had grown just past the size the app would accept (by under a kilobyte), so every TV rejected it and fell back to old, thin data: no posters or details on films, every video listed as 45 minutes, and shows like Poirot under "Other videos". The limit is now far higher.
- **On Demand opens while a film is playing.** It used to jump to the film and start it again straight away, so it looked as if On Demand would not open. It now opens on that film's poster.

## Alpha 0.45.9 — 2026-11-12

- **More pictures flick through the start-up TV while it tunes.** The pictures no longer wait for the whole show library to download: the app uses the artwork it already has saved (or asks for the artwork list on its own), so about two dozen show pictures are ready within a second or two.

## Alpha 0.45.8 — 2026-11-12

- **"Please stand by" text keeps clear of the TV picture.** The text column now starts further right and a long "Coming up" title wraps onto a second line instead of running under the TV.

## Alpha 0.45.7 — 2026-11-12

- **"Please stand by" no longer runs under the programme banner.** The Telly Addicts logo and the text beneath it sit higher, so "This channel is loading" is no longer cut off.

## Alpha 0.45.6 — 2026-11-12

- **The show library now downloads reliably on slow connections.** The big library file (episode names, seasons, codes) was timing out on some TVs, so shows like Agatha Christie's Poirot appeared as raw file names under "Other videos". The app now waits longer, tries three times, and keeps a copy on the TV to fall back on.

## Alpha 0.45.5 — 2026-11-12

- **Episodes with dotted file names are sorted into their seasons.** Files named like `Show.S01E01.1080p.BluRay.mkv` were landing under "Other videos" because the app could not read the episode code out of the dots. It now uses the library's own episode code when the file name cannot be read.

## Alpha 0.45.4 — 2026-11-12

- **Films in On Demand are listed one by one.** Kids Movies and The Video Shop showed a single card holding every film. Each film is now its own card in the row, like a TV show, and OK on one plays it straight away.

## Alpha 0.45.3 — 2026-11-12

- **On Demand from the guide menu goes straight to the show.** It could land on a different show because the highlighted channel was followed by row number, and the rows shift as each channel's list loads. It is now followed by channel.
- **Leaving On Demand puts you back where you were in the guide.** The channel, the time and the programme you held OK on are still selected.

## Alpha 0.45.2 — 2026-11-12

- **On Demand ignores certificates.** Kids Movies and The Video Shop were showing almost nothing because On Demand hid films by certificate and time of day. It now lists every film that is stored, on both channels. The guide's schedule still follows the certificate rules.

## Alpha 0.45.1 — 2026-11-12

- **Decade channels use a show's end year.** An episode with no air date is only placed in a decade if its show also ended in that decade, when the library says when it ended.

## Alpha 0.45 — 2026-11-12

- **Missing artwork is found in the background.** A minute after the channels have loaded, the app quietly looks up any show that has no picture or backdrop and keeps what it finds with the rest of the artwork. It goes one show at a time, slowly, pauses while On Demand is open, stops after a run of failures, and once finished does not run again until the channels are rebuilt (Options > Refresh EPG) or the library changes.

## Alpha 0.44 — 2026-11-12

- **Decade channels: 70's TV, 80's TV (29) and 90's TV (30).** Each plays only programmes and films from its own decade, taken from the whole library whatever the genre, instead of a hand-picked list. An episode with an air date counts as that year; one without goes by when its show began, and is left out if the show has dated episodes in a later decade. 70s TV is now called 70's TV.

## Alpha 0.43 — 2026-11-12

- **New guide menu entries.** Hold OK on a programme and you now get **Stream next episode** (plays the episode after it and carries on through the show), **Try another version** (plays a different stored copy of that episode or film; press again for the next copy) and **Scrape this show** (looks the show up again, pins the match, and re-sorts its stored files into seasons and episodes). Next showing and Stream link are gone.

## Alpha 0.42 — 2026-11-12

- **Cast on the Info screen.** A row of round photos with each actor's name and character, from TVmaze for programmes and from the film details for films (films show a cast once the film data carries one). The debugging lines that used to sit at the bottom of the Info screen are gone.

## Alpha 0.41 — 2026-11-12

- **A scrubber instead of the 30-second buttons.** The rewind and fast-forward buttons are gone from the OK bar. Press Left or Right while watching (or the remote's rewind / fast-forward keys) and the progress bar becomes a scrubber: a tap moves 10 seconds, holding winds faster the longer you hold, and the picture jumps when you let go. Down reaches the buttons, Up comes back to the bar.

## Alpha 0.40 — 2026-11-12

- **Hold OK on a programme in the guide for a menu.** It offers On Demand (opens that show's page), Watch now, Watch from the start, Info (details for that programme without leaving the guide), Next showing (jumps the guide to the next time the same show is on that channel) and the stream link.

## Alpha 0.39.2 — 2026-11-12

- **The blue button no longer opens On Demand.** It is back to Watch in the guide and does nothing while watching. On Demand is still reached with the On Demand button, Menu, or Left from what is on now.

## Alpha 0.39.1 — 2026-11-12

- **Start-up waits for the whole guide.** The TV stays on the tuning screen until every channel has loaded (up to 30 seconds on a slow connection), so the guide opens complete instead of appearing and then pausing while channels fill in.

## Alpha 0.39 — 2026-11-12

- **New start-up screen.** The logo sits on top with a retro TV in the middle that tunes in your channels: static, show pictures flicking up as it hunts, colour bars when a channel locks in, and the name of each channel under the set.

## Alpha 0.38.2 — 2026-11-12

- **Options menu: less work on every key press.** Only the rows that changed are redrawn, and the size of saved artwork is added up only if you stop on that row, not as you scroll past it.

## Alpha 0.38.1 — 2026-11-12

- **The options menu is quick again.** Each key press was adding up the size of everything saved (to show it next to Clear saved artwork), which meant reading hundreds of saved files every time. The total is now worked out once, a moment after the options open, and after a clear.

## Alpha 0.38 — 2026-11-11

- **Channel lists, episode guides and artwork answers are now saved as files,** not in the page's small storage. The page's storage holds about 5 million characters, which 28 channels filled; files have no such limit and load faster. Your settings and any artwork you picked stay where they were. The first start after updating rebuilds the lists once (the old copies are cleared), so expect it to be a little slower that once.

## Alpha 0.37 — 2026-11-11

- **The app's memory no longer fills up.** With 28 channels the saved channel lists were using nearly all the space a TV app is allowed, so the newest channels could fail to save and be rebuilt from scratch on every start. Each saved list is now capped at 800 programmes (still weeks of viewing), and when a list will not fit the oldest artwork and episode-guide copies are cleared to make room, since those are fetched again when needed.
- **US Sitcoms is live.** M*A*S*H, Roseanne, The Golden Girls, Home Improvement, Murphy Brown, Everybody Loves Raymond and about a dozen more, from the scraper's new list.

## Alpha 0.36.1 — 2026-11-11

- **Bigger On Demand posters that fill the width.** Nine posters now span the whole row, about 40% larger than before, and both rows still fit with nothing cut off. The title block is more compact to make room.

## Alpha 0.36 — 2026-11-11

- **The guide goes round.** Pressing Up on the first channel now takes you to the last one, and Down on the last goes back to the first. The On Demand button is still reached with Left from what is on now.

## Alpha 0.35.1 — 2026-11-11

- **Episode pictures load faster.** The scraper's episode guides (now published for 431 shows) point at TVmaze's full-size stills, which a TV is slow to decode. The app asks for the medium size, which is plenty for the thumbnail next to each episode.

## Alpha 0.35 — 2026-11-11

- **VHS and VHS 2 look after themselves on heavy files.** If the TV is dropping more than a fifth of the frames, which is what makes the picture drift out of sync with the sound, only the slight blur is taken off. The scan lines, colour and tint stay. The next programme starts with the full look again, and the debug log notes which file caused it ("VIDEO EFFECT lightened"). Files that play fine look exactly as before.

## Alpha 0.34.1 — 2026-11-11

- **Smart aspect ratio taken out of the options for now.** It wasn't working properly. Anyone who had it selected goes back to Auto.

## Alpha 0.34 — 2026-11-11

- **New channel: US Sitcoms (28).** Friends, Frasier, Everybody Loves Raymond, Seinfeld, Cheers, Roseanne, The Fresh Prince and the rest of the American sitcoms up to 1999. It stays out of the guide until the scraper has found some of them on archive.org.

## Alpha 0.33 — 2026-11-11

- **New channel: Entertainment (27).** A mix of the best of everything from any network: light entertainment (Generation Game, Little and Large, Benny Hill), panel and Friday-night shows (Whose Line, TFI Friday, The Word), sketch and satire (Spitting Image, Harry Enfield, Not the Nine O'Clock News), sitcoms (Father Ted, Men Behaving Badly, Ab Fab) and cult drama (Robin of Sherwood, Tales of the Unexpected, Blake's 7). Its shows stay on their own channels too.

## Alpha 0.32.1 — 2026-11-11

- **Episodes with no picture of their own show the show's artwork** instead of a flat coloured box. A real still still wins when there is one (from the scraper's episode guide or TVmaze); one upload holding many episodes, like Ready Steady Cook, used to have none.

## Alpha 0.32 — 2026-11-11

- **On Demand fits the screen.** The posters are smaller and the title block is tighter, so both rows show in full with nothing cut off at the bottom and the OK Open button no longer sits on a row title.
- **On Demand is quicker.** Moving left and right along a row now only moves the highlight instead of rebuilding every poster, a picture that has been found is remembered, and the big background waits until you stop moving before it loads.
- **Missing episodes report** (Options > Missing episodes report). Checks every show on the TV against its episode guide (the scraper's, else TVmaze's), counting only episodes aired by 1999. It lists the seasons with nothing on the TV and the episodes missing inside seasons that are there, and puts the whole report on the home network as text to copy and send to the scraper. The guides it reads are kept, so the second check is quick.

## Alpha 0.31.1 — 2026-11-11

- **Food & Cooking now has programmes.** The channel came up empty: the TV only looked at the library routing and never at the channel's own list, and most cookery files have no episode numbers in their names. Both fixed, so Two Fat Ladies, Floyd, Delia, Ready Steady Cook and the rest play.

## Alpha 0.31 — 2026-11-11

- **New channel: Food & Cooking (26).** Delia, Keith Floyd, Rick Stein, Ready Steady Cook, Two Fat Ladies, Masterchef, Ken Hom, Madhur Jaffrey and the other classic cookery shows, built from the scraper's new cooking library. Adverts are UK prime-time style, and it shows in On Demand like every other channel.

## Alpha 0.30 — 2026-11-11

- **On Demand opens on the show you are watching.** Press the On Demand button on the bar (or Blue or Menu) while something is playing and it opens that show's page, on the season and the episode that is on, ready to pick another. From the guide it still opens on the channel rows.
- **Films are in On Demand.** Kids Movies and The Video Shop are back as rows, each film a title of its own with its poster, year, genres, running time and certificate, and Play. Films keep the watershed: family films all day, 15s from 8 pm, and the rest (including films with no certificate) from 9 pm until half past five in the morning.

## Alpha 0.29.4 — 2026-11-11

- **Picking a poster now shows up.** The poster you chose was TVmaze's untouched original, which can be many megabytes, so the TV was slow to show it or could not and the card looked unchanged. Posters now use TVmaze's normal poster size. A pick is only applied once its picture has actually loaded; if it will not load, a message says so and nothing changes.

## Alpha 0.29.3 — 2026-11-11

- **Noel's House Party channel is switched off for now.** It is gone from the guide and On Demand. Its shows are still on other channels (such as Saturday Night TV). `off: true` on a channel in `channels.js` switches it off; removing that line brings it back.

## Alpha 0.29.2 — 2026-11-11

- **OK works normally again in On Demand.** A short press of OK opens a show or plays an episode, as before. The artwork menu now opens only when you hold OK (the same hold that shows Info elsewhere), or press Menu. In 0.29 and 0.29.1 a plain press could open the menu instead.

## Alpha 0.29.1 — 2026-11-11

- **Soaps all day.** EastEnders, Neighbours and the other big soaps are now in the Soaps channel's daytime and late-night mix as well as their evening slots, so they turn up whenever you tune in. They will fill most of the hours between the fixed slots, because they have far more episodes than the small soaps. The note on this is in `tools/schedule-notes.md` for when the schedule engine is reworked.

## Alpha 0.29 — 2026-11-11

- **Fix the artwork from On Demand.** Hold OK on a show (or press Menu) for a menu: Scrape artwork (looks the show up on TVmaze again and takes a clear match), Choose the right show (a list of TVmaze matches with year, network and genre), Choose a poster, Choose a background (pick from what TVmaze has), and Back to automatic. What you pick is kept on this TV and used everywhere, and the choice is written to the debug log. A short press on OK still opens or plays as before.
- **Episode pictures.** An episode with no still of its own now shows archive.org's picture for its file when that file holds just that episode.

## Alpha 0.28 — 2026-11-11

- **A new On Demand.** A banner for the show you are on, then a row of posters for each channel (Left and Right along a row, Up and Down between channels, OK to open). A show opens on its own page with its poster, details, a Play button, season chips and the episode list. Real seasons come first in order; anything that does not fit a season (specials, unnumbered files) is under "Other videos" at the end, and a show with no seasons is one list. Flat colours and an outline for focus keep it light on older boxes.

## Alpha 0.27 — 2026-11-11

- **New aspect ratio: Smart.** Under Options > Aspect ratio, after Auto. A 4:3 programme keeps its true shape, with no stretching or squashing, and the empty bars at the sides are filled with a soft, dimmed, enlarged copy of the picture, so it looks at home on a modern 16:9 TV. Widescreen programmes are left alone. It costs next to nothing to run, because the copy is only 48 by 27 pixels.

## Alpha 0.26.2 — 2026-11-11

- **Black screen with sound is caught.** If a programme plays sound but shows no picture (an audio-only file, or video this TV cannot decode), the app now notes it in the debug log with the file's name, marks it slow so it is skipped for a while, and moves on to the next programme.

## Alpha 0.26.1 — 2026-11-11

- **VHS 2 lines are now even.** The lines were drawn at fractions of a pixel, so some came out thick and some gaps wide. They are now drawn in whole screen pixels, so every line and every gap is the same size.

## Alpha 0.26 — 2026-11-11

- **New enhancement: VHS 2.** Under Options > Enhancements, after VHS: a flat, saturated picture with fine dark lines right across it, like a tape on a cheap set.

## Alpha 0.25.6 — 2026-11-11

- **The Bill channel is now Drama.** The channel id `thebill` becomes `drama` in the app and in `tools/shows.json` (named just "Drama"), matching the scraper's new `drama.json`. The Bill stays on both Drama and ITV. Until the scraper publishes the new file, the app uses its built-in Drama list.

## Alpha 0.25.5 — 2026-11-11

- **`routes.json` is now the source of truth for where shows go.** A show it lists appears only on the channel(s) it names and is dropped from any other channel's list, so moving a show by hand in the scraper moves it on the TV too. Shows it doesn't list keep their channels from `tools/shows.json`.
- **The Disney channel has no era limit and needs no air dates or TVmaze id.** Undated and pre-1970 cartoon shorts (Donald Duck, Mickey Mouse, Goofy, Pluto, Silly Symphonies, Disney Cartoons) play on Disney; every other channel still keeps 1970 to 1999.

## Alpha 0.25.4 — 2026-11-10

- **Shows the scraper has removed for good stay off the TV.** When the scraper publishes `data/removed-shows.json` (and `removed` in `index.json`), those shows are left out of every channel and out of On Demand, whatever the lists say. C.O.P.S. is the first; it is also gone from `tools/shows.json`

## Alpha 0.25.3 — 2026-11-10

- **Soaps are on the Soaps channel and on their broadcaster's channel.** EastEnders is on BBC and on Soaps, Emmerdale and Crossroads on ITV and on Soaps, and so on; every soap the library has goes to Soaps. (They had been kept off BBC and ITV.) The 25% cap per show still stops one long soap from filling BBC or ITV
- **A brief server error from archive.org is no longer the end of a programme.** The debug log showed Bananaman, News 24 and others all failing in the same few minutes with archive.org answering 500 or 502 and then playing normally a moment later. The on-device buffer now asks again, twice, before giving up
- **A programme that had started playing is no longer given up on** if it paused to buffer: the 25 second check applies only to one that never got going (The Witches was skipped after playing for 20 seconds, and marked slow for two weeks)
- Missing On Demand episode guides are no longer listed as failures in the debug log, and scrolling quickly down the shows asks for a guide only when the highlight rests

## Alpha 0.25.2 — 2026-11-10

- **A video file is a video file.** The library lists may carry mp4, m4v or mkv and the app no longer treats the formats differently: the special "prefer an mp4 over an mkv" rule is gone (the scraper already sends the best copy of each episode, and the usual duplicate check still prefers archive.org's small `.ia.mp4` copy), and the on-device buffer hands the player the type archive.org reports for the file instead of working it out from the name

## Alpha 0.25.1 — 2026-11-10

- **The Debug log now says what this TV’s own player can play**: MP4, MKV (with H.264, AC3 audio or HEVC inside), WebM and AVI, each as yes, maybe or no. It is also written at the top of the log you send. This is the player’s own answer on this device, so it settles whether MKV is worth sending before any MKV is tried

## Alpha 0.25 — 2026-11-10

- **The scraper's library lists may now include `.mkv` files**, for shows archive.org only has in that form. They are used only when there is no mp4 of the same episode (an mp4 always wins), and only from the library lists, never from live archive.org searches. The on-device buffer now tells the player it is Matroska. Whether a given MKV plays depends on the codecs inside it and on this TV's built-in player, which has not been tried yet: if one fails, the debug log records it as any other failure and the channel moves on. `.avi` is not supported

## Alpha 0.24.2 — 2026-11-10

- **On Demand uses the scraper's episode guides the moment they are published.** `index.json` now lists which shows have a guide and its revision: a show with one gets it from the scraper (kept until the scraper publishes a newer one, whatever the keep setting), and a show without one still falls back to TVmaze. No request is wasted guessing at a guide that does not exist

## Alpha 0.24.1 — 2026-11-10

- **On Demand now lists every show and every episode in a category.** It was borrowing the channels' rules, which drop any file whose name has no season and episode code (Dogtanian's "1x01" style, most cartoons and a lot of drama) and sample a limited number of programmes, so CITV showed 8 shows instead of 93 and Drama 8 instead of 24. It now takes the whole library list for the channel
- Each channel in On Demand shows how many shows it has, filled in as it loads, and episodes with no number are put in natural order by name (Episode 2 before Episode 10)
- A TVmaze reply that is not an episode list can no longer cause an error

## Alpha 0.24 — 2026-11-10

- **Artwork and episode details are kept as long as you choose.** Options > **Keep artwork & details**: 1 week, 4 weeks or **Permanent** (the default). Before, they were looked up again every month. A failed lookup is still retried within the hour, and a show with nothing published is checked again in a few days, whatever this is set to
- **Options > Clear saved artwork** forgets all the saved artwork and episode details and the downloaded pictures so they are fetched fresh, and shows how much is stored. This needs the new app, since the picture cache is cleared on the device itself
- **On Demand now has episode titles, stills and summaries before the scraper publishes its episode files.** It asks TVmaze once for the whole show (using the id in `art.json`) when you open it, and keeps the answer; the scraper's `data/eps/` files take over as soon as they exist
- The Options panel is a little tighter so the new rows fit

## Alpha 0.23.3 — 2026-11-10

- **A much quicker way to the guide's On Demand button: press Left.** When the guide is on what is on now (as it is when it opens), one Left reaches the button, then OK. Right or Down goes back to the channels. Up from the first channel still works, but with many channels that was too far to climb. The guide's bottom line says so

## Alpha 0.23.2 — 2026-11-10

- **On Demand can be reached with the arrow keys and OK alone.** In the guide there is an **On Demand** button beside the clock: press Up from the first channel to reach it, then OK (Down goes back to the channels). While watching, the OK bar has an **On Demand** button beside Options. The coloured-button and Menu shortcuts still work for remotes that have them

## Alpha 0.23.1 — 2026-11-10

- **The blue button opens On Demand**, in the guide (where its legend now says so; Blue used to repeat OK's "Watch") and while watching. Options > On Demand still works

## Alpha 0.23 — 2026-11-10

- **On Demand (TV).** Options > On Demand (or the remote's Menu key, if it has one) opens a browser: channels on the left, that channel's shows A to Z in the middle, and its series and episodes in order on the right. OK on an episode plays it from the start, like a recording, with the usual bar to pause and skip; when it ends the next episode of that show starts, and at the end of the show you are back in the browser. Back steps back a column. Films, songs and dated clips are not listed as shows
- Under the episode list: the highlighted episode's still, title, year, running time and summary, or the show's own summary, network, years and genres when there is no episode detail. Episode details come from the scraper's new `data/eps/<show>.json` files (see `tools/meta-contract.md`); until they are published the list shows the library's own titles

## Alpha 0.22.1 — 2026-11-10

- **Changing channel now shows the "Please stand by" TV instead of the full-screen static.** It comes up at once, stays for at least a moment so it is seen, and plays a short hiss. If the programme's artwork is not known yet it looks it up and swaps it onto the TV screen as soon as it arrives; a programme with no artwork anywhere stays on static. The guide's small preview no longer shows static while tuning

## Alpha 0.22 — 2026-11-10

- **The "Please stand by" screen now shows what is about to play.** Its artwork (a film's poster, or a show's poster or backdrop) appears on the screen of a little retro TV set, with scanlines, a gentle flicker of static and a blinking standby light. If the show has no artwork to hand, the set stays and its screen shows static instead. Artwork is only used when it is already known, so the screen never waits on the network, and the lookup runs in the background so that show has art next time

## Alpha 0.21 — 2026-11-10

- **Press Back twice quickly to quit, from the guide or while watching.** A box asks "Quit Telly Addicts?" with Yes and No as buttons: Left and Right then OK on the remote, or a click. No is already chosen, so an accidental OK does nothing. A single Back does what it always did (the guide while watching, back to the picture from the guide), and Back on the box answers No

## Alpha 0.20.1 — 2026-11-10

- The debug log no longer records a missing `art.json` or `routes.json` as a failed request. They are optional until the scraper publishes them, and the entries were burying real problems

## Alpha 0.20 — 2026-11-10

- **The debug log can now say why a programme is wrong, not only why one failed.** Pressing Info on anything that is playing writes a record of it: the show it was listed as, the archive.org item and file it came from, how long the listing says it should be and how long the file really is, and the picture size. The app also asks archive.org what that upload actually is (its title, who uploaded it, language, collections, the start of its description) and records the answer, which is what shows a programme to be a different show with the same name
- A file much shorter than its listing is logged as a mismatch the moment it loads, with the same details, without anyone having to press anything
- The Debug log screen says how to use this and lists the latest programmes you checked

## Alpha 0.19 — 2026-11-10

- **The debug log opens from a phone or computer.** The log page could only answer one connection at a time, and a browser opens spare ones that say nothing, so the real request waited and then failed with "unexpectedly closed the connection". Each connection is now answered separately. The Debug log screen also spells out that the address must be typed with `http://` at the front, because a browser left to guess tries a secure connection, which this page does not speak

## Alpha 0.18 — 2026-11-10

- **Options has a new look.** It is a full-height sheet down the right of the screen, with the settings grouped under Picture, On screen, Playback & listings and About, and a line at the bottom saying what the highlighted setting does. Rows that open a screen show a small arrow instead of "Press OK"
- "Picture" is now "Aspect ratio" and "Extra metadata" is now "Artwork", which is what they change

## Alpha 0.17 — 2026-11-10

- The debug log has its own screen and its own row at the bottom of Options, and About & credits is just the credits again. The log screen shows the address to open from a phone or computer and the latest eight failures, newest first

## Alpha 0.16 — 2026-11-10

- **Long programmes no longer fail when Buffer is on.** Joining a programme part-way through, which the clock does all the time, asks for a point well into the file. The buffer only downloads a set distance ahead, so it sat waiting for a point it would never reach, the picture never started, and after 25 seconds the app gave up and moved on. Feature-length episodes were hit hardest. The buffer now restarts its download wherever the player asks. Files whose index sits at the end had the same problem and are fixed with it
- Programmes wrongly marked "slow to start" because of that are given a clean slate
- **A debug log.** The app keeps a record of what it played, how long each took to start, and what went wrong when something failed, including what archive.org answered for that file. Options > About & debug log shows the latest failures and an address to open on a phone or computer on the same Wi-Fi, where the whole log can be copied and sent

## Alpha 0.15 — 2026-11-10

- **Soaps follow the clock.** Neighbours at lunchtime and again at 5.35, Crossroads in the early evening, Home and Away after it, EastEnders at half past seven on the dot, and the other serials after them. Crossroads also fills the daytime so the smaller soaps are not left repeating. A soap with only a few episodes is topped up from the others rather than playing the same ones over

## Alpha 0.14 — 2026-11-10

- **New channel 25, Soaps**: EastEnders, Coronation Street, Emmerdale, Crossroads, Neighbours, Home and Away, Brookside, Hollyoaks, Eldorado, Howards' Way, Albion Market, Prisoner Cell Block H and the rest. Crossroads alone is 1,269 episodes, which is why the soaps moved off the BBC and ITV channels, where they were crowding out everything else those broadcasters made. Neighbours and Home and Away also stay in the daytime listing

## Alpha 0.13 — 2026-11-10

- **Artwork can come ready-made from the scraper.** The scraper looks each show up once and publishes the posters, backdrops and summaries in `data/art.json` (described in `tools/art-contract.md`); the TV reads that first, so a listed show has its picture the first time you reach it, with no searching and nothing to be refused. A show that isn't listed is still looked up on TVmaze as before, so this only adds. Until the scraper publishes the file, nothing changes

## Alpha 0.12 — 2026-11-10

- **Artwork that failed to load is looked for again soon, not remembered as "none" for a month.** When the guide moved quickly TVmaze turned some requests away, and the app took the refusal as "this show has no picture" and kept that answer for 30 days, so those shows stayed bare. A refused request is now retried within the hour, and a show TVmaze genuinely does not know is re-checked after five days. Blank answers saved by earlier versions are cleared, so the shows that missed out get another go

## Alpha 0.11 — 2026-11-10

- **The Bill is limited to three episodes a day** on Drama. It makes up about half of what the channel has, so it was crowding everything else out. Now there is one at half past six, then the eight o'clock slot, and the rest of the day belongs to the other dramas. The three change every day, so the week shows twenty-one different episodes, and Drama's schedule now repeats weekly instead of daily

## Alpha 0.10 — 2026-11-10

- **Drama (channel 7) now follows the clock.** The Bill was three-quarters of the channel and played back to back all day. Now the gentler dramas fill the day (Lovejoy, Heartbeat, Ballykissangel, Upstairs Downstairs, Poirot, Hetty Wainthropp and the like), The Bill starts at 8pm on the dot as it did on ITV, and the heavier crime comes after the 9pm watershed: The Professionals, Minder, Bergerac, Spooks, Morse, Prime Suspect and I, Claudius. A thin library falls back to the ordinary loop rather than leaving the channel empty

## Alpha 0.9 — 2026-11-10

- **The film channels work.** Kids Films and The Video Shop were coming up empty: the certificate the scraper attaches to each film was lost on its way from the library to the channel, so the safety check refused every film. Certificates, plots, posters, genres and running times now arrive intact — Kids Films has 52 films and The Video Shop 132, each placed by its certificate
- **R-rated films wait for the watershed** with the 18s instead of going out at eight in the evening. Only 15, PG-13 and TV-14 do
- **The adult-word filter no longer throws out a genuine programme.** "Porn Yesterday", a 1974 Steptoe and Son episode, was being blocked by a word meant for films. The strictest words still apply to films, and the plainly adult ones apply everywhere

## Alpha 0.8 — 2026-11-09

- **Shows now reach the BBC and ITV channels by who broadcast them**, as well as by genre, using the network the scraper records. Children's programmes are left where they belong: a cartoon that happened to be on BBC1 stays on CITV rather than joining the evening's drama
- **Christmas episodes find the Christmas channels on their own** — the adult one, or Kids' Christmas when the show is a children's one
- BBC and ITV soaps are in the genre lists for good: EastEnders, Eldorado, Howards' Way, Angels, The Brothers, Triangle and Pobol y Cwm on BBC; Coronation Street, Emmerdale, Crossroads, Albion Market, Families, Take the High Road, Prisoner Cell Block H and The Sullivans on ITV
- The 1970-1999 rule is applied as channels are worked out, not only afterwards, so an out-of-era episode never reaches a channel in the first place

## Alpha 0.7 — 2026-11-09

- **Nothing made after 1999 is scheduled any more.** The scrape had matched some shows to their modern remake or revival, so 2,091 episodes were out of era: Sailor Moon came back as the 2012 Sailor Moon Crystal, Thomas as the 2007 series, and The Bill brought 867 episodes made after the cut-off. Each episode is now judged by its own air date, so the early years of a long-running show stay and the later ones go
- **CITV is British children's ITV again.** 26 cartoons that only ever reached Britain on cable and satellite, or after 1999, have moved to Children's World: Dragon Ball Z, Sailor Moon, Pokemon, Digimon, Extreme Dinosaurs, Monster Force, Mega Man, Men in Black and the rest. They still play, just not on the channel claiming to be CITV
- Guyver is off the children's channels altogether. It is a violent 18-rated horror anime and was never children's television anywhere

## Alpha 0.6.2 — 2026-11-09

- The TMDB credit and logo live in Options > About & credits, and a film's Info screen just says where its details came from, the way the TVmaze screens do

## Alpha 0.6.1 — 2026-11-09

- The TMDB logo now sits beside their credit on a film's Info screen and in About & credits, which is what their terms ask for

## Alpha 0.6 — 2026-11-09

- **You can see the buffer working.** The on-screen bar now shows how far ahead the programme is loaded, behind the played part, and turns amber with "on this device" when the picture is genuinely coming off the box rather than straight from archive.org. Info spells it out in words
- The Movies channel is gone, its films having been split into Kids Films and The Video Shop. Saturday Night TV is channel 23 and The Video Shop is 24

## Alpha 0.5 — 2026-11-09

- **A film now plays only if it carries a certificate.** The scraped film list turned out to include pornography sitting next to the children's films, and nothing in the data told them apart, so a film with no certificate is not scheduled at all. Until certificates arrive the film channels find nothing and hide themselves
- Adult material is kept off every channel, whichever list it arrives on
- **New channel 25, The Video Shop**: the rental shelf, scheduled by certificate — family films through the day, 15s from eight, and the 18s only after nine, as they were on television. Checked minute by minute across a full day
- Kids Films and The Video Shop added to the genre lists, with no episode numbers demanded of either
- A film's certificate shows on its Info screen

## Alpha 0.4 — 2026-11-09

- Films on the Movies channel now have a proper Info screen: the poster, the plot, the year, the genres and the running time, all from the details the scraper gathers, so it appears at once with nothing to look up
- Film posters show on the on-screen bar and behind the guide
- New **About & credits** in Options, listing where everything comes from: archive.org, TVmaze, TMDB and the scraper
- Film details are stored once each rather than repeated on every listing, so posters and plots cost almost nothing to keep

## Alpha 0.3 — 2026-11-09

- **The guide can follow the clock.** A channel can now be laid out against the time of day instead of as one endless loop, so the same programme is on at the same time every day, and a programme can be made to start on the dot. Short items before it are cut to fit, the way continuity fills the run-up to the news, so there is never dead air
- **TV Archive replaces On This Day on channel 22**: television from today's date, whatever the year, with news bulletins at 1pm, 6pm and 10pm, and the BBC Archive clips still playing between them. Programmes dated to another day are left out; if nothing at all is dated today the channel plays everything rather than going dark
- **New channel 24, Saturday Night TV**: lighter shows at teatime, the shows the night was built around from seven to nine, and what followed them after that
- MTV and Disney take the scraper's own listings, with the shorts and the untitled blocks no longer thrown away for having no episode number ("Mickey Mouse — How to Sleep", "Yo! MTV Raps")
- Genre lists for MTV, Disney, Saturday Night and TV Archive, and the guard widened so MTV-only and Disney-only shows are no longer turned away from their own channels
- Stored listings for a channel that no longer exists are cleared out instead of sitting in storage for ever

## Alpha 0.2 — 2026-11-09

- New channel 23, **Movies**: films as they went out on telly or were taped off it, from the scraper's Movies category, with their own titles and real running times. It needs no archive.org lookups and works with Auto EPG on or off
- **Christmas Music was empty and now is not.** Every song was being thrown away for having no episode number; the same fault would have emptied Movies. Channels of songs and films no longer have one demanded of them
- Newly scraped shows reach their channel without waiting for a new app: the scraper's `routes.json` is merged with the genre lists, and the stored answer is rebuilt when either changes
- The Video Game Shows category was missing from the genre guard altogether, and Game Shows knew only 29 of its 116 shows, so it was turning away its own programmes. The guard's lists are now written from the genre lists instead of copied by hand, and Game Shows gets 118 of its own programmes back
- Options rows no longer lose their styling on every repaint

## Alpha 0.1 — 2026-11-09

The first named release. Everything built so far, gathered up:

- 21 channels built from archive.org, each a fixed loop timed by the clock, so a programme is "on" at the same point whenever you tune in
- Sky-style TV guide, scrollable weeks ahead, with a mini TV window and colour buttons; the app opens in the guide
- TV static for a moment on every channel change, and guide rows that fill in as channels load
- Tidy programme names with real episode titles looked up on TVmaze, and a poster, year, network, rating and summary behind Info
- On-screen bar on OK: TV Guide, rewind, play/pause, forward, Play Next, Restart, Info, Options
- Play Next finds the next episode from a local link database first and archive.org second, and carries on with what you were watching if it will not play
- Picture: Auto, 4:3, 16:9, Zoom, Stretch
- Enhancements: Off, VHS, Vivid, Sharp
- Adverts between programmes: Off, All, 1970s, 1980s, 1990s, matched to the channel, UK first, never BBC, including 119 hand-picked video game adverts
- Auto EPG (experimental), which builds every channel from the Telly Addict Scraper's library instead of the hand-picked sources, keeping every show in its own genre
- Keep listings for 24 hours, 48 hours, 1 week or 4 weeks, and a Refresh listings button to build them all afresh in a new running order
- Buffer the programme ahead of the picture on this device at 50, 100 or 250 MB, deleted the moment something else starts
- Links are kept for good and dropped only when they are dead, whatever the listings are set to
- I'm Off School and On This Day channels, and the scraper's library routed to ten channels by genre
- Faster and lighter on the TV: a fixed pool of network threads, archive.org metadata trimmed on the way in, and a cheaper guide repaint
