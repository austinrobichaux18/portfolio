/** One Japanese travel phrase card: Japanese for the local to read, English for the traveler. */
export interface PhraseCard {
  /** Card number shown top right and searchable: its position on the page (1, 2, 3…), assigned in the data file, not written by hand. */
  no: number;
  /** Japanese as a native speaker would write it, every kanji run marked with its reading: `{英語|えいご}を…`. */
  ja: string;
  /** Hepburn romaji so the traveler can try saying it. */
  romaji: string;
  en: string;
  /** Short tip for the traveler, e.g. when to use it or what to point at. */
  note?: string;
  /** The 2-3 common replies, shown big in show mode so the local can point at one. Only for questions whose answer isn't just yes/no. */
  answers?: PhraseAnswer[];
}

/** A reply the local can point at: Japanese for them, English for the traveler. */
export interface PhraseAnswer {
  ja: string;
  en: string;
}

export interface PhraseCardGroup {
  id: string;
  title: string;
  phrases: PhraseCard[];
}
