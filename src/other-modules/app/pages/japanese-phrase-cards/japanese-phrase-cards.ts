/**
 * Japanese Travel Phrase Cards: searchable, filterable phrase cards with a full-screen "show" mode to
 * hold up to a local (screen kept awake), under a yen panel (converter plus typical prices in a chosen
 * home currency). Starred cards and the traveler's own text cards are kept in this browser.
 */
import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  DestroyRef,
  HostListener,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHRASE_CARD_GROUPS } from '../../core/data/japanese-phrase-cards';
import { HOME_CURRENCIES, RATES_DATE, ROUND_YEN, YEN_PRICES } from '../../core/data/yen-prices';
import { PhraseCard, PhraseCardGroup } from '../../core/models/PhraseCard';
import { FuriganaPipe, plainJapanese } from './furigana';
import { formatMoney, formatYen, formatYenShort, yenTo } from './yen';

const CURRENCY_KEY = 'phrase-cards.currency';
const STARRED_KEY = 'phrase-cards.starred';
const MINE_KEY = 'phrase-cards.mine';

/** A list of strings kept in localStorage; empty if storage is blocked or holds junk. */
function loadList(key: string): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveList(key: string, list: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // storage blocked: works for this visit only
  }
}

/** The traveler's own text as a card: shown big like a phrase, numberless (no = 0), no English. */
export function myCard(text: string): PhraseCard {
  return { no: 0, ja: text, romaji: '', en: '' };
}

/** Widest line of a card in full-width characters (ASCII counts ~0.6, furigana markup ignored), so
 *  show mode can size the text to fit: My Cards always, phrase cards in phone landscape. */
export function widestLine(text: string): number {
  const widths = plainJapanese(text)
    .split(/[\s　]+/)
    .map((line) => [...line].reduce((w, ch) => w + (ch.charCodeAt(0) < 0x80 ? 0.6 : 1), 0));
  return Math.max(1, ...widths);
}

/** "My Cards" and "Starred" groups (when non-empty) ahead of the phrase groups. */
export function withPersonalGroups(
  groups: PhraseCardGroup[],
  mine: string[],
  starred: string[],
): PhraseCardGroup[] {
  const starredPhrases = groups.flatMap((g) => g.phrases).filter((p) => starred.includes(p.ja));
  return [
    ...(mine.length ? [{ id: 'mine', title: 'My Cards', phrases: mine.map(myCard) }] : []),
    ...(starredPhrases.length
      ? [{ id: 'starred', title: '★ Starred', phrases: starredPhrases }]
      : []),
    ...groups,
  ];
}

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
  /** Japanese of the starred phrases (stable across renumbering). */
  readonly starred = signal(loadList(STARRED_KEY));
  /** Text of the traveler's own cards, e.g. a hotel address. */
  readonly mine = signal(loadList(MINE_KEY));
  readonly groups = computed(() =>
    withPersonalGroups(PHRASE_CARD_GROUPS, this.mine(), this.starred()),
  );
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
  readonly visibleGroups = computed(() =>
    filterGroups(this.groups(), this.groupId(), this.query()),
  );
  /** Visible phrases in display order, so show mode can step through them. */
  readonly visiblePhrases = computed(() => this.visibleGroups().flatMap((g) => g.phrases));

  /** Index into visiblePhrases of the card being shown full-screen, or null. */
  readonly shownIndex = signal<number | null>(null);
  readonly shown = computed<PhraseCard | null>(() => {
    const i = this.shownIndex();
    return i === null ? null : (this.visiblePhrases()[i] ?? null);
  });

  private wakeLock: WakeLockSentinel | null = null;

  constructor() {
    // Keep the screen on while a card is held up, so it doesn't dim mid-read.
    effect(() => (this.shown() ? this.keepAwake() : this.releaseWake()));
    const onVisible = () => {
      if (document.visibilityState === 'visible' && this.shown()) this.keepAwake();
    };
    document.addEventListener('visibilitychange', onVisible);
    inject(DestroyRef).onDestroy(() => {
      document.removeEventListener('visibilitychange', onVisible);
      this.releaseWake();
    });
  }

  private keepAwake(): void {
    if (this.wakeLock && !this.wakeLock.released) return;
    navigator.wakeLock
      ?.request('screen')
      .then((lock) => {
        if (this.shown()) this.wakeLock = lock;
        else lock.release();
      })
      .catch(() => {
        // not allowed (low battery, unsupported): the screen just follows its normal timeout
      });
  }

  private releaseWake(): void {
    this.wakeLock?.release().catch(() => {});
    this.wakeLock = null;
  }

  readonly widestLine = widestLine;

  isStarred(phrase: PhraseCard): boolean {
    return this.starred().includes(phrase.ja);
  }

  toggleStar(phrase: PhraseCard): void {
    const keep = this.shown();
    const list = this.isStarred(phrase)
      ? this.starred().filter((ja) => ja !== phrase.ja)
      : [...this.starred(), phrase.ja];
    this.starred.set(list);
    saveList(STARRED_KEY, list);
    this.reshow(keep);
  }

  /** Adds the textarea's text as the traveler's own card and clears it. */
  addMine(box: HTMLTextAreaElement): void {
    const t = box.value.trim();
    if (!t) return;
    const list = [...this.mine().filter((m) => m !== t), t];
    this.mine.set(list);
    saveList(MINE_KEY, list);
    box.value = '';
  }

  deleteMine(phrase: PhraseCard): void {
    const list = this.mine().filter((m) => m !== phrase.ja);
    this.mine.set(list);
    saveList(MINE_KEY, list);
    this.close();
  }

  /** Re-points show mode at the same card after the visible list changed under it. */
  private reshow(phrase: PhraseCard | null): void {
    if (!phrase) return;
    const i = this.visiblePhrases().findIndex((p) => p.ja === phrase.ja && p.no === phrase.no);
    this.shownIndex.set(i < 0 ? null : i);
  }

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
