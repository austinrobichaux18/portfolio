/** One Morse character the trainer can teach. `code` uses '.' for dit and '-' for dah. */
export interface MorseChar {
  char: string;
  code: string;
  /** How a speech voice should say it ("kay", "five"); a bare letter is often misread. */
  spoken: string;
  punctuation?: boolean;
}
