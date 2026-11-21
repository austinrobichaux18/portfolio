# Games section expansion (in progress)

Goal: turn `/games` into a professional indie-studio page covering Hexing, Qwonks and Taskbar under the 21 Goblins label, with pictures and outbound links. Delete this doc once it ships (its decisions go into CLAUDE.md where they're rules).

## Decisions

- **Data-driven:** extend `core/models/game.ts` with `tagline`, `genre`, `images: { src; alt }[]` (first is the hero), `highlights: string[]`, `links: { label; url }[]`. Add `core/models/studio.ts` + `core/data/studio.ts` for the 21 Goblins block (name, blurb, site, socials). The page renders both; no hardcoded copy in `games.html`. Undo: revert the commit.
- **Order:** Hexing (released store page) first, then Taskbar, then Qwonks. Statuses: Hexing "Wishlist on Steam, demo for Next Fest Feb 2027"; Taskbar and Qwonks "In development" (Taskbar is a working title, say so).
- **Case studies:** add `projects.ts` entries for `taskbar` and `qwonks` (tech-centred, same shape as `hexing`), `link: '/projects/<id>'`. No GitHub links: those repos are private.
- **Professional tone:** no market/sales numbers, no internal ids, no "inspired by CrossFire" (say "round-based asymmetric stealth"). Taskbar's art is AI-generated: say nothing that implies hand-drawn art.
- **Images** are in `public/images/games/` (webp, max 1280 wide): `hexing-capsule`, `hexing-wave-clash`, `hexing-board`, `hexing-shop`, `hexing-skill-tree` (all already public on Steam), `taskbar-village`, `taskbar-village-panel`, `taskbar-world-map` (captured 2026-11-21 off-screen at 640x360). Qwonks has no image yet.

## Next steps

1. Qwonks screenshot: in `source/repos/Qwonks`, `pwsh -NoProfile -File .claude/skills/run-game/run-game.ps1 -OutDir <scratchpad>/qw -Commands "practice; wait 3; screenshot round"` (off-screen, muted; check the skill for the exact practice command), save as `public/images/games/qwonks-round.webp`.
2. Model, data, page markup/SCSS (hero image + 2-3 thumbnail gallery per game, highlight bullets, link buttons; studio header with socials). Update `games.spec.ts` to check every game has a title, at least one image and valid links.
3. Case studies in `projects.ts`; update CLAUDE.md's Architecture note on `core/data/` if a new data file is added; `public/sitemap.xml` and `public/llms.txt` get the new project routes.
4. `npm test && npm run build`, crop-screenshot `/games` once, commit locally (user asked for local changes; don't push until they say).

## Facts gathered

**21 Goblins** (publisher name; site https://21goblingames.github.io/). Socials: Discord https://21goblingames.github.io/discord, YouTube https://www.youtube.com/@21GoblinGames, TikTok https://www.tiktok.com/@twenty_one_goblin_games, Reddit https://www.reddit.com/user/21GoblinGames. Press contact is on the site, don't duplicate it.

**Hexing**: roguelite tower defense deckbuilder. Tagline "Build a living dungeon one hex at a time." Steam https://store.steampowered.com/app/4998470/Hexing/. Place camps that spawn monsters, earn gold from slain heroes, survive bigger waves, sign demonic pacts. Existing case study `/projects/hexing` stays as is.

**Taskbar** (working title; started 2026-11-05): a cozy idle RPG that lives on your desktop, set in a Japanese village. Suzu and her party gather, craft (smithing, cooking), fight yokai and level 13 skills while you work; earns while closed. Tech: Godot 4.7 C# (.NET 8); floating, resizable, click-through "ghost mode" window that docks above the taskbar; frame pacing that keeps idle CPU around 1-3% of a core; offline-first save with optional online hiscores, world boss and hunting parties via its own C# server; all text in CSV string files for EN/JA/ZH; ~1,200 unit tests.

**Qwonks** (started 2026-10-28): round-based multiplayer stealth FPS. Honk geese (translucent, melee) sneak in to plant a bomb; armed Quack ducks track them by sound. Pillars: sound is information, stealth is a skill, comedy supports the tactics, fair multiplayer. Tech: Godot 4.7 C# (.NET 8), ENet listen server with server-authoritative rules, UPnP port mapping for internet play (Steam lobbies planned), server-run bots, practice mode, engine-free rules layer with ~470 unit tests plus scripted in-game suites (host + client runs for replication), CI release builds from the changelog.
