import { KOCH_ORDER, MORSE_CHARS, activeChars, morseChar } from './morse-chars';

describe('morse-chars', () => {
  it('has 36 unique letters and numbers with valid codes', () => {
    expect(MORSE_CHARS.length).toBe(36);
    expect(new Set(MORSE_CHARS.map((c) => c.char)).size).toBe(36);
    expect(new Set(MORSE_CHARS.map((c) => c.code)).size).toBe(36);
    for (const c of MORSE_CHARS) {
      expect(c.code).toMatch(/^[.-]{1,5}$/);
      expect(c.spoken.length).toBeGreaterThan(0);
    }
  });

  it('teaches every character exactly once, starting K M', () => {
    expect(KOCH_ORDER.length).toBe(36);
    expect(new Set(KOCH_ORDER)).toEqual(new Set(MORSE_CHARS.map((c) => c.char)));
    expect(KOCH_ORDER.slice(0, 2)).toEqual(['K', 'M']);
  });

  it('looks up characters and active sets', () => {
    expect(morseChar('K').code).toBe('-.-');
    expect(activeChars(3)).toEqual(['K', 'M', 'U']);
    expect(() => morseChar('?')).toThrow();
  });
});
