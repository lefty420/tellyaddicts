// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.56.41",
  "version": "0.56.41",
  "code": 5641,
  "date": "2026-12-05",
  "notes": [
    "**The highlighted card is always the wide picture.** On Back to the Future and On Demand rows, the card you are on shows its landscape picture and title logo from the moment you land on it, and every other card is a poster. Moving along, the next card takes the wide spot straight away while the row glides, instead of starting as a poster and growing half a second later.",
    "**Trailers no longer freeze a few seconds in.** YouTube sends a trailer in bursts with long gaps between them; the player started with only 2.5 seconds in hand, so the first gap froze the picture. Trailers now wait until 20 seconds are in hand before they start. And a trailer that does stop coming now steps aside to the picture as intended (a timing slip had kept that from ever happening).",
    "**The yellow highlight is no longer cut off on the left** of the first card in a row."
  ],
  "history": [
    {
      "name": "Alpha 0.56.40",
      "date": "2026-12-04",
      "notes": [
        "**Posters while you move, the wide picture when you stop.** Every card stays a poster as you move along a row, so it steps evenly; half a second after you stop, the highlighted card opens out into its landscape picture and the cards beside it ease along. The card you leave slides off to the left instead of vanishing.",
        "**The trailer carries on behind a title's page** when you press OK on its card, and steps aside after a second and a half if YouTube stops sending it.",
        "**No bounce moving along the rows.** The highlighted card used to finish its slide a little bigger than it rests and snap back, and the row jumped part of the way before sliding. Now every card glides from where it was to exactly where it lands, at its resting size.",
        "**The backdrop waits until you stop.** It only changes once the highlight has settled on a title, instead of fading on every press while you move along."
      ]
    },
    {
      "name": "Alpha 0.56.39",
      "date": "2026-12-04",
      "notes": [
        "**No more flicker as you move along the rows.** The full-screen backdrop used to fade in from dark each time the highlight moved; it now cross-fades from the old picture to the new one.",
        "**Smoother browsing in Back to the Future.** Its catalog rows load in the background in a burst, and each one used to redraw the page at once, even while you were pressing keys; they now redraw once the keys rest.",
        "**A trailer that stalls steps aside.** YouTube sometimes stops sending a trailer part-way through, which left a frozen frame in the card. After three seconds without picture it now goes back to the backdrop and logo."
      ]
    },
    {
      "name": "Alpha 0.56.38",
      "date": "2026-12-04",
      "notes": [
        "**1080p trailers.** Back to the Future's trailers (in the widened card and full screen from a title's page) now play through the app's own player, which joins YouTube's sharp picture with its sound; the page's player could only get 360p. What was playing behind On Demand comes back when you leave it.",
        "**Santa and the DeLorean follow the menu.** Santa's plough drives across Home and the DeLorean across the Back to the Future stop, also when the app starts in Back to the Future (where Home shows it and that stop shows the usual Home).",
        "The quit message no longer names a particular TV box: \"You will go back to your TV’s home screen.\""
      ]
    },
    {
      "name": "Alpha 0.56.37",
      "date": "2026-12-04",
      "notes": [
        "**Every episode can be reached on a title's page.** The episodes row always showed the first three big pictures, so a later one (The Witch Farm's episode 4) stayed off the screen when highlighted. The row now moves along with the highlight, as do Cast & Crew, More like this and a person's titles.",
        "Camera copies, screeners and AI upscales (\"2160p.Ai\") are listed again in Find sources for now; they will probably be left out later. Samples, trailers, 3D and extras are still left out."
      ]
    },
    {
      "name": "Alpha 0.56.36",
      "date": "2026-12-04",
      "notes": [
        "**No trailer behind another app.** Pressing Home while a Back to the Future trailer was about to start could start it anyway, hidden. Going to the background now stops trailers and their timer.",
        "**Trailers keep working on a TV left on for days.** A trailer's YouTube address was remembered for the whole session, but those addresses expire after a few hours; it is now kept for an hour and found again after that.",
        "**An addon answer over 3 MB** is no longer cut off and silently dropped: the log says the answer was too big.",
        "Behind the scenes: every build now first checks that no two parts of the page share a name (what broke the loading screen) and runs the tests for the source ranking, the library routing and the built-in addon. A failure stops the build."
      ]
    },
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
    }
  ]
};
