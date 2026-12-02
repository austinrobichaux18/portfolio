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
- Module tiles are in `public/images/projects/tiles/<id>.webp`: staged "in use" captures of the live module (demo or sample data loaded, drill started, chart shown), cropped to the interesting part. Wide tiles need a wide crop (about 3:1) or they show only the top strip.
- `enterprise-platforms` (under NDA) and `wordle-solver` (no UI) use drawn illustrations, not screenshots.
- When adding a project: capture a 1280x800 in-use shot, crop, save webp (max 960 wide), set `image` and add the id to a section.

## Open

- LocalFlix's tile shows its empty "Choose folder" screen; replace it with a shot of a loaded library (needs a local video folder).
- Quiz, Morse Code and some Japanese tiles are text-heavy; better crops or staged states would help.
