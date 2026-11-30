# Japanese Travel Phrase Cards — design rules

Module at `/other-modules/japanese-phrase-cards`. Data: `src/other-modules/app/core/data/japanese-phrase-cards.ts` (phrases) and `yen-prices.ts` (rates and prices); page: `src/other-modules/app/pages/japanese-phrase-cards/`.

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
- **Card number top right, unique and searchable** (2026-11-30: "add a number to the cards at top right unique and searchable on it"). Numbers run 1, 2, 3… in page order with no gaps (2026-11-30: "reset the numbers so order is 1->x bc noone has used this"); the data file assigns `no` from position, so adding or removing a card renumbers the ones after it. A query of just digits, with or without `#`, finds that exact card.

- **Pointable answers on questions with a few common replies** (2026-11-30: "for questions that would have a common answer like this one, we should have the two/three answers common on the big card they can point to"). Data field `answers` (2-3 replies, Japanese + English, spec-checked); show mode renders them as big tiles under "答えを指さしてください" and a tap highlights one. Yes/no questions get them too when the replies are predictable (2026-11-30: "check every card for common answers and add them if so, like 107"); skip open questions (recommendations, where is X, what is this) and plain requests. Keep only replies that carry real information a nod, head shake or pointing can't give: times, amounts, conditions like "needs booking" or "fish stock" (2026-11-30: "only keep ones that are actually useful/likely to come up and give us meaningful information"). Plain yes / no / wait / this-way replies don't get tiles. Tiles replace "listen for…" notes. Answer choices never go inside the question text.
- **Keep cards short and simple** (2026-11-30, on the card "Cash only, or can I pay by card?": "Can 109 be simpler? its kinda complicated"). One short question per card; the choices go in `answers`. The card-payment card became "カードは使えますか？" and replaced two duplicate Shopping cards.

- **"Ask a Local" is about local experience, not tourism** (2026-11-30: "I will be wanting to ask locals where to go eat, where to go visit, what to do etc not tourism experience but local experience"). Cards ask what the person likes or where locals go, never for "sightseeing spots" or souvenirs. One card per need; overlapping cards get cut (souvenir, most popular and a duplicate "how much" were removed).

- **Yen panel at the top of the page** (2026-11-30: "Add to top of this page yen to usd (and top 5 other currencies like euro probably) but also useful amounts... Use real data from common ish prices for things"). Currencies: USD (default), then EUR, GBP, CNY, AUD, CAD, the five most-traded after USD and JPY; the choice is remembered per browser. A yen converter plus typical prices, cheapest first, each with a source note.
  - Rates are ECB reference rates hardcoded with their date (`RATES_DATE`), not fetched live, so the page has no outside dependency. Refresh them from the ECB daily XML linked in `yen-prices.ts`.
  - Prices come from real 2026 sources (kanko-map.com Japan Travel Price Index, 2026 Tokyo budget guides). The izakaya dinner and business hotel figures are typical ranges, not from an itemized index.
  - A strip of round amounts, ¥100 ¥500 ¥1k ¥5k ¥10k (the coins and notes you hold), each converted (2026-11-30: "also add a flat like 1k yen = xx"). Short "k" labels keep five across at 360px.
  - On phones the prices are one line each with the notes hidden, so the panel doesn't bury the cards; the desktop shows tiles with notes.

- **Show mode works in phone landscape** (2026-11-30: "make mobile landscape mode for big card look decent, rn it looks bad"). Under `orientation: landscape` and `max-height: 500px`, Prev/Close/Next become a column on the right, and the Japanese sizes to fit one line (`--line-chars` from `widestLine()`, capped at 14 chars and 17vh) so the English and answer tiles stay on screen. Portrait is unchanged.
- **Screen stays awake in show mode** via the Wake Lock API (2026-11-30, user picked it from suggestions). Released on close; silently skipped where unsupported.
- **Star cards and add your own** (2026-11-30). Star/unstar from show mode's top-left button; starred cards (keyed by their Japanese, so renumbering is safe) appear in a "★ Starred" group at the top. "Add your own card" under the filters makes a numberless "My Cards" text card (hotel address, station name), deleted from show mode. Both live in localStorage only.
  - My Card text keeps the user's line breaks and only breaks at spaces (`.own-text`: `word-break: keep-all`), because a mid-word break turned 東京都 into 東 / 京都, which reads as Kyoto. Show mode sizes it so the widest line fits (`widestLine()` → `--line-chars`, in `cqi` of the card), so block numbers like 1-2-3 don't split.
- **Offline for Other Modules only** (2026-11-30, user asked "can it only cache the other-modules and their children"). `@angular/service-worker` (`ngsw-config.json`, production builds only) is registered with scope `/other-modules/` by `src/other-modules/app/offline-cache.ts`, which runs when an `/other-modules` route first activates. Main-site pages are never served from cache; a controlled Other Modules page picks up a new deploy on its next load.

## Ideas (not requested)

- Light/dark toggle in show mode if dark is hard to read in sunlight.
- Hide notes or furigana on the small mobile cards if they look cramped.
- Collapse the yen panel by default on phones if it's in the way when you come back to the page.
