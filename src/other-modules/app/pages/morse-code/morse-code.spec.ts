import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MorseAnswer } from '../../core/models/MorseStats';
import { MorseCode, summarise } from './morse-code';
import { MorseAudio } from './morse-audio';
import { addToStats } from './morse-readiness';

/** Tones finish at once; waits never finish, so the drill stops after each step. */
const fakeAudio = {
  unlock: () => {},
  play: () => Promise.resolve(true),
  speak: () => Promise.resolve(true),
  wait: () => new Promise<boolean>(() => {}),
  stop: () => {},
};

const flush = () => new Promise((resolve) => setTimeout(resolve));

describe('MorseCode', () => {
  let component: MorseCode;
  let fixture: ComponentFixture<MorseCode>;
  // Bracket access reaches the protected template API.
  let c: Record<string, any>;

  async function create() {
    TestBed.overrideComponent(MorseCode, {
      set: { providers: [{ provide: MorseAudio, useValue: fakeAudio }] },
    });
    await TestBed.configureTestingModule({
      imports: [MorseCode],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(MorseCode);
    component = fixture.componentInstance;
    c = component as unknown as Record<string, any>;
    await fixture.whenStable();
  }

  beforeEach(() => localStorage.clear());

  it('starts on setup with K and M', async () => {
    await create();
    expect(c['viewState']()).toBe('setup');
    expect(c['active']()).toEqual(['K', 'M']);
    expect(fixture.nativeElement.textContent).toContain('Start drill');
  });

  it('defaults to typing mode with a visible answer box', async () => {
    await create();
    c['startDrill']();
    await flush();
    fixture.detectChanges();
    expect(c['settings']().mode).toBe('type');
    expect(fixture.nativeElement.querySelector('input.type-box')).not.toBeNull();
  });

  it('waits on a typed answer until Space moves on', async () => {
    await create();
    vi.useFakeTimers();
    try {
      c['startDrill']();
      await vi.advanceTimersByTimeAsync(0);
      void c['answer'](c['current']());
      await vi.advanceTimersByTimeAsync(10000);
      expect(c['phase']()).toBe('revealed');
      expect(c['sessionLog']().length).toBe(1);
      document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
      await vi.advanceTimersByTimeAsync(0);
      expect(c['result']()).toBeNull();
      expect(c['awaitingNext']()).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });

  it('self-grades a round: reveal, then grade records a good answer', async () => {
    localStorage.setItem('other-modules-morse:settings', JSON.stringify({ mode: 'self' }));
    await create();
    c['startDrill']();
    await flush();
    expect(c['phase']()).toBe('waiting');
    const char = c['current']();
    c['reveal']();
    expect(c['phase']()).toBe('revealed');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.big-code').textContent).toContain(
      char === 'K' ? '−•−' : '−−',
    );
    // grade() then waits for the next round, which the fake audio never finishes.
    void c['grade'](true);
    expect(c['sessionLog']().length).toBe(1);
    expect(c['sessionLog']()[0]).toMatchObject({ char, correct: true, good: true });
    expect(c['stats']()[char].attempts).toBe(1);
    expect(JSON.parse(localStorage.getItem('other-modules-morse:progress')!).log.length).toBe(1);
  });

  it('typing the wrong character records a miss', async () => {
    localStorage.setItem('other-modules-morse:settings', JSON.stringify({ mode: 'type' }));
    await create();
    c['startDrill']();
    await flush();
    const wrong = c['current']() === 'K' ? 'M' : 'K';
    await Promise.race([c['answer'](wrong), flush()]);
    expect(c['result']()).toMatchObject({ correct: false, good: false, typed: wrong });
  });

  it('keeps waiting past the time limit; a late right answer counts as slow', async () => {
    await create();
    vi.useFakeTimers();
    try {
      c['startDrill']();
      await vi.advanceTimersByTimeAsync(0);
      expect(c['phase']()).toBe('waiting');
      await vi.advanceTimersByTimeAsync(5000);
      expect(c['phase']()).toBe('waiting');
      expect(c['result']()).toBeNull();
      const play = vi.spyOn(fakeAudio, 'play');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
      expect(play).toHaveBeenCalledTimes(1);
      play.mockRestore();
      void c['answer'](c['current']());
      expect(c['result']()).toMatchObject({ correct: true, good: false });
    } finally {
      vi.useRealTimers();
    }
  });

  it('offers the next character once the gate passes, and adding it opens Learn', async () => {
    const now = Date.now();
    const log: MorseAnswer[] = Array.from({ length: 50 }, (_, i) => ({
      char: i % 2 ? 'M' : 'K',
      correct: true,
      good: true,
      ms: 600,
      at: now,
    }));
    const stats = log.reduce((s, a) => addToStats(s, a), {});
    localStorage.setItem(
      'other-modules-morse:progress',
      JSON.stringify({ active: ['K', 'M'], log }),
    );
    localStorage.setItem('other-modules-morse:stats', JSON.stringify(stats));
    await create();
    expect(c['showOffer']()).toBe(true);
    expect(fixture.nativeElement.textContent).toContain('Add U');
    c['addNext']();
    expect(c['active']()).toEqual(['K', 'M', 'U']);
    expect(c['progress']().log).toEqual([]);
    expect(c['viewState']()).toBe('learn');
    expect(c['loopChar']()).toBe('U');
  });
});

describe('MorseCode character set', () => {
  let c: Record<string, any>;
  let fixture: ComponentFixture<MorseCode>;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.overrideComponent(MorseCode, {
      set: { providers: [{ provide: MorseAudio, useValue: fakeAudio }] },
    });
    await TestBed.configureTestingModule({
      imports: [MorseCode],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(MorseCode);
    c = fixture.componentInstance as unknown as Record<string, any>;
    await fixture.whenStable();
  });

  it('shows every character with its code in the grid', () => {
    const tiles = fixture.nativeElement.querySelectorAll('.tile');
    expect(tiles.length).toBe(41);
    const k = [...tiles].find((t: HTMLElement) => t.textContent!.includes('K')) as HTMLElement;
    expect(k.textContent).toContain('−•−');
    expect(k.classList).toContain('selected');
  });

  it('adds and removes characters from the grid, never below two', () => {
    c['toggleChar']('E');
    expect(c['active']()).toEqual(['K', 'M', 'E']);
    c['toggleChar']('K');
    expect(c['active']()).toEqual(['M', 'E']);
    c['toggleChar']('M');
    expect(c['active']()).toEqual(['M', 'E']);
    expect(JSON.parse(localStorage.getItem('other-modules-morse:progress')!).active).toEqual([
      'M',
      'E',
    ]);
  });

  it('jumps between Koch stages', () => {
    expect(c['stage']()).toBe(1);
    c['setStage'](2);
    expect(c['active']()).toEqual(['K', 'M', 'U']);
    c['setStage'](4);
    expect(c['active']()).toEqual(['K', 'M', 'U', 'R', 'E']);
    expect(c['stage']()).toBe(4);
    expect(c['nextChar']()).toBe('S');
    c['setStage'](3);
    expect(c['active']()).toEqual(['K', 'M', 'U', 'R']);
  });

  it('reset history clears stats and answers but keeps the set', () => {
    c['setStage'](4);
    const answer: MorseAnswer = { char: 'K', correct: true, good: true, ms: 500, at: 1 };
    c['stats'].set(addToStats({}, answer));
    c['progress'].set({ active: c['active'](), log: [answer] });
    c['resetHistory']();
    expect(c['stats']()).toEqual({});
    expect(c['progress']()).toEqual({ active: ['K', 'M', 'U', 'R', 'E'], log: [] });
  });
});

describe('summarise', () => {
  it('reports good, instant, median and most-missed', () => {
    const a = (char: string, good: boolean, ms: number): MorseAnswer => ({
      char,
      correct: good,
      good,
      ms,
      at: 0,
    });
    const s = summarise([
      a('K', true, 500),
      a('M', true, 1500),
      a('M', false, 2000),
      a('K', true, 800),
    ]);
    expect(s).toEqual({
      answers: 4,
      goodPct: 75,
      instantPct: 50,
      medianMs: 800,
      missed: [{ char: 'M', misses: 1 }],
    });
  });
});
