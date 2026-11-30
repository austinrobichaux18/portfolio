import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ALL_GROUPS, JapanesePhraseCards, filterGroups } from './japanese-phrase-cards';
import { PHRASE_CARD_GROUPS } from '../../core/data/japanese-phrase-cards';
import { parseFurigana, plainJapanese } from './furigana';

/** Visible base text of a node, without the furigana readings. */
function baseText(node: Element | null): string {
  const copy = node!.cloneNode(true) as Element;
  copy.querySelectorAll('rt').forEach((rt) => rt.remove());
  return copy.textContent!.replace(/\s+/g, '');
}

describe('PHRASE_CARD_GROUPS data', () => {
  it('has unique group ids and unique Japanese per group', () => {
    const ids = PHRASE_CARD_GROUPS.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const g of PHRASE_CARD_GROUPS) {
      const ja = g.phrases.map((p) => p.ja);
      expect(new Set(ja).size).toBe(ja.length);
    }
  });

  it('gives every phrase a unique card number', () => {
    const nos = PHRASE_CARD_GROUPS.flatMap((g) => g.phrases.map((p) => p.no));
    expect(nos.every((n) => Number.isInteger(n) && n > 0)).toBe(true);
    expect(new Set(nos).size).toBe(nos.length);
  });

  it('gives every kanji a furigana reading', () => {
    for (const g of PHRASE_CARD_GROUPS) {
      for (const p of g.phrases) {
        for (const seg of parseFurigana(p.ja)) {
          if (seg.reading) expect(seg.reading).toMatch(/^[\p{Script=Hiragana}ー]+$/u);
          else expect(seg.text, p.ja).not.toMatch(/[\p{Script=Han}々]/u);
        }
      }
    }
  });

  it('gives answers 2-3 replies, each with Japanese, English and furigana', () => {
    const withAnswers = PHRASE_CARD_GROUPS.flatMap((g) => g.phrases).filter((p) => p.answers);
    expect(withAnswers.length).toBeGreaterThan(0);
    for (const p of withAnswers) {
      expect(p.answers!.length, p.en).toBeGreaterThanOrEqual(2);
      expect(p.answers!.length, p.en).toBeLessThanOrEqual(3);
      for (const a of p.answers!) {
        expect(a.en.trim()).not.toBe('');
        for (const seg of parseFurigana(a.ja)) {
          if (!seg.reading) expect(seg.text, a.ja).not.toMatch(/[\p{Script=Han}々]/u);
        }
      }
    }
  });

  it('every phrase has Japanese, romaji and English', () => {
    for (const g of PHRASE_CARD_GROUPS) {
      for (const p of g.phrases) {
        expect(p.ja.trim()).not.toBe('');
        expect(p.romaji.trim()).not.toBe('');
        expect(p.en.trim()).not.toBe('');
      }
    }
  });
});

describe('furigana markup', () => {
  it('splits marked kanji runs from plain kana', () => {
    expect(parseFurigana('{英語|えいご}を{話|はな}せますか？')).toEqual([
      { text: '英語', reading: 'えいご' },
      { text: 'を' },
      { text: '話', reading: 'はな' },
      { text: 'せますか？' },
    ]);
    expect(plainJapanese('{英語|えいご}を{話|はな}せますか？')).toBe('英語を話せますか？');
  });
});

describe('filterGroups', () => {
  it('matches English, romaji or Japanese case-insensitively', () => {
    const byEn = filterGroups(PHRASE_CARD_GROUPS, ALL_GROUPS, 'BATHROOM');
    expect(byEn.flatMap((g) => g.phrases).map((p) => p.ja)).toContain('トイレはどこですか？');
    expect(filterGroups(PHRASE_CARD_GROUPS, ALL_GROUPS, 'ikura').length).toBeGreaterThan(0);
    expect(filterGroups(PHRASE_CARD_GROUPS, ALL_GROUPS, 'おすすめ').length).toBeGreaterThan(0);
    expect(filterGroups(PHRASE_CARD_GROUPS, ALL_GROUPS, '観光客').length).toBe(1);
  });

  it('finds a card by number, with or without #', () => {
    const target = PHRASE_CARD_GROUPS[1].phrases[0];
    for (const q of [String(target.no), `#${target.no}`]) {
      expect(filterGroups(PHRASE_CARD_GROUPS, ALL_GROUPS, q).flatMap((g) => g.phrases)).toEqual([
        target,
      ]);
    }
  });

  it('limits to one group and drops empty groups', () => {
    expect(filterGroups(PHRASE_CARD_GROUPS, 'hotel', '').map((g) => g.id)).toEqual(['hotel']);
    expect(filterGroups(PHRASE_CARD_GROUPS, 'hotel', 'bathroom')).toEqual([]);
  });
});

describe('JapanesePhraseCards', () => {
  let fixture: ComponentFixture<JapanesePhraseCards>;
  let el: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JapanesePhraseCards],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(JapanesePhraseCards);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('renders every phrase as a card', () => {
    const total = PHRASE_CARD_GROUPS.reduce((n, g) => n + g.phrases.length, 0);
    expect(el.querySelectorAll('.phrase-card').length).toBe(total);
  });

  it('renders kanji with furigana above them', () => {
    const rubies = Array.from(el.querySelectorAll('.ja ruby'));
    const english = rubies.find((r) => baseText(r) === '英語');
    expect(english?.querySelector('rt')?.textContent).toBe('えいご');
  });

  it('does not open show mode when the tap ends a text selection', async () => {
    const spy = vi.spyOn(window, 'getSelection').mockReturnValue({
      toString: () => 'トイレ',
    } as Selection);
    el.querySelector<HTMLElement>('.phrase-card')!.click();
    await fixture.whenStable();
    expect(el.querySelector('.show-overlay')).toBeNull();
    spy.mockRestore();
  });

  it('opens show mode on tap, steps with wrap-around, and closes on Escape', async () => {
    el.querySelector<HTMLElement>('.phrase-card')!.click();
    await fixture.whenStable();
    expect(baseText(el.querySelector('.show-ja'))).toBe(
      plainJapanese(PHRASE_CARD_GROUPS[0].phrases[0].ja),
    );

    fixture.componentInstance.step(-1);
    await fixture.whenStable();
    const last = PHRASE_CARD_GROUPS.at(-1)!.phrases.at(-1)!;
    expect(baseText(el.querySelector('.show-ja'))).toBe(plainJapanese(last.ja));

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(el.querySelector('.show-overlay')).toBeNull();
  });

  it('shows pointable answers in show mode; tapping one highlights it without closing', async () => {
    const card = PHRASE_CARD_GROUPS.flatMap((g) => g.phrases).find((p) => p.no === 109)!;
    fixture.componentInstance.show(card);
    await fixture.whenStable();
    const answers = el.querySelectorAll<HTMLElement>('.show-answer');
    expect(answers.length).toBe(card.answers!.length);

    answers[1].click();
    await fixture.whenStable();
    expect(el.querySelector('.show-overlay')).not.toBeNull();
    expect(answers[1].classList).toContain('picked');

    fixture.componentInstance.step(1);
    await fixture.whenStable();
    expect(fixture.componentInstance.pickedAnswer()).toBeNull();
  });

  it('converts the yen panel to the chosen currency', async () => {
    const rate = () => el.querySelector('.yen-rate')!.textContent!;
    expect(rate()).toContain('$');
    const eur = Array.from(el.querySelectorAll<HTMLButtonElement>('.yen-panel .chip')).find(
      (b) => b.textContent!.trim() === 'EUR',
    )!;
    eur.click();
    await fixture.whenStable();
    expect(rate()).toContain('€');
    expect(el.querySelectorAll('.price').length).toBeGreaterThan(0);
  });
});
