/**
 * Picks the next character to play: favours recent misses, slow answers and characters not
 * heard for a while, and gives a newly added character a fixed share of draws. Repeats are
 * allowed (strict alternation is guessable), up to MAX_RUN of the same character in a row. Pure.
 */
import { MorseStatsMap } from '../../core/models/MorseStats';
import { medianMs } from './morse-readiness';

/** Share of draws a new character gets until it has NEW_CHAR_ATTEMPTS answers. */
export const NEW_CHAR_SHARE = 0.3;
export const NEW_CHAR_ATTEMPTS = 20;
const STALE_AFTER_MS = 12 * 3600 * 1000;
const STALE_BOOST = 0.3;
const MIN_WEIGHT = 0.05;
/** Most times one character may play in a row. */
export const MAX_RUN = 3;

export function charWeight(
  stats: MorseStatsMap,
  char: string,
  timeLimitMs: number,
  now: number,
): number {
  const recent = stats[char]?.recent ?? [];
  const misses = recent.filter((r) => !r.good).length;
  const missRate = (misses + 1) / (recent.length + 2);
  const median = medianMs(stats, char);
  const slowness = median === null ? 0 : Math.min(median / timeLimitMs, 1) * 0.3;
  const lastAt = recent.length ? recent[recent.length - 1].at : null;
  const stale = lastAt !== null && now - lastAt > STALE_AFTER_MS ? STALE_BOOST : 0;
  return Math.max(missRate + slowness + stale, MIN_WEIGHT);
}

export function pickNextChar(
  pool: string[],
  stats: MorseStatsMap,
  /** Recent picks, oldest first. */
  recent: string[],
  newChar: string | null,
  timeLimitMs: number,
  now: number,
  random: () => number = Math.random,
): string {
  const tail = recent.slice(-MAX_RUN);
  const capped = tail.length === MAX_RUN && tail.every((c) => c === tail[0]) ? tail[0] : null;
  const candidates = pool.length > 1 ? pool.filter((c) => c !== capped) : pool;
  if (
    newChar &&
    candidates.includes(newChar) &&
    (stats[newChar]?.attempts ?? 0) < NEW_CHAR_ATTEMPTS &&
    random() < NEW_CHAR_SHARE
  ) {
    return newChar;
  }
  const weights = candidates.map((c) => charWeight(stats, c, timeLimitMs, now));
  let roll = random() * weights.reduce((sum, w) => sum + w, 0);
  for (let i = 0; i < candidates.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return candidates[i];
  }
  return candidates[candidates.length - 1];
}
