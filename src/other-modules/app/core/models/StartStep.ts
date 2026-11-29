/** One step of the Japanese "How to Start" roadmap. */
export interface StartStepLink {
  label: string;
  /** External URL (opens in a new tab). Set this or `route`, not both. */
  url?: string;
  /** Route inside this site, e.g. '/other-modules/kana'. */
  route?: string;
}

export interface StartStep {
  title: string;
  /** Short timing hint shown next to the title, e.g. '1–2 weeks'. */
  duration?: string;
  paragraphs: string[];
  /** Optional bullet points shown after the paragraphs. */
  bullets?: string[];
  /** A highlighted warning or tip shown at the end of the step. */
  callout?: string;
  links?: StartStepLink[];
}
