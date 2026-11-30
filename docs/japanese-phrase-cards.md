# Japanese Travel Phrase Cards — design rules

Module at `/other-modules/japanese-phrase-cards`. Data: `src/other-modules/app/core/data/japanese-phrase-cards.ts`; page: `src/other-modules/app/pages/japanese-phrase-cards/`.

## Purpose

Cards you hold up to a local: they read the Japanese, you read the English. Not a translator (user, 2026-11-30: "we wont make an actual translator. just these 'cards' with eng and jap on them").

## Rules (user decisions)

- **Name:** "Japanese Travel Phrase Cards" (2026-11-30, user asked for a better name than "Common Phrase / Quick Translator").
- **Large on mobile** so you can gesture with the phone (2026-11-30). Tapping a card opens a full-screen show mode with prev/next.
- **Show mode uses the page's dark palette, not white** (2026-11-30: "big cards should be same color scheme as page not just white").
- **Filter chips wrap onto rows on mobile, no horizontal scroll** (2026-11-30: "filters should scale vertically instead of horizontal").
- **Two cards side by side on mobile** (2026-11-30: "2 cards side by side on mobile").
- **Furigana on every kanji**, list cards and show mode (2026-11-30: "add furigana to all the kanji on this page and full screen card"). Mark readings inline in data as `{漢字|かんじ}`; the spec fails if a kanji has no reading.

- **Text is copyable**, list cards and show mode (2026-11-30: "let the text be copyable"). Cards are `role="button"` elements, not `<button>`s (phones can't select text inside a button); a tap that ends a selection doesn't open or close show mode. Furigana is `user-select: none` so copies are clean Japanese.
- **Card number top right, unique and searchable** (2026-11-30: "add a number to the cards at top right unique and searchable on it"). Numbers live in the data as `no`, are permanent (a new phrase takes the next unused number, never renumber), and the spec checks uniqueness. A query of just digits, with or without `#`, finds that exact card.

## Open ideas (not requested)

- Light/dark toggle in show mode if dark is hard to read in sunlight.
- Hide notes or furigana on the small mobile cards if they look cramped.
