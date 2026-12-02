/** One graded answer in the Morse trainer. `good` = correct and within the time limit. */
export interface MorseAnswer {
  char: string;
  correct: boolean;
  good: boolean;
  /** Time from the end of the tone to the answer. */
  ms: number;
  /** Epoch ms when answered. */
  at: number;
}

/** Lifetime counts plus the last few answers for one character. */
export interface MorseCharStat {
  attempts: number;
  good: number;
  /** Most recent answers, oldest first, capped at RECENT_PER_CHAR. */
  recent: { good: boolean; ms: number; at: number }[];
}

export type MorseStatsMap = Record<string, MorseCharStat>;

export type MorseAnswerMode = 'self' | 'type';

export interface MorseSettings {
  /** Character speed in words per minute (PARIS). */
  wpm: number;
  toneHz: number;
  /** An answer slower than this counts as a miss. */
  timeLimitMs: number;
  voice: boolean;
  mode: MorseAnswerMode;
}

/** The learner's chosen characters and recent answers. */
export interface MorseProgress {
  /** Characters in the drill, in the order they were added. */
  active: string[];
  /** Answers since the last character was added (capped), read by the readiness gate. */
  log: MorseAnswer[];
}
