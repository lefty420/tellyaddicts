// Written by tools/make_version.py from CHANGELOG.md. Do not edit by hand.
// This is what Options > What's new shows on the TV.
window.RELEASE = {
  "name": "Alpha 0.56.8",
  "version": "0.56.8",
  "code": 5608,
  "date": "2026-11-29",
  "notes": [
    "**Fix artwork asks the source you chose.** Scrape artwork on a show now goes to the artwork source set in Options > Artwork first (TMDB, if that's what you picked), then the other keyed source, and TVmaze last. Before, it only ever tried TheTVDB and TVmaze, so a TMDB setting was ignored and things like A Charlie Brown Christmas came back \"TVmaze has nothing\". On TMDB, a TV special that's filed as a film is found too. JavaScript only."
  ],
  "history": [
    {
      "name": "Alpha 0.56.7",
      "date": "2026-11-29",
      "notes": [
        "**The DeLorean leaves in a flash.** As it nears 88 mph the car glows in its own shape (no more see-through box around it), then vanishes in a burst of light with a bright streak along the road, leaving the fire trails behind.",
        "**Continue watching in Back to the Future.** The tab has its own Continue watching row at the top, kept apart from the main one: anything you start from a catalog addon goes in it, with a progress bar, and playing it again picks up where you left off (the same episode, for a series). A film watched to the end leaves the row; hold OK on a card to remove it by hand.",
        "**The DeLorean clears the snow in Back to the Future.** With Seasonal effects on, the pixel DeLorean drives across the bottom of the Back to the Future tab in place of Santa's snow plough. Everywhere else it's still Santa. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.56.6",
      "date": "2026-11-29",
      "notes": [
        "**A truer DeLorean in the 88 mph jump.** The car is redrawn on a finer grid so it reads as the DMC-12: a low wedge nose, a short flat roof set well back, the side window behind the windscreen, louvres over the rear glass, stainless sides with the waist crease and gull-wing door line, black wrap-around bumpers, a bigger rear wheel than front, and glowing vents on the rear deck. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.56.5",
      "date": "2026-11-29",
      "notes": [
        "**A jump through time into Back to the Future.** Opening the tab plays a short animation (under 3 seconds): a stainless gull-wing car (a pixel-art DeLorean DMC-12: wedge nose, flat roof, louvred rear window, black lower strip) races across a night road while the speedometer climbs to 88 mph, a flash, and it's gone, leaving two lines of fire burning where its tyres were. It doesn't hold up the remote, and the tab loads behind it. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.56.4",
      "date": "2026-11-29",
      "notes": [
        "**Rows show their name only**, with no count beside it (\"1990s films\", \"Action and adventure\"), on every row and tab. A long row still ends with See more after 150. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.56.3",
      "date": "2026-11-29",
      "notes": [
        "**Search results stop at 150 too**, with See more opening them all as a wall, like every other row.",
        "Continue watching on the Shows, Films and Kids tabs holds only that tab's titles again (0.56.2 had it show everything). JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.56.2",
      "date": "2026-11-29",
      "notes": [
        "**Every row stops at 150, with See more at the end.** A row with more titles than that (Films, the decades and genres, the channels' rows, on every tab) shows the first 150, then a See more card that opens the whole row as a wall of posters, as Back to the Future does. Rows used to stop at 150 with no way to the rest, or (on the Films tab) hold every film in one very long row. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.56.1",
      "date": "2026-11-29",
      "notes": [
        "**See more in Back to the Future.** Each row ends with a See more card; it opens the whole catalog as a wall of posters, eight across, under the highlighted title's backdrop with its name and details at the top. More titles are asked of the addon as you move down (a catalog hands them out a page at a time: 20 or 50), so the wall runs as far as the catalog goes. OK opens a title, and Back from it returns to the same place on the wall; Back from the wall returns to the row. JavaScript only."
      ]
    },
    {
      "name": "Alpha 0.56",
      "date": "2026-11-29",
      "notes": [
        "**Back to the Future**, a new tab after Favourites, for Stremio catalog addons. Add one in **Options > Back to the Future > Catalog addons**, from your phone with the QR code (same as the stream addons) or by typing its link. Each of its film and series catalogs becomes a row in the tab, with the addon's own posters, backgrounds and logos, and any year: \"Only before 2000\" does not apply there. Opening a title shows its details and, for a series, every season and episode (from the addon, else Cinemeta); playing one asks your stream addons for it by its IMDb number, so it plays through debrid, like any addon source. With no catalog addon added, the tab says where to add one. Catalog addons can be turned off, moved up or down, or removed in the same list."
      ]
    }
  ]
};
