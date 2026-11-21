// Games shown on /games, in display order (released store page first).
import { Game } from '../models/Game';

const IMG = '/images/games/';

export const games: Game[] = [
    {
        id: 'hexing',
        title: 'Hexing',
        tagline: 'Build a living dungeon one hex at a time.',
        genre: 'Roguelite tower defense deckbuilder',
        engine: 'Godot 4.7 / C#',
        platform: 'Steam (PC)',
        status: 'Wishlist on Steam · demo for Next Fest, Feb 2027',
        description:
            'Heroes march in waves to destroy your summoning circle. Deal monster camps, shrines and traps onto a procedurally generated hex board to stop them, earn gold from every hero you slay, and sign demonic pacts to build an army that grows exponentially stronger each run.',
        highlights: [
            'Placement is the strategy: multi-hex camps, adjacency bonuses and terrain that changes how units fight',
            'Daily seeded runs, a meta skill tree, and a level editor that publishes to Steam Workshop',
            '~890 unit tests and 160+ automated in-game test scripts'
        ],
        images: [
            { src: IMG + 'hexing-capsule.webp', alt: 'Hexing key art' },
            { src: IMG + 'hexing-wave-clash.webp', alt: 'Monsters clashing with a wave of heroes on the hex board' },
            { src: IMG + 'hexing-board.webp', alt: 'A procedurally generated hex board with monster camps placed' },
            { src: IMG + 'hexing-shop.webp', alt: 'The between-wave card shop' },
            { src: IMG + 'hexing-skill-tree.webp', alt: 'The Soul Shop meta-progression skill tree' }
        ],
        caseStudy: '/projects/hexing',
        links: [{ label: 'Wishlist on Steam', url: 'https://store.steampowered.com/app/4998470/Hexing/' }]
    },
    {
        id: 'taskbar',
        title: 'Taskbar',
        tagline: 'A cozy idle RPG that lives on your desktop.',
        genre: 'Idle RPG (working title)',
        engine: 'Godot 4.7 / C#',
        platform: 'PC',
        status: 'In development',
        description:
            'A small Japanese village docks above your taskbar while you work. Suzu and her party gather, craft, cook and fight yokai on their own, levelling thirteen skills, and keep earning while the game is closed. Taskbar is a working title.',
        highlights: [
            'Floating, resizable window with a click-through "ghost mode" so it never gets in the way',
            'Idles at around 1-3% of one CPU core',
            'Offline-first saves, optional online hiscores, world bosses and hunting parties',
            'English, Japanese and Chinese text from day one'
        ],
        images: [
            { src: IMG + 'taskbar-village.webp', alt: 'Suzu in her room, starting the day with a line of dialogue' },
            { src: IMG + 'taskbar-village-panel.webp', alt: 'Suzu beside the floating village with the skills panel open' },
            { src: IMG + 'taskbar-world-map.webp', alt: 'The island world map of villages and hunting grounds' }
        ],
        caseStudy: '/projects/taskbar',
        links: []
    },
    {
        id: 'qwonks',
        title: 'Qwonks',
        tagline: 'Geese sneak. Ducks listen.',
        genre: 'Multiplayer stealth FPS',
        engine: 'Godot 4.7 / C#',
        platform: 'PC',
        status: 'In development',
        description:
            'A round-based asymmetric stealth shooter. Translucent Honk geese creep in to plant a bomb with only their beaks; armed Quack ducks have to find them by sound. Stealth is a skill, sound is information, and the comedy is there to serve the tactics.',
        highlights: [
            'Server-authoritative multiplayer over ENet, with UPnP for internet play',
            'Server-run bots and a practice mode',
            '~470 unit tests plus scripted host-and-client in-game test runs'
        ],
        images: [{ src: IMG + 'qwonks-round.webp', alt: 'A Quack duck holding a site as a round begins' }],
        caseStudy: '/projects/qwonks',
        links: []
    }
];
