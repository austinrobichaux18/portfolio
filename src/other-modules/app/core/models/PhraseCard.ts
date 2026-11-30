/** One Japanese travel phrase card: Japanese for the local to read, English for the traveler. */
export interface PhraseCard {
  /** Card number shown top right and searchable. Unique and permanent: a new phrase takes the next unused number. */
  no: number;
  /** Japanese as a native speaker would write it, every kanji run marked with its reading: `{英語|えいご}を…`. */
  ja: string;
  /** Hepburn romaji so the traveler can try saying it. */
  romaji: string;
  en: string;
  /** Short tip for the traveler, e.g. when to use it or what to point at. */
  note?: string;
}

export interface PhraseCardGroup {
  id: string;
  title: string;
  phrases: PhraseCard[];
}
