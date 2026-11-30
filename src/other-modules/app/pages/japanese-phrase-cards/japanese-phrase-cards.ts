/**
 * Japanese Travel Phrase Cards: searchable, filterable phrase cards with a full-screen "show" mode to
 * hold up to a local, under a yen panel (converter plus typical prices in a chosen home currency).
 */
import { NgTemplateOutlet } from '@angular/common';
import { Component, HostListener, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHRASE_CARD_GROUPS } from '../../core/data/japanese-phrase-cards';
import { HOME_CURRENCIES, RATES_DATE, ROUND_YEN, YEN_PRICES } from '../../core/data/yen-prices';
import { PhraseCard, PhraseCardGroup } from '../../core/models/PhraseCard';
import { FuriganaPipe, plainJapanese } from './furigana';
import { formatMoney, formatYen, formatYenShort, yenTo } from './yen';

const CURRENCY_KEY = 'phrase-cards.currency';

function savedCurrency(): string {
  try {
    const code = localStorage.getItem(CURRENCY_KEY);
    if (HOME_CURRENCIES.some((c) => c.code === code)) return code!;
  } catch {
    // storage blocked: fall back to the default
  }
  return HOME_CURRENCIES[0].code;
}

export const ALL_GROUPS = 'all';

/**
 * Groups whose phrases match the filter, dropping empty groups. A number query ("12" or "#12") finds
 * that card; otherwise case-insensitive over en, romaji and ja.
 */
export function filterGroups(
  groups: PhraseCardGroup[],
  groupId: string,
  query: string,
): PhraseCardGroup[] {
  const q = query.trim().toLowerCase();
  const no = /^#?\d+$/.test(q) ? Number(q.replace('#', '')) : null;
  return groups
    .filter((g) => groupId === ALL_GROUPS || g.id === groupId)
    .map((g) => ({
      ...g,
      phrases: q
        ? g.phrases.filter((p) =>
            no !== null
              ? p.no === no
              : p.en.toLowerCase().includes(q) ||
                p.romaji.toLowerCase().includes(q) ||
                plainJapanese(p.ja).includes(q),
          )
        : g.phrases,
    }))
    .filter((g) => g.phrases.length > 0);
}

@Component({
  selector: 'app-japanese-phrase-cards',
  imports: [RouterLink, NgTemplateOutlet, FuriganaPipe],
  templateUrl: './japanese-phrase-cards.html',
  styleUrl: './japanese-phrase-cards.scss',
})
export class JapanesePhraseCards {
  readonly groups = PHRASE_CARD_GROUPS;
  /** Shown above a question's answers in show mode: "Please point to your answer". */
  readonly pointPrompt = '{答|こた}えを{指|ゆび}さしてください';
  readonly allGroups = ALL_GROUPS;

  readonly currencies = HOME_CURRENCIES;
  readonly prices = YEN_PRICES;
  readonly roundYen = ROUND_YEN;
  readonly ratesDate = RATES_DATE;
  readonly formatYen = formatYen;
  readonly formatYenShort = formatYenShort;

  readonly currencyCode = signal(savedCurrency());
  readonly currency = computed(
    () => HOME_CURRENCIES.find((c) => c.code === this.currencyCode()) ?? HOME_CURRENCIES[0],
  );
  /** Yen typed into the converter. */
  readonly yenAmount = signal(1000);

  readonly groupId = signal<string>(ALL_GROUPS);
  readonly query = signal('');
  readonly visibleGroups = computed(() => filterGroups(this.groups, this.groupId(), this.query()));
  /** Visible phrases in display order, so show mode can step through them. */
  readonly visiblePhrases = computed(() => this.visibleGroups().flatMap((g) => g.phrases));

  /** Index into visiblePhrases of the card being shown full-screen, or null. */
  readonly shownIndex = signal<number | null>(null);
  readonly shown = computed<PhraseCard | null>(() => {
    const i = this.shownIndex();
    return i === null ? null : (this.visiblePhrases()[i] ?? null);
  });

  /** An amount of yen shown in the chosen home currency. */
  inHome(yen: number): string {
    return formatMoney(yenTo(yen, this.currency()), this.currency());
  }

  /** Yen for one unit of the home currency, e.g. "¥160" for 1 USD. */
  oneHomeInYen(): string {
    return formatYen(1 / yenTo(1, this.currency()));
  }

  setCurrency(code: string): void {
    this.currencyCode.set(code);
    try {
      localStorage.setItem(CURRENCY_KEY, code);
    } catch {
      // storage blocked: the choice just won't be remembered
    }
  }

  setYenAmount(value: string): void {
    const n = Number(value.replace(/[^\d.]/g, ''));
    this.yenAmount.set(Number.isFinite(n) ? n : 0);
  }

  setQuery(value: string): void {
    this.query.set(value);
  }

  /** Index of the answer the local tapped in show mode, highlighted so the traveler can see it. */
  readonly pickedAnswer = signal<number | null>(null);

  show(phrase: PhraseCard): void {
    this.pickedAnswer.set(null);
    this.shownIndex.set(this.visiblePhrases().indexOf(phrase));
  }

  /** The English answers on one line, for the small list card. */
  answerList(phrase: PhraseCard): string {
    return (phrase.answers ?? []).map((a) => a.en).join(' / ');
  }

  pickAnswer(i: number): void {
    this.pickedAnswer.set(this.pickedAnswer() === i ? null : i);
  }

  /** Runs a tap action, unless the tap ended a text selection (so text stays copyable). */
  unlessSelecting<A extends unknown[]>(action: (...args: A) => void, ...args: A): void {
    if (window.getSelection()?.toString()) return;
    action.apply(this, args);
  }

  close(): void {
    this.shownIndex.set(null);
  }

  step(delta: number): void {
    const i = this.shownIndex();
    if (i === null) return;
    const n = this.visiblePhrases().length;
    this.pickedAnswer.set(null);
    this.shownIndex.set((i + delta + n) % n);
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if (this.shownIndex() === null) return;
    if (event.key === 'Escape') this.close();
    else if (event.key === 'ArrowRight') this.step(1);
    else if (event.key === 'ArrowLeft') this.step(-1);
  }
}
