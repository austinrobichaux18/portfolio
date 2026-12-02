import { MorseChar } from '../models/MorseChar';

/**
 * Morse Code Trainer data: the International Morse table for letters and numbers, and the
 * order they are taught in. The order is LCWO's Koch order with punctuation removed
 * (see docs/morse-code-trainer.md).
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
];

/** Teaching order: start with the first two, add one each time the readiness gate passes. */
export const KOCH_ORDER: readonly string[] = [...'KMURESNAPTLWIJZFOYVG5Q92H38B47C1D60X'];

/** Characters active at the start (Koch: begin with two). */
export const START_COUNT = 2;

const BY_CHAR = new Map(MORSE_CHARS.map((c) => [c.char, c]));

export function morseChar(char: string): MorseChar {
  const found = BY_CHAR.get(char);
  if (!found) throw new Error(`Unknown Morse character: ${char}`);
  return found;
}

/** The first `count` characters of the Koch order. */
export function activeChars(count: number): string[] {
  return KOCH_ORDER.slice(0, count);
}
