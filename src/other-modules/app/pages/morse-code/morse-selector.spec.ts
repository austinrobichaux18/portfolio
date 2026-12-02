import { MorseStatsMap } from '../../core/models/MorseStats';
import { MAX_RUN, charWeight, pickNextChar } from './morse-selector';

const NOW = Date.UTC(2026, 11, 1, 12);

function stat(goods: boolean[], ms = 500, at = NOW): MorseStatsMap[string] {
  return {
    attempts: goods.length,
    good: goods.filter(Boolean).length,
    recent: goods.map((good) => ({ good, ms, at })),
  };
}

describe('pickNextChar', () => {
  it('can repeat a character, so two characters are not a fixed K M K M pattern', () => {
    let repeats = 0;
    for (let i = 0; i < 200; i++) {
      if (pickNextChar(['K', 'M'], {}, ['K'], null, 2000, NOW) === 'K') repeats++;
    }
    expect(repeats).toBeGreaterThan(50);
  });

  it(`never plays one character more than ${MAX_RUN} times in a row`, () => {
    const run = Array(MAX_RUN).fill('K');
    for (let i = 0; i < 50; i++) {
      expect(pickNextChar(['K', 'M'], {}, run, null, 2000, NOW)).toBe('M');
    }
  });

  it('returns the only character when the pool has one', () => {
    expect(pickNextChar(['K'], {}, ['K', 'K', 'K'], null, 2000, NOW)).toBe('K');
  });

  it('gives a new character its share while it is new', () => {
    expect(pickNextChar(['K', 'M', 'U'], {}, [], 'U', 2000, NOW, () => 0.1)).toBe('U');
  });

  it('stops forcing a new character once it has enough answers', () => {
    const stats = { U: stat(Array(20).fill(true)) };
    const rolls = [0.1, 0];
    const pick = pickNextChar(['K', 'M', 'U'], stats, [], 'U', 2000, NOW, () => rolls.shift()!);
    expect(pick).toBe('K');
  });

  it('draws missed characters more often', () => {
    const stats = { K: stat(Array(10).fill(true)), M: stat(Array(10).fill(false)) };
    let m = 0;
    for (let i = 0; i < 2000; i++) {
      if (pickNextChar(['K', 'M'], stats, [], null, 2000, NOW) === 'M') m++;
    }
    expect(m).toBeGreaterThan(1500);
  });
});

describe('charWeight', () => {
  it('weighs slow and stale characters higher', () => {
    const fast = { K: stat(Array(10).fill(true), 300) };
    const slow = { K: stat(Array(10).fill(true), 1900) };
    const stale = { K: stat(Array(10).fill(true), 300, NOW - 2 * 86400000) };
    expect(charWeight(slow, 'K', 2000, NOW)).toBeGreaterThan(charWeight(fast, 'K', 2000, NOW));
    expect(charWeight(stale, 'K', 2000, NOW)).toBeGreaterThan(charWeight(fast, 'K', 2000, NOW));
  });
});
