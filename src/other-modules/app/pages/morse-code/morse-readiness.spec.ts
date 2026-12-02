import { MorseAnswer, MorseStatsMap } from '../../core/models/MorseStats';
import { RECENT_PER_CHAR, addToStats, checkReadiness, medianMs } from './morse-readiness';

const NOW = new Date(2026, 11, 1, 12).getTime();
const YESTERDAY = NOW - 24 * 3600 * 1000;

function answers(chars: string[], count: number, good: (i: number) => boolean, at = NOW) {
  const out: MorseAnswer[] = [];
  for (let i = 0; i < count; i++) {
    const g = good(i);
    out.push({ char: chars[i % chars.length], correct: g, good: g, ms: 700, at });
  }
  return out;
}

function statsFrom(log: MorseAnswer[]): MorseStatsMap {
  return log.reduce<MorseStatsMap>((s, a) => addToStats(s, a), {});
}

describe('checkReadiness', () => {
  const active = ['K', 'M'];

  it('is ready at 50 answers, 90%+ good, all chars strong, enough from today', () => {
    const log = answers(active, 50, (i) => i % 10 !== 0); // 90% good
    const r = checkReadiness(log, statsFrom(log), active, NOW);
    expect(r.windowGood).toBeCloseTo(0.9);
    expect(r.ready).toBe(true);
  });

  it('needs 50 answers since the unlock', () => {
    const log = answers(active, 49, () => true);
    expect(checkReadiness(log, statsFrom(log), active, NOW).ready).toBe(false);
  });

  it('fails under 90% in the window', () => {
    const log = answers(active, 50, (i) => i % 5 !== 0); // 80%
    expect(checkReadiness(log, statsFrom(log), active, NOW).ready).toBe(false);
  });

  it('only counts the last 50 answers', () => {
    const log = [...answers(active, 30, () => false), ...answers(active, 50, () => true)];
    const r = checkReadiness(log, statsFrom(log.slice(-20)), active, NOW);
    expect(r.windowGood).toBe(1);
    expect(r.ready).toBe(true);
  });

  it('blocks on a weak character even when the overall rate is high', () => {
    const chars = ['K', 'M', 'U'];
    // U (every third answer) is missed in the second half; K and M stay perfect.
    const log = answers(chars, 60, (i) => i % 3 !== 2 || i < 30);
    const r = checkReadiness(log.slice(-50), statsFrom(log), chars, NOW);
    expect(r.weakChars).toEqual(['U']);
    expect(r.ready).toBe(false);
  });

  it('flags a char with too few recent answers as weak', () => {
    const log = answers(active, 50, () => true);
    const r = checkReadiness(log, statsFrom(log), ['K', 'M', 'U'], NOW);
    expect(r.weakChars).toEqual(['U']);
  });

  it('needs 20 of the window from today', () => {
    const log = [...answers(active, 31, () => true, YESTERDAY), ...answers(active, 19, () => true)];
    const r = checkReadiness(log, statsFrom(log), active, NOW);
    expect(r.todayInWindow).toBe(19);
    expect(r.ready).toBe(false);
  });
});

describe('addToStats / medianMs', () => {
  it('keeps lifetime counts and only the recent answers', () => {
    const log = answers(['K'], RECENT_PER_CHAR + 5, (i) => i % 2 === 0);
    const stats = statsFrom(log);
    expect(stats['K'].attempts).toBe(RECENT_PER_CHAR + 5);
    expect(stats['K'].good).toBe(8);
    expect(stats['K'].recent.length).toBe(RECENT_PER_CHAR);
  });

  it('takes the median of recent times', () => {
    let stats: MorseStatsMap = {};
    for (const ms of [900, 300, 600, 1200]) {
      stats = addToStats(stats, { char: 'K', correct: true, good: true, ms, at: NOW });
    }
    expect(medianMs(stats, 'K')).toBe(750);
    expect(medianMs(stats, 'M')).toBeNull();
  });
});
