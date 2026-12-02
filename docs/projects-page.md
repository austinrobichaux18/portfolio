# /projects page

## Rules

- **Layout is a bento grid of image-filled tiles, grouped into titled sections** (user, 2026-12-01: picked mockup "C" over a Pinterest masonry wall and a hero-plus-shelves layout). Tile size shows importance; text sits over the image.
- Every project has a tile picture (`Project.image`, site-relative webp). No text-only tiles.
- Sections and tile order live in `src/app/core/data/project-sections.ts`; tile size is `Project.tile` (`large` 2x2, `wide` 2x1, `tall` 1x2, omitted 1x1). A spec checks every project is in exactly one section.
- Each section's tiles should fill whole 4-column rows: pick `tile` sizes and order so the units add up to a multiple of 4.
- Descriptions slide up on hover/keyboard focus; on touch screens (`hover: none`) and on large tiles they always show.
- The five Japanese study modules stay as separate tiles (merging them into one suite card was offered, not chosen).

## Tile images

- Games, Manga Reader and SleepFan reuse their gallery screenshots.
- Module tiles are in `public/images/projects/tiles/<id>.webp`: zoomed "in use" crops of the live module, not whole pages. A whole page shrunk to tile size reads as grey mush (checked 2026-12-01), so crop tight around one striking element: the staff with a note, the Morse letter tiles, big Japanese phrase cards, a code pair, a quiz question.
- How they were made: headless Chromium at device scale 2, drive the module into its state, screenshot a clip around the chosen elements, widen the clip to the tile shape, resize to max 960 wide, save webp.
- Tile shapes: 1x1 and phone tiles are about 1.46:1, wide tiles 3:1 on desktop. Phones show every tile at about 1.42:1, so a wide picture loses its right half there.
- Pictures crop from the top left by default. When the subject sits mid-image (Kana's glyph), set `Project.imageFocus: 'top center'` so phones keep it.
- LocalFlix's library shot is staged: `showDirectoryPicker` is stubbed to return a browser-private (OPFS) folder holding show folders, empty `.mp4` files and pre-made `.thumbnails/*.jpg` posters cut from this site's game screenshots. No real video needed.
- `enterprise-platforms` (under NDA) and `wordle-solver` (no UI) use drawn illustrations, not screenshots.
- When adding a project: capture an in-use crop as above, save webp (max 960 wide), set `image` and add the id to a section. Check it at phone width (390) too.
