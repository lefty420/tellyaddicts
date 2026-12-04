// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.56.36",
  "version": "0.56.36",
  "code": 5636,
  "date": "2026-12-04",
  "notes": [
    "**No trailer behind another app.** Pressing Home while a Back to the Future trailer was about to start could start it anyway, hidden. Going to the background now stops trailers and their timer.",
    "**Trailers keep working on a TV left on for days.** A trailer's YouTube address was remembered for the whole session, but those addresses expire after a few hours; it is now kept for an hour and found again after that.",
    "**An addon answer over 3 MB** is no longer cut off and silently dropped: the log says the answer was too big.",
    "Behind the scenes: every build now first checks that no two parts of the page share a name (what broke the loading screen) and runs the tests for the source ranking, the library routing and the built-in addon. A failure stops the build."
  ],
  "history": [
    {
      "name": "Alpha 0.56.35",
      "date": "2026-12-04",
      "notes": [
        "**Starting in Back to the Future no longer hangs after it opens.** The guide's 66 channels used to load behind it straight away, and that held the screen still for the first twenty seconds or so. In this start-up mode the guide now waits until something needs it: the usual Home (the Back to the Future stop on the menu), the other tabs, Favourites, Search, the guide or a channel. Back to the Future titles play without it."
      ]
    },
    {
      "name": "Alpha 0.56.34",
      "date": "2026-12-04",
      "notes": [
        "**Start in Back to the Future** (Options > Experimental > Start-up: EPG, On Demand, or Back to the Future). Back to the Future becomes Home: its catalogs need no channels, so the app opens straight into it without waiting for the guide. Its stop on the top menu then opens the usual Home (On now, Continue watching, the genre rows) with the time-travel jump, while the guide finishes loading behind it.",
        "**The top menu wraps round:** right from Options goes to Home, and left from Home goes to Options."
      ]
    },
    {
      "name": "Alpha 0.56.33",
      "date": "2026-12-04",
      "notes": [
        "**On Demand has the new look too.** Every show and film opens the same page as Back to the Future: the backdrop across the screen, its logo, details, genres, summary and cast, a big Play with round buttons (Sources, Trailer, Favourites, More), and further down the episodes as big pictures with each one's name, date, length and summary, the cast as round photos (OK opens the person and what else they are in), and More like this. With a TMDB key, a show's cast and similar shows, a film's cast photos, scores and trailers come from TMDB.",
        "**On Demand's rows match Back to the Future:** bigger posters, the highlighted one first and widened to its backdrop and logo, its details under the row, the backdrop across the whole screen.",
        "On now keeps its smaller landscape cards (the bigger posters are for the other rows), and every row now ends on the same line: six posters fill exactly the width of On now's five cards.",
        "**Home's big picture follows On now:** it turns over through what is on each channel now, and OK on it watches that channel.",
        "The sources page keeps the cast line on screen (the details stay on one line and the summary on three)."
      ]
    },
    {
      "name": "Alpha 0.56.32",
      "date": "2026-12-04",
      "notes": [
        "**The loading screen and the new sources page are fixed.** The sources page had borrowed two names the loading screen's TV set already used, so each picked up the other's look: the TV set was a mess, and the sources list was drawn half off its panel with the set's knobs on every line. The sources page now has names of its own, and its title is no longer cut off.",
        "AI-upscaled copies marked only with \"2160p.Ai\" in the file name are left out too."
      ]
    },
    {
      "name": "Alpha 0.56.31",
      "date": "2026-12-04",
      "notes": [
        "**A new sources page.** Find sources (and Auto play while it looks) now shows the title the way the big picture does: its backdrop across the screen, the poster, the clear logo, IMDb and TMDB scores, the details, genres, summary and cast. On the right is one list of links, under a progress bar that shows how many addons have answered and which are still being asked.",
        "**The best links first, from all your addons together.** Each link is scored on its own: the highest resolution first (now read from the file name and picture size too), then how well it plays on this TV, then where the release came from (remux, Blu-ray, web download, web rip, TV, DVD), then HDR, Dolby Vision and lossless audio, then the bigger file. Your addon order only settles a tie. Each link names its addon, with tags such as Remux, HDR, Atmos or Debrid.",
        "**Less clutter.** The same file offered by two addons is listed once. Cinema camera copies, screeners, samples, 3D, AI-upscaled copies and extras are left out (unless they are all there is). At most five links of each resolution are listed.",
        "**Episodes:** a link whose file names the exact episode comes before a season pack, which may open on another episode.",
        "**Auto play** uses the same order, so it starts the best working link (4K when there is one) instead of always looking for 1080p."
      ]
    },
    {
      "name": "Alpha 0.56.30",
      "date": "2026-12-04",
      "notes": [
        "**Home's big picture matches Back to the Future.** Logo first, then the details, a two-line summary and one More info button that opens the title's page (Play is there). The Shows, Films and Kids tabs are the same.",
        "**The bottom row on Home fades out** above the snow and Santa's plough, as in Back to the Future, instead of being cut off."
      ]
    },
    {
      "name": "Alpha 0.56.29",
      "date": "2026-12-04",
      "notes": [
        "**Home is different each time.** Every genre row (Drama, Comedy, Films, Game shows…) comes in a new order each time the app starts, and stays the same while it is open. A channel's own row keeps its order.",
        "**No Music on Home.** The Music TV row is gone from Home (it is still on the Shows tab), and A bit of everything no longer takes from the music channels.",
        "While Home is still loading, the top no longer shows a big \"Drama\" over empty cards."
      ]
    },
    {
      "name": "Alpha 0.56.28",
      "date": "2026-12-04",
      "notes": [
        "**The snow and the car show in the Back to the Future rows too.** The next row used to run to the bottom of the screen and cover them; it now fades out just above them.",
        "**A smaller DeLorean** drives past the bottom of Back to the Future (60% of its old size).",
        "**On now and Continue watching appear on their own while the app starts.** On Demand opens before the guide has built its schedules, and its home page was not drawn again as they came in, so those rows only showed after a key press. The page also kept the row it first drew (Drama) at the top when On now and Continue watching arrived above it, so they were scrolled out of sight: at the top of the page the first row is now always the one shown. It now redraws as channels become ready."
      ]
    }
  ]
};
