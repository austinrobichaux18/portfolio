import { StartStep } from '../models/StartStep';

/** The ordered beginner roadmap shown on the Japanese "How to Start" module. */
export const JAPANESE_START_STEPS: StartStep[] = [
  {
    title: 'Read the Moe Way guide',
    paragraphs: ['Start with the guide. It sets up everything that follows.'],
    links: [{ label: 'learnjapanese.moe/guide', url: 'https://learnjapanese.moe/guide/' }],
  },
  {
    title: 'Read the rest of the site',
    paragraphs: [
      'Read as much of the Moe Way site as you can. The goal is to learn the philosophy behind the method (lots of input, Anki for vocab, light grammar), not to memorize it.',
    ],
    links: [{ label: 'learnjapanese.moe', url: 'https://learnjapanese.moe/' }],
  },
  {
    title: 'Watch the hiragana & katakana video',
    duration: '4 days',
    paragraphs: ['Watch a quarter of the video each day and finish it in 4 days.'],
    links: [{ label: 'Watch on YouTube', url: 'https://www.youtube.com/watch?v=_wZHqOghvSs' }],
  },
  {
    title: 'Drill hiragana with the Kana tool',
    duration: '1–2 weeks',
    paragraphs: [
      'Use the Kana practice tool on this site for 1–2 weeks, until you recognize every hiragana in under 1 second.',
      'Katakana is not very important at this stage.',
    ],
    links: [{ label: 'Open the Kana tool', route: '/other-modules/kana' }],
  },
  {
    title: 'Start Anki: Kaishi 1.5k',
    duration: 'Daily',
    paragraphs: [
      'Start the Kaishi 1.5k deck. The RTK 450 kanji deck is optional.',
      'Do 10 new words a day, MAX. 10 a day starts easy, but after 3 weeks of keeping it up it adds up to about 70 reviews a day.',
    ],
    callout:
      'Any more than 10 leads to burnout. I did 15–20 a day and burned out after 5 months.',
    links: [
      { label: 'Kaishi 1.5k deck', url: 'https://ankiweb.net/shared/info/1196762551' },
      { label: 'RTK 450 deck (optional)', url: 'https://ankiweb.net/shared/info/1843881818' },
    ],
  },
  {
    title: 'Start grammar with Cure Dolly',
    duration: '1 episode / 3 days',
    paragraphs: [
      'Wait until 1 week after starting Anki (about 100 words in), then start grammar.',
      'Watch one episode every 3 days, only up to episode 10.',
    ],
    bullets: [
      'Write down what you learn.',
      'Apply it to the example sentences in your Anki vocab deck as you review.',
    ],
    callout:
      "Stop after episode 10 until you're about 3–4 months into your Anki deck, then continue at your own pace. Ten episodes cover most of the basic grammar you will see. You don't need deeper grammar until you have more vocab and more exposure to the language.",
    links: [
      {
        label: 'Cure Dolly playlist',
        url: 'https://www.youtube.com/watch?v=pSvH9vH60Ig&list=PLg9uYxuZf8x_A-vcqqyOFZu06WlhnypWj',
      },
      { label: 'Grammar module on this site', route: '/other-modules/grammar' },
    ],
  },
  {
    title: "Finish the decks; you'll know what to do",
    paragraphs: [
      'By the time you finish Kaishi 1.5k (10 new cards a day), RTK 450 (10 new cards a day; you can do more at the start since the early cards are easy) and 10–20 episodes of Cure Dolly, you will know enough to keep going on your own.',
      'The next step is sentence mining. Read the Moe Way for how it works.',
    ],
    links: [{ label: 'Moe Way: Sentence Mining', url: 'https://learnjapanese.moe/mining/' }],
  },
  {
    title: 'Immerse as much as possible',
    duration: 'Ongoing',
    paragraphs: [
      "Listen to podcasts. Watch anime with no subs. Yes, you won't understand at first. That is a necessary step. Start with easy stuff.",
    ],
    bullets: [
      'Manga: Yotsubato!',
      'Easy anime to watch with no subs: Pretty Cure, Non Non Biyori, A Place Further than the Universe.',
      "Listening: Yusuke's Nihongo no Podcast.",
      'Listen actively so you hear the pronunciation.',
    ],
    callout:
      "Wait to start reading until your pronunciation is decent. If you've watched anime for years you probably have that already; if you're brand new, you won't yet.",
    links: [
      { label: 'Media recommendation lists', route: '/other-modules/learning-resources' },
    ],
  },
];
