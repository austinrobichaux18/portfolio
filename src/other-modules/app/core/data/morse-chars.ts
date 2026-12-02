import { MorseChar } from '../models/MorseChar';

/**
 * Morse Code Trainer data: the International Morse table (letters, numbers, common
 * punctuation) and the Koch teaching order, grouped into stages (docs/morse-code-trainer.md).
 */
export const MORSE_CHARS: readonly MorseChar[] = [
  { char: 'A', code: '.-', spoken: 'ay' },
  { char: 'B', code: '-...', spoken: 'bee' },
  { char: 'C', code: '-.-.', spoken: 'see' },
  { char: 'D', code: '-..', spoken: 'dee' },
  { char: 'E', code: '.', spoken: 'ee' },
  { char: 'F', code: '..-.', spoken: 'eff' },
  { char: 'G', code: '--.', spoken: 'jee' },
  { char: 'H', code: '....', spoken: 'aitch' },
  { char: 'I', code: '..', spoken: 'eye' },
  { char: 'J', code: '.---', spoken: 'jay' },
  { char: 'K', code: '-.-', spoken: 'kay' },
  { char: 'L', code: '.-..', spoken: 'el' },
  { char: 'M', code: '--', spoken: 'em' },
  { char: 'N', code: '-.', spoken: 'en' },
  { char: 'O', code: '---', spoken: 'oh' },
  { char: 'P', code: '.--.', spoken: 'pee' },
  { char: 'Q', code: '--.-', spoken: 'cue' },
  { char: 'R', code: '.-.', spoken: 'are' },
  { char: 'S', code: '...', spoken: 'ess' },
  { char: 'T', code: '-', spoken: 'tee' },
  { char: 'U', code: '..-', spoken: 'you' },
  { char: 'V', code: '...-', spoken: 'vee' },
  { char: 'W', code: '.--', spoken: 'double you' },
  { char: 'X', code: '-..-', spoken: 'ex' },
  { char: 'Y', code: '-.--', spoken: 'why' },
  { char: 'Z', code: '--..', spoken: 'zee' },
  { char: '0', code: '-----', spoken: 'zero' },
  { char: '1', code: '.----', spoken: 'one' },
  { char: '2', code: '..---', spoken: 'two' },
  { char: '3', code: '...--', spoken: 'three' },
  { char: '4', code: '....-', spoken: 'four' },
  { char: '5', code: '.....', spoken: 'five' },
  { char: '6', code: '-....', spoken: 'six' },
  { char: '7', code: '--...', spoken: 'seven' },
  { char: '8', code: '---..', spoken: 'eight' },
  { char: '9', code: '----.', spoken: 'nine' },
  { char: '.', code: '.-.-.-', spoken: 'full stop', punctuation: true },
  { char: ',', code: '--..--', spoken: 'comma', punctuation: true },
  { char: '?', code: '..--..', spoken: 'question mark', punctuation: true },
  { char: '/', code: '-..-.', spoken: 'slash', punctuation: true },
  { char: '=', code: '-...-', spoken: 'equals', punctuation: true },
];

/**
 * Teaching order: LCWO's Koch order with punctuation moved to the end. There is no single
 * official Koch order; this is the most widely used one (docs/morse-code-trainer.md).
 */
export const KOCH_ORDER: readonly string[] = [
  'K', 'M', 'U', 'R', 'E', 'S', 'N', 'A', 'P', 'T', 'L', 'W', 'I', 'J', 'Z', 'F', 'O', 'Y', 'V',
  'G', '5', 'Q', '9', '2', 'H', '3', '8', 'B', '4', '7', 'C', '1', 'D', '6', '0', 'X',
  '.', ',', '?', '/', '=',
];

/**
 * Koch stages: stage 1 is K M, and each later stage adds the next single character
 * (user, 2026-12-01: "Stage should add the 1 next letter").
 */
export const KOCH_STAGES: readonly (readonly string[])[] = [
  KOCH_ORDER.slice(0, 2),
  ...KOCH_ORDER.slice(2).map((c) => [c]),
];

/** Fewest characters a drill can run with. */
export const MIN_ACTIVE = 2;

/** Characters active at the start: stage 1 (Koch: begin with two). */
export const START_SET: readonly string[] = KOCH_STAGES[0];

/** Every character in stages 1..stage. */
export function stageChars(stage: number): string[] {
  return KOCH_STAGES.slice(0, stage).flat();
}

/** Highest stage whose characters (and every earlier stage's) are all active; 0 if none. */
export function stageReached(active: readonly string[]): number {
  const set = new Set(active);
  let stage = 0;
  while (stage < KOCH_STAGES.length && KOCH_STAGES[stage].every((c) => set.has(c))) stage++;
  return stage;
}

/** Code for display: bullet and minus sign read better than '.' and '-'. */
export function codeDisplay(code: string): string {
  return code.replace(/\./g, '•').replace(/-/g, '−');
}

const BY_CHAR = new Map(MORSE_CHARS.map((c) => [c.char, c]));

export function morseChar(char: string): MorseChar {
  const found = BY_CHAR.get(char);
  if (!found) throw new Error(`Unknown Morse character: ${char}`);
  return found;
}
