# Games section expansion (in progress)

Goal: turn `/games` into a professional indie-studio page covering Hexing, Qwonks and Taskbar under the 21 Goblins label, with pictures and outbound links. Delete this doc once it ships (its decisions go into CLAUDE.md where they're rules).

## Decisions

- **Data-driven:** extend `core/models/game.ts` with `tagline`, `genre`, `images: { src; alt }[]` (first is the hero), `highlights: string[]`, `links: { label; url }[]`. Add `core/models/studio.ts` + `core/data/studio.ts` for the 21 Goblins block (name, blurb, site, socials). The page renders both; no hardcoded copy in `games.html`. Undo: revert the commit.
- **Order:** Hexing (released store page) first, then Taskbar, then Qwonks. Statuses: Hexing "Wishlist on Steam, demo for Next Fest Feb 2027"; Taskbar and Qwonks "In development" (Taskbar is a working title, say so).
- **Case studies:** add `projects.ts` entries for `taskbar` and `qwonks` (tech-centred, same shape as `hexing`), `link: '/projects/<id>'`. No GitHub links: those repos are private.
- **Professional tone:** no market/sales numbers, no internal ids, no "inspired by CrossFire" (say "round-based asymmetric stealth"). Taskbar's art is AI-generated: say nothing that implies hand-drawn art.
- **Images** are in `public/images/games/` (webp, max 1280 wide): `hexing-capsule`, `hexing-wave-clash`, `hexing-board`, `hexing-shop`, `hexing-skill-tree` (all already public on Steam), `taskbar-village`, `taskbar-village-panel`, `taskbar-world-map` (captured 2026-11-21 off-screen at 640x360). Qwonks has no image yet.

## Next steps

Built 2026-11-21 (model, `studio.ts`, page with hero + thumbnail gallery, `taskbar`/`qwonks` case studies, sitemap, llms.txt, Qwonks shot `qwonks-round.webp`). Committed locally, not pushed.

1. Fix `npm test`: every spec fails with "Vitest failed to find the runner", on clean master too (environment/dependency, not this change). CI runs `npm test` before deploy, so this blocks the deploy. Then run the suite; `games.spec.ts` has new data checks (images, https links, case-study ids).
2. Look at `/games` once (`npm start`), desktop and phone width; Taskbar's shots are 640x360, so its hero is upscaled. A sharper capture may be wanted.
3. Push when the user says, then delete this doc.

## Facts gathered

**21 Goblins** (publisher name; site https://21goblingames.github.io/). Socials: Discord https://21goblingames.github.io/discord, YouTube https://www.youtube.com/@21GoblinGames, TikTok https://www.tiktok.com/@twenty_one_goblin_games, Reddit https://www.reddit.com/user/21GoblinGames. Press contact is on the site, don't duplicate it.

**Hexing**: roguelite tower defense deckbuilder. Tagline "Build a living dungeon one hex at a time." Steam https://store.steampowered.com/app/4998470/Hexing/. Place camps that spawn monsters, earn gold from slain heroes, survive bigger waves, sign demonic pacts. Existing case study `/projects/hexing` stays as is.

**Taskbar** (working title; started 2026-11-05): a cozy idle RPG that lives on your desktop, set in a Japanese village. Suzu and her party gather, craft (smithing, cooking), fight yokai and level 13 skills while you work; earns while closed. Tech: Godot 4.7 C# (.NET 8); floating, resizable, click-through "ghost mode" window that docks above the taskbar; frame pacing that keeps idle CPU around 1-3% of a core; offline-first save with optional online hiscores, world boss and hunting parties via its own C# server; all text in CSV string files for EN/JA/ZH; ~1,200 unit tests.

**Qwonks** (started 2026-10-28): round-based multiplayer stealth FPS. Honk geese (translucent, melee) sneak in to plant a bomb; armed Quack ducks track them by sound. Pillars: sound is information, stealth is a skill, comedy supports the tactics, fair multiplayer. Tech: Godot 4.7 C# (.NET 8), ENet listen server with server-authoritative rules, UPnP port mapping for internet play (Steam lobbies planned), server-run bots, practice mode, engine-free rules layer with ~470 unit tests plus scripted in-game suites (host + client runs for replication), CI release builds from the changelog.
