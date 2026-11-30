import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ALL_GROUPS, JapanesePhraseCards, filterGroups } from './japanese-phrase-cards';
import { PHRASE_CARD_GROUPS } from '../../core/data/japanese-phrase-cards';

describe('PHRASE_CARD_GROUPS data', () => {
  it('has unique group ids and unique Japanese per group', () => {
    const ids = PHRASE_CARD_GROUPS.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const g of PHRASE_CARD_GROUPS) {
      const ja = g.phrases.map((p) => p.ja);
      expect(new Set(ja).size).toBe(ja.length);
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

describe('filterGroups', () => {
  it('matches English, romaji or Japanese case-insensitively', () => {
    const byEn = filterGroups(PHRASE_CARD_GROUPS, ALL_GROUPS, 'BATHROOM');
    expect(byEn.flatMap((g) => g.phrases).map((p) => p.ja)).toContain('トイレはどこですか？');
    expect(filterGroups(PHRASE_CARD_GROUPS, ALL_GROUPS, 'ikura').length).toBeGreaterThan(0);
    expect(filterGroups(PHRASE_CARD_GROUPS, ALL_GROUPS, 'おすすめ').length).toBeGreaterThan(0);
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

  it('opens show mode on tap, steps with wrap-around, and closes on Escape', async () => {
    el.querySelector<HTMLButtonElement>('.phrase-card')!.click();
    await fixture.whenStable();
    expect(el.querySelector('.show-ja')?.textContent).toBe(PHRASE_CARD_GROUPS[0].phrases[0].ja);

    fixture.componentInstance.step(-1);
    await fixture.whenStable();
    const last = PHRASE_CARD_GROUPS.at(-1)!.phrases.at(-1)!;
    expect(el.querySelector('.show-ja')?.textContent).toBe(last.ja);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(el.querySelector('.show-overlay')).toBeNull();
  });
});
