# Morse Code Trainer — plan and design rules

Module at `/other-modules/morse-code`. Status (2026-12-01): **v1 on `master`; stages, character grid and reset history added 2026-12-01.**

## Next steps (delete when done)

1. The user plays it to judge feel and sound: the fixed drill view with history rows rolling straight into the next sound (rule 9), the type box, and codes under every letter.

**Offline works (checked 2026-12-01):** production build served from `dist/portfolio/browser`, one visit to `/other-modules/morse-code`, then server stopped and Chrome set offline: the reload came entirely from the service worker (document, `main`, styles, lazy chunks) and a drill started. Speech still needs an installed OS voice offline. A scratch static server must `path.resolve` its root on Windows, or every request falls through to `index.html` and nothing renders.

Headless checks: the scratch Chrome-protocol driver must stub `speechSynthesis` and `AudioContext`; `--mute-audio` does not silence the OS speech voice (user, 2026-12-01: "mute the site you're testing with").

Built differently from the plan below: there is no Farnsworth spacing in v1 (single characters don't need it; it comes back with code groups). Esc ends a drill, replacing the Ctrl/Enter×2 keys. In Type mode, a grid of on-screen buttons for the active characters works on phones.

## Purpose

Learn to recognise Morse letters and numbers **by ear, instantly**. You hear a character, name it, check yourself and grade it. Once the set you know is at 90%, the trainer offers you the next character. (User, 2026-12-01: "audio-first methodology. Present letters/numbers in logical fashion as per research and let them listen to them on repeat and grade themselves. speed is key. once they get 90% retention suggest next letter".)

## What the research says

1. **Learn sounds, never charts.** Ludwig Koch (1936) taught characters as sound shapes and found that learning from a visual chart of dots and dashes slows people down. CW Academy's method rests on each character having "a single unique sound", heard rather than counted. Sources: [Koch 1936 summary](https://longislandcwclub.org/wp-content/uploads/2022/11/EXECUTIVE-SUMMARY-KOCH-1936.pdf), [CWA Advisor Manual](https://cwops.org/wp-content/uploads/2021/07/CWA_Advisor_Manual.pdf).
2. **Full speed from day one.** Characters are sent fast so you can't count dits. CW Academy: "a character speed of 25wpm … Students need to be hearing the speed at a rate where it is difficult to count dits and dahs", with Farnsworth spacing for an effective speed that starts at 6 wpm. Source: [CW Academy Fundamental Curriculum v2.0](https://cwops.org/wp-content/uploads/2025/04/CW-Academy-Fundamental-Curriculum-v2.0.pdf).
3. **Koch method: start with 2 characters and add one at 90%.** Accuracy drops when a new character comes in, then climbs back past 90% before the next one is added. Koch reportedly got a class to 12 wpm copy in about 13.5–14 hours (sources disagree slightly). Sources: [KA1DDB Koch instructions](https://www.qsl.net/ka1ddb/kochinstructions.html), [Hackaday on Koch](https://hackaday.com/2020/02/21/learning-morse-code-the-ludwig-koch-way).
4. **Speed of recognition is the actual skill (ICR, Instant Character Recognition).** morsecode.world defines ICR as "a total response time of less than 600ms", and its adaptive trainer uses self-grading (Y/N keys after you say the letter) and favours the characters you are slowest at. Source: [Adaptive ICR Trainer](https://morsecode.world/international/trainer/adaptive-icr.html).
5. **Spaced practice works better.** Koch: "The more number of repetitions are distributed, spaced apart in time, the faster one learns and the better one retains." Short daily sessions are better than one long session (CW Academy homework is a few minutes per exercise, every day).
6. **Gap in the evidence:** I found no peer-reviewed modern study of the Koch order or the 90% threshold. Both are long-standing practice (LCWO, G4FON, CW Academy, morsecode.world), not tested science. Neither the 1936 report nor its summary gives the order; the common one comes from G4FON and LCWO.

## Design rules (my calls, 2026-12-01; change any of them)

1. **Character order: LCWO Koch order, letters and numbers only.** The order is `K M U R E S N A P T L W I J Z F O Y V G 5 Q 9 2 H 3 8 B 4 7 C 1 D 6 0 X`, which is LCWO's order with `. = , / ?` removed, since the user asked for letters and numbers. It starts with K and M: two medium-length shapes that sound nothing alike. E and T (single elements) come later, because hearing them first teaches nothing. Punctuation is a data flag (`punctuation: true` on those entries) and can be switched on later.
2. **Every letter on screen shows its code under it.** User, 2026-12-01: "show code under letters in drill screen", an "All characters" grid like the kana one "with their code under them", then "show their code under the letters in all screens". So codes sit under the revealed letter (drill, learn, listen), the grid, the setup chips, the results chips, the offer banner and the Type-mode answer buttons. The hidden "?" during a round never shows one. **Trade-off:** codes on the answer buttons let a learner match by counting dits, which research point 1 warns against. If that becomes a crutch, drop `key-code` from the answer buttons.
3. **Stages: one character each** (user, 2026-12-01: "Stage should add the 1 next letter"; this replaces the earlier groups of 2–5). `KOCH_STAGES` in `morse-chars.ts` is stage 1 = K M, then one stage per next character in `KOCH_ORDER` (40 stages, punctuation `. , ? / =` last). The − / + stepper sets the active set to the first N stages. Any active set is allowed (minimum 2).
4. **The order is not official.** User asked 2026-12-01 "Is the order here the official order?" No: no official Koch order exists and Koch's own 1936 order isn't preserved (research point 6). This is LCWO's order (from G4FON), the most widely used, with its punctuation moved to the end.
5. **Reset history** (user, 2026-12-01) erases stats and answers, keeping the chosen characters and settings. It sits under the grid with a confirm step.
6. **Audio: Web Audio API sine tone, 600 Hz default (450–800 adjustable), 5 ms raised-cosine ramps** so the tone doesn't click. Character speed defaults to **20 wpm** (dit = 1200/wpm = 60 ms), adjustable from 15 to 30. It's slightly gentler than CW Academy's 25 and still too fast to count. Farnsworth gaps use the ARRL formula: `ta = (60c − 37.2s) / (c·s)` seconds, character gap = 3·ta/19, word gap = 7·ta/19.
7. **Spoken answer:** after a reveal, the browser's `speechSynthesis` says the character ("Kay", "Five"). This is the call-and-response style of Morse Code Ninja, and it keeps the loop audio-first. It can be turned off. Where no voice is installed it is skipped quietly.
8. **Type mode is the default; self-grading is the option** (user, 2026-12-01: "should look more like a textbox - i didnt realize i could type there. Use typing mode by default"). The drill shows a real text box ("Type what you hear"), focused each round on mouse/keyboard devices; on touch screens it isn't auto-focused so the on-screen keyboard doesn't cover the answer buttons. Keys pressed anywhere on the page also answer. Self-grading (Reveal, then ✓/✗, as on morsecode.world) is the other choice on the main card's mode toggle.
9. **The drill view never changes; answers roll straight into the next sound** (user, 2026-12-01, after several misses: "speed design. DONT CHANGE THE VIEW OF THE GAME bro. i said it multiple times. Have some history rows below or something but keep the view the same. roll right into the next letter/sound seamlessly for speed"). The big "?", Replay button, type box and answer buttons stay put the whole drill. Each answer lands as a row in a history list below (newest on top, last 8 kept, height reserved so nothing shifts): letter, code, verdict, time. A right typed answer starts the next sound immediately; a miss first lets the voice say the right letter (if voice is on), then rolls on. No timer ever changes the screen: past the time limit the "?" just waits, and Space or Replay plays the sound again. Self-grade mode: Enter reveals into the top history row and the Reveal button becomes ✓/✗ in the same slot; grading rolls on at once. No pause, no Next. During a drill the add-next offer (rule 11) appears under the history, never above the "?".
10. **Speed counts toward the score.** A "good" answer is a correct one given within the **time limit (default 2.0 s from the end of the tone; adjustable 0.8–3 s)**. 2 s matches CW Academy's 6 wpm start, about one character every two seconds. Running past it changes nothing on screen (rule 9); a right answer after it scores "Right but slow", not good, and replays don't reset the clock. Answers under **1.0 s are marked "instant"**, a goal that sits just above the 600 ms ICR target once you add the button press.
11. **The next character is offered, never added automatically.** When the gate below is met, a banner reads "90% on 6 characters — add **A**?" with buttons [Add A] and [Keep practising]. You can also add or remove characters by hand at any time. **The drill always has a "+ Add U" button** next to End session (user, 2026-12-01: "drill screen should be able to add next letter"). Adding from a drill (that button or the offer) keeps drilling: no jump to Learn (rule 9). The new character gets its 30% share of draws. Adding outside a drill opens Learn.
12. **Module group:** add a new `ModuleGroup` value, `'Radio'`.

## Readiness gate ("90% retention")

All of these must hold for the active set:

- At least **50 graded answers** since the last character was added. This gives the post-unlock dip time to recover.
- **≥ 90% good** (correct and within the time limit) over the **last 50 answers**.
- **Every active character** has at least 5 attempts among its last 10, with ≥ 80% good. One weak letter can't hide behind easy ones.
- **At least 20 of those 50 answers are from today's session.** This makes the gate measure retention after a break, not only short-term recall, since yesterday's streak alone can't unlock a character.

The numbers live in one exported config object in the engine, so they are easy to tune once the user has played it.

## Screens

1. **Home/setup.** Shows the active set as chips with a per-character good% and median time, the next character in line, a Start button, and settings (speed, tone, time limit, voice on/off, self-grade/type).
2. **Learn new character.** Opens automatically when a character is added. It plays the tone, then the voice says the letter, on a loop with a short gap: "listen on repeat". Tap to stop, then "Start drill".
3. **Drill (the core loop).**
   1. A random character from the active set plays.
   2. Type mode (default): type or tap the letter. It is graded, added to the history rows below, and the next character plays at once. Space replays.
   3. Self-grade mode: name it, press **Reveal** (Enter); the letter and code go into the top history row; grade **✓** (J/→) or **✗** (F/←) and the next one plays.
   - A small bar shows the rolling 50-answer good%, with the 90% mark on it.
   - Esc ends the session.
4. **Listen mode** (passive, no grading). Loops tone → pause → voice through the active set, for practice while walking or commuting. It is cheap to build on the same player.
5. **Results.** Shows good%, instant%, median time, slowest and most-missed characters, and the readiness status ("12 more good answers to unlock").

## Character selection

The selector reuses the weighted-Laplace pattern from `note-selector.ts`, with these adjustments:

- Weight = (misses + 1) / (attempts + 2), plus a **slowness** term (median time ÷ time limit), plus a **staleness** boost for characters not heard recently (spaced practice).
- While a new character has fewer than 20 attempts, it gets about 30% of draws, so it is heard a lot without flooding the session.
- **Random, repeats allowed, at most 3 in a row** (user, 2026-12-01: "the pattern is too easy its always just KMKMKM… it should be a bit random"). The old no-repeat rule turned two characters into strict alternation, so you could answer without listening.

## Phones

- Big thumb buttons: Reveal, then ✓ / ✗ side by side. Mobile layout rules from Phrase Cards apply (no horizontal scroll, works in landscape).
- `AudioContext` is created and resumed on the first tap, as browsers require. On iOS the hardware silent switch mutes Web Audio; the setup screen shows a one-line note about it.
- Wake Lock is held during a drill (same helper approach as Phrase Cards).
- Works offline through the existing `/other-modules/` service worker. Tones are synthesised, so there are no audio files; voice depends on the device having one installed.

## Files (follows the Other Modules blueprint)

- `core/models/MorseChar.ts`: `{ char, code, kochIndex, spoken, punctuation? }`.
- `core/models/MorseStats.ts`: per character, `{ attempts, good, recent: {good, ms, at}[] }` (last 10), plus a session summary.
- `core/data/morse-chars.ts`: `KOCH_ORDER`, the code table, and spoken names.
- `pages/morse-code/`:
  - `morse-timing.ts`: character + wpm + Farnsworth → list of on/off durations. Pure.
  - `morse-readiness.ts`: the gate above. Pure.
  - `morse-selector.ts`: picks the next character. Pure.
  - `morse-storage.ts`: localStorage `other-modules-morse:*` (settings, active count, stats, sessions).
  - `morse-audio.ts`: thin Web Audio and speechSynthesis wrapper. The only untested file; it is mocked in the component spec.
  - `morse-code.ts/.html/.scss`: page with viewState `'setup' | 'learn' | 'drill' | 'listen' | 'results'`.
- Specs: timing (PARIS = 50 dits at the given wpm; Farnsworth gaps), data (36 unique characters, valid codes, order complete), readiness (each gate condition, plus the post-unlock reset), selector (repeats allowed, run cap, new-character share, weighting), storage (round trip and corrupt-data fallback), and component create.
- Registration: the `Module.ts` group, a `modules.ts` entry, the route in `other-modules.routes.ts`, and a case study in `src/app/core/data/projects.ts` (focus on the tech: Web Audio scheduling, the Koch gate, adaptive selection).

## Later (not in v1)

1. **Code groups / copy practice:** random groups of 3–5 characters from the active set at Farnsworth effective speed, typed back (the real Koch exercise). Add once single-character ICR feels solid.
2. **Words and callsigns** (common English and ham words, like CW Academy's later homework).
3. **Speed ramp:** offer +2 wpm character speed once the whole set is at 90%.
4. **Punctuation and prosigns** (`. , ? / =`, `<BT>`, `<AR>`, `<SK>`).
5. **Sending practice** with a tap key on screen, graded by timing.
6. **Mic answers** (say the letter, like morsecode.world). Speech recognition is unreliable and Chrome-only, so it stays deferred.

## Ideas (not requested)

- A daily streak and "minutes today" counter, since short daily sessions are the method.
