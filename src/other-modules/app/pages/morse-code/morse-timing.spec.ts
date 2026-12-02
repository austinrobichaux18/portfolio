import { codeDurationMs, ditMs, toneSegments } from './morse-timing';

describe('morse-timing', () => {
  it('uses 1200/wpm ms per dit', () => {
    expect(ditMs(20)).toBe(60);
    expect(ditMs(25)).toBe(48);
  });

  it('builds dit/dah/gap segments', () => {
    expect(toneSegments('-.-', 20)).toEqual([
      { on: true, ms: 180 },
      { on: false, ms: 60 },
      { on: true, ms: 60 },
      { on: false, ms: 60 },
      { on: true, ms: 180 },
    ]);
  });

  it('times PARIS as 50 dits including the 3-dit letter gaps and 7-dit word gap', () => {
    const wpm = 20;
    const letters = ['.--.', '.-', '.-.', '..', '...'];
    const sounding = letters.reduce((sum, c) => sum + codeDurationMs(c, wpm), 0);
    const total = sounding + 4 * 3 * ditMs(wpm) + 7 * ditMs(wpm);
    expect(total).toBe(50 * ditMs(wpm));
    expect(total).toBe(60000 / wpm);
  });
});
