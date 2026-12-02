/**
 * The Koch "ready for the next character" gate (docs/morse-code-trainer.md, Readiness gate),
 * plus the per-character stats it reads. Pure.
 */
import { MorseAnswer, MorseStatsMap } from '../../core/models/MorseStats';

export const READINESS = {
  /** Answers needed since the last character was added. */
  minSinceUnlock: 50,
  /** Rolling window the 90% is measured over. */
  window: 50,
  windowGood: 0.9,
  /** Each active character needs this many of its recent answers... */
  perCharMin: 5,
  /** ...at this good rate. */
  perCharGood: 0.8,
  /** Answers in the window that must be from today (retention after a break). */
  minToday: 20,
} as const;

/** Per-character answers kept in stats (the "last 10" of the per-character rule). */
export const RECENT_PER_CHAR = 10;

/** Answers since unlock kept in progress (more than the window, for headroom). */
export const LOG_CAP = 200;

export interface Readiness {
  ready: boolean;
  sinceUnlock: number;
  /** Good rate over the last `window` answers, 0-1 (null before any answer). */
  windowGood: number | null;
  todayInWindow: number;
  /** Active characters failing the per-character rule. */
  weakChars: string[];
}

function sameLocalDay(a: number, b: number): boolean {
  return new Date(a).toDateString() === new Date(b).toDateString();
}

export function checkReadiness(
  logSinceUnlock: MorseAnswer[],
  stats: MorseStatsMap,
  active: string[],
  now: number,
): Readiness {
  const window = logSinceUnlock.slice(-READINESS.window);
  const windowGood = window.length ? window.filter((a) => a.good).length / window.length : null;
  const todayInWindow = window.filter((a) => sameLocalDay(a.at, now)).length;
  const weakChars = active.filter((char) => {
    const recent = stats[char]?.recent ?? [];
    return (
      recent.length < READINESS.perCharMin ||
      recent.filter((r) => r.good).length / recent.length < READINESS.perCharGood
    );
  });
  const ready =
    logSinceUnlock.length >= READINESS.minSinceUnlock &&
    windowGood !== null &&
    windowGood >= READINESS.windowGood &&
    todayInWindow >= READINESS.minToday &&
    weakChars.length === 0;
  return { ready, sinceUnlock: logSinceUnlock.length, windowGood, todayInWindow, weakChars };
}

/** Adds one answer to the stats map (immutably), keeping the last RECENT_PER_CHAR answers. */
export function addToStats(stats: MorseStatsMap, answer: MorseAnswer): MorseStatsMap {
  const prev = stats[answer.char] ?? { attempts: 0, good: 0, recent: [] };
  const recent = [...prev.recent, { good: answer.good, ms: answer.ms, at: answer.at }].slice(
    -RECENT_PER_CHAR,
  );
  return {
    ...stats,
    [answer.char]: {
      attempts: prev.attempts + 1,
      good: prev.good + (answer.good ? 1 : 0),
      recent,
    },
  };
}

/** Median of the character's recent answer times, or null with no answers. */
export function medianMs(stats: MorseStatsMap, char: string): number | null {
  const times = (stats[char]?.recent ?? []).map((r) => r.ms).sort((a, b) => a - b);
  if (!times.length) return null;
  const mid = Math.floor(times.length / 2);
  return times.length % 2 ? times[mid] : (times[mid - 1] + times[mid]) / 2;
}
