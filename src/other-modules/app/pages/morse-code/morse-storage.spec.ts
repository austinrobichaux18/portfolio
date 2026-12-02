import {
  DEFAULT_SETTINGS,
  loadProgress,
  loadSettings,
  loadStats,
  resetHistory,
  saveProgress,
  saveSettings,
  saveStats,
} from './morse-storage';

describe('morse-storage', () => {
  beforeEach(() => localStorage.clear());

  it('returns defaults when nothing is stored', () => {
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);
    expect(loadProgress()).toEqual({ active: ['K', 'M'], log: [] });
    expect(loadStats()).toEqual({});
  });

  it('round-trips settings, progress and stats', () => {
    const settings = {
      wpm: 25,
      toneHz: 700,
      timeLimitMs: 1500,
      voice: false,
      mode: 'type' as const,
    };
    saveSettings(settings);
    expect(loadSettings()).toEqual(settings);

    const progress = {
      active: ['K', 'M', 'E', '?'],
      log: [{ char: 'K', correct: true, good: true, ms: 640, at: 1 }],
    };
    saveProgress(progress);
    expect(loadProgress()).toEqual(progress);

    const stats = { K: { attempts: 3, good: 2, recent: [{ good: true, ms: 640, at: 1 }] } };
    saveStats(stats);
    expect(loadStats()).toEqual(stats);
  });

  it('clamps out-of-range settings and ignores bad fields', () => {
    localStorage.setItem(
      'other-modules-morse:settings',
      JSON.stringify({ wpm: 99, toneHz: 'loud', timeLimitMs: 10, mode: 'telepathy' }),
    );
    expect(loadSettings()).toEqual({ ...DEFAULT_SETTINGS, wpm: 30, timeLimitMs: 800 });
  });

  it('drops corrupt or unknown entries', () => {
    localStorage.setItem('other-modules-morse:progress', '{not json');
    expect(loadProgress()).toEqual({ active: ['K', 'M'], log: [] });

    localStorage.setItem(
      'other-modules-morse:progress',
      JSON.stringify({ active: ['K', 'K', 'ß', 7, 'E'], log: [{ char: 'K', correct: true }, 'x'] }),
    );
    expect(loadProgress()).toEqual({ active: ['K', 'E'], log: [] });

    // Too few valid characters falls back to stage 1.
    localStorage.setItem('other-modules-morse:progress', JSON.stringify({ active: ['E'] }));
    expect(loadProgress().active).toEqual(['K', 'M']);

    localStorage.setItem(
      'other-modules-morse:stats',
      JSON.stringify({ K: { attempts: 1, good: 1, recent: [] }, 'ß': {}, M: { attempts: 'x' } }),
    );
    expect(Object.keys(loadStats())).toEqual(['K']);
  });

  it('reset history clears stats and answers but keeps the set and settings', () => {
    saveSettings({ ...DEFAULT_SETTINGS, wpm: 25 });
    const answer = { char: 'K', correct: true, good: true, ms: 640, at: 1 };
    saveProgress({ active: ['K', 'M', 'E'], log: [answer] });
    saveStats({ K: { attempts: 1, good: 1, recent: [] } });
    resetHistory(['K', 'M', 'E']);
    expect(loadProgress()).toEqual({ active: ['K', 'M', 'E'], log: [] });
    expect(loadStats()).toEqual({});
    expect(loadSettings().wpm).toBe(25);
  });
});
