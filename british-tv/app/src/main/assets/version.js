// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.56.31",
  "version": "0.56.31",
  "code": 5631,
  "date": "2026-12-04",
  "notes": [
    "**A new sources page.** Find sources (and Auto play while it looks) now shows the title the way the big picture does: its backdrop across the screen, the poster, the clear logo, IMDb and TMDB scores, the details, genres, summary and cast. On the right is one list of links, under a progress bar that shows how many addons have answered and which are still being asked.",
    "**The best links first, from all your addons together.** Each link is scored on its own: the highest resolution first (now read from the file name and picture size too), then how well it plays on this TV, then where the release came from (remux, Blu-ray, web download, web rip, TV, DVD), then HDR, Dolby Vision and lossless audio, then the bigger file. Your addon order only settles a tie. Each link names its addon, with tags such as Remux, HDR, Atmos or Debrid.",
    "**Less clutter.** The same file offered by two addons is listed once. Cinema camera copies, screeners, samples, 3D, AI-upscaled copies and extras are left out (unless they are all there is). At most five links of each resolution are listed.",
    "**Episodes:** a link whose file names the exact episode comes before a season pack, which may open on another episode.",
    "**Auto play** uses the same order, so it starts the best working link (4K when there is one) instead of always looking for 1080p."
  ],
  "history": [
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
    },
    {
      "name": "Alpha 0.56.27",
      "date": "2026-12-04",
      "notes": [
        "**Smaller posters in Back to the Future.** The first row now ends above the bottom of the screen, so the snow and the car going past can be seen again, and nothing is cut off. The highlighted card still widens to its backdrop."
      ]
    },
    {
      "name": "Alpha 0.56.26",
      "date": "2026-12-04",
      "notes": [
        "**No stray one-title row after watching something.** A title opened straight from a row, then played and stopped, came back on its page through a temporary row holding just that title. Leaving the page left that row on the home page, under the big picture (MobLand, The Rings of Power). Back from the page now returns to the row it was opened from, and the temporary row always goes."
      ]
    },
    {
      "name": "Alpha 0.56.25",
      "date": "2026-12-04",
      "notes": [
        "**The top of Back to the Future works again.** Its big picture only looked at the catalog rows, which load as you scroll to them, so with Continue watching and Simkl on top it had nothing: it did not change between titles, and Down went straight past its More info button. It now uses Continue watching and Simkl too, and loads the first catalog rows at once, so it turns over every few seconds and Down from the menu reaches More info.",
        "**Continue watching is no longer cut off at the bottom.** The first row now sits whole under the big picture (the summary there is two lines)."
      ]
    },
    {
      "name": "Alpha 0.56.24",
      "date": "2026-12-04",
      "notes": [
        "**IMDb ratings in Back to the Future.** A yellow IMDb chip sits beside the TMDB score, under the rows and on a title's page. It comes from Stremio's own details (Cinemeta, or the catalog addon when it gives one): free, no key needed, one small request per title, and only when the addon did not include it.",
        "**The top of Back to the Future has one button, More info**, which opens the title's page (Play is there). OK on it does the same.",
        "**The backdrop fills the whole screen behind the rows**, dimmed, so it carries on between the rows and the details, as on a title's page.",
        "**Sharper episode pictures** on a series' page (TMDB's larger stills)."
      ]
    },
    {
      "name": "Alpha 0.56.23",
      "date": "2026-12-04",
      "notes": [
        "**Back to the Future has a new look.**",
        "With a TMDB key, these pages fill their gaps from TMDB even with TMDB enrichment off: episode dates, lengths and summaries, a missing summary, genres or length, and a series' cast."
      ]
    }
  ]
};
