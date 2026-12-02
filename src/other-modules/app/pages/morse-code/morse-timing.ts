/** Morse timing (PARIS standard): turns a dot-dash code into tone on/off durations. Pure. */

/** Length of one dit in ms at a character speed (PARIS: 50 dits per word). */
export function ditMs(wpm: number): number {
  return 1200 / wpm;
}

export interface ToneSegment {
  on: boolean;
  ms: number;
}

/** Tone segments for one character: dit = 1 unit, dah = 3, gap inside a character = 1. */
export function toneSegments(code: string, wpm: number): ToneSegment[] {
  const unit = ditMs(wpm);
  const segments: ToneSegment[] = [];
  [...code].forEach((symbol, i) => {
    if (i > 0) segments.push({ on: false, ms: unit });
    segments.push({ on: true, ms: (symbol === '-' ? 3 : 1) * unit });
  });
  return segments;
}

/** Total sounding time of one character, ms. */
export function codeDurationMs(code: string, wpm: number): number {
  return toneSegments(code, wpm).reduce((sum, s) => sum + s.ms, 0);
}
