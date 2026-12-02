import {
  KOCH_ORDER,
  KOCH_STAGES,
  MORSE_CHARS,
  codeDisplay,
  morseChar,
  stageChars,
  stageReached,
} from './morse-chars';

describe('morse-chars', () => {
  it('has 41 unique characters with valid codes', () => {
    expect(MORSE_CHARS.length).toBe(41);
    expect(new Set(MORSE_CHARS.map((c) => c.char)).size).toBe(41);
    expect(new Set(MORSE_CHARS.map((c) => c.code)).size).toBe(41);
    for (const c of MORSE_CHARS) {
      expect(c.code).toMatch(/^[.-]{1,6}$/);
      expect(c.spoken.length).toBeGreaterThan(0);
    }
    expect(MORSE_CHARS.filter((c) => c.punctuation).map((c) => c.char)).toEqual([
      '.', ',', '?', '/', '=',
    ]);
  });

  it('teaches every character exactly once, starting K M, punctuation last', () => {
    expect(KOCH_ORDER.length).toBe(41);
    expect(new Set(KOCH_ORDER)).toEqual(new Set(MORSE_CHARS.map((c) => c.char)));
    expect(KOCH_STAGES[0]).toEqual(['K', 'M']);
    expect(KOCH_ORDER.slice(-5).every((c) => morseChar(c).punctuation)).toBe(true);
  });

  it('builds and reads stages', () => {
    expect(KOCH_STAGES.length).toBe(40);
    expect(KOCH_STAGES.slice(1).every((s) => s.length === 1)).toBe(true);
    expect(stageChars(2)).toEqual(['K', 'M', 'U']);
    expect(stageReached(['M', 'K', 'U', 'E', 'X'])).toBe(2);
    expect(stageReached(['K', 'U', 'R', 'E'])).toBe(0);
    expect(stageReached(KOCH_ORDER)).toBe(KOCH_STAGES.length);
  });

  it('looks up characters and formats codes', () => {
    expect(morseChar('K').code).toBe('-.-');
    expect(morseChar('?').code).toBe('..--..');
    expect(() => morseChar('ß')).toThrow();
    expect(codeDisplay('-.-')).toBe('−•−');
  });
});
