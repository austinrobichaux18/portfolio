import { Module, ModuleGroup } from '../models/Module';

/** Display order of groups on the Modules home page and in the modules sidebar. */
export const moduleGroups: ModuleGroup[] = [
  'Local Folder',
  'Finance',
  'Japanese',
  'Programming',
  'Music',
  'Radio',
];

export const modules: Module[] = [
  {
    id: 'japanese-how-to-start',
    title: 'Japanese: How to Start',
    description:
      'A step-by-step beginner roadmap: what to read, watch and drill first, how many Anki cards a day, when to start grammar, and when to switch to immersion.',
    route: 'japanese-how-to-start',
    lastUpdated: '2026-11-29',
    group: 'Japanese',
  },
  {
    id: 'japanese-phrase-cards',
    title: 'Japanese Travel Phrase Cards',
    description:
      'Big, tap-to-show phrase cards for a trip to Japan: where is the bathroom, how much is this, what do you recommend, allergies, trains and emergencies. They read the Japanese, you read the English.',
    route: 'japanese-phrase-cards',
    lastUpdated: '2026-11-30',
    group: 'Japanese',
  },
  {
    id: 'kana',
    title: 'Japanese Kana',
    description:
      'Drill hiragana and katakana with adaptive practice that focuses on the characters you miss most.',
    route: 'kana',
    lastUpdated: '2026-10-02',
    group: 'Japanese',
  },
  {
    id: 'grammar',
    title: 'Japanese Grammar',
    description:
      'Browse foundational Japanese grammar — particles, conjugation forms, sentence structure — and self-test with flashcard-style practice.',
    route: 'grammar',
    lastUpdated: '2026-10-04',
    group: 'Japanese',
  },
  {
    id: 'reference-charts',
    title: 'Japanese Reference Charts',
    description:
      'Browsable vocabulary charts for Japanese covering various topics — paired with a flashcard-style self-test mode to drill recall.',
    route: 'reference-charts',
    lastUpdated: '2026-10-06',
    group: 'Japanese',
  },
  {
    id: 'learning-resources',
    title: 'Japanese Learning Resources',
    description:
      'A searchable, categorized hub of external resources for learning Japanese: dictionaries, grammar guides, graded readers, immersion tools, and community recommendations.',
    route: 'learning-resources',
    lastUpdated: '2026-10-04',
    group: 'Japanese',
  },
  {
    id: 'quiz',
    title: 'Quiz',
    description:
      'Load a folder of quiz JSON files and test yourself, with score history saved back to the folder.',
    route: 'quiz',
    lastUpdated: '2026-09-12',
    group: 'Local Folder',
  },
  {
    id: 'localflix',
    title: 'LocalFlix',
    description: 'Browse a folder of shows and episodes and pick up watching where you left off.',
    route: 'localflix',
    lastUpdated: '2026-10-02',
    group: 'Local Folder',
  },
  {
    id: 'my-kitchen',
    title: 'My Kitchen',
    description:
      'Keep the recipes your family actually cooks in a local folder — type or paste them, pick options like toppings, scale servings, cook step by step, and log what you made.',
    route: 'my-kitchen',
    lastUpdated: '2026-10-26',
    group: 'Local Folder',
  },
  {
    id: 'investment-calculator',
    title: 'Investment Calculator',
    description:
      'Project ending balance, contributions, and interest from a starting amount and regular contributions, plus a household budget widget and sourced FIRE/retirement advice.',
    route: 'investment-calculator',
    lastUpdated: '2026-10-23',
    group: 'Finance',
  },
  {
    id: 'us-career-data',
    title: 'US Career Data',
    description:
      'Search, filter, and sort national employment and wage data for ~830 US occupations, straight from the BLS OEWS program.',
    route: 'us-career-data',
    lastUpdated: '2026-10-03',
    group: 'Finance',
  },
  {
    id: 'music-note-trainer',
    title: 'Music Note Trainer',
    description:
      'Drill treble and bass clef note reading with adaptive practice and classic mnemonics like "Every Good Boy Does Fine."',
    route: 'music-note-trainer',
    lastUpdated: '2026-10-11',
    group: 'Music',
  },
  {
    id: 'python-for-csharp',
    title: 'Python for C# Devs',
    description:
      'Key Python concepts side-by-side with C# equivalents — variables, null/None, collections, and LINQ translation — with per-lesson quizzes.',
    route: 'python-for-csharp',
    lastUpdated: '2026-10-12',
    group: 'Programming',
  },
  {
    id: 'morse-code',
    title: 'Morse Code Trainer',
    description:
      'Learn Morse by ear with the Koch method: characters at full speed, timed answers, and the next character offered at 90%.',
    route: 'morse-code',
    lastUpdated: '2026-12-01',
    group: 'Radio',
  },
];
