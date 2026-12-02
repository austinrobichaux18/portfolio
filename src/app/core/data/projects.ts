import { Project } from '../models/Project';
import { games } from './games';

/** A game's /games screenshots, reused as its case-study gallery. */
const gameGallery = (id: string) => ({ images: games.find((g) => g.id === id)!.images });

export const projects: Project[] = [

    {
        id: 'enterprise-platforms',

        image: '/images/projects/tiles/enterprise-platforms.webp',

        tile: 'wide',

        title: 'Enterprise Software Platforms',

        description:
            'Professional software systems built using modern .NET technologies, desktop applications, cloud services, and scalable application architecture.',

        tags: [
            '.NET',
            'C#',
            'Angular',
            'Azure'
        ],

        result:
            'Led an application architecture redesign that generated $30M+ in business impact within the first month of deployment.',

        link: '/projects/enterprise-platforms',

        featured: true,

        overview: [
            'As a Senior Software Engineer Consultant, I designed, developed, and modernized enterprise applications for Fortune 50 and enterprise clients across the Microsoft .NET, Angular, and Azure ecosystem.',
            'Work spanned legacy application modernization, full-stack feature development, and complete architectural redesigns, delivered for large-scale logistics and insurance platforms.'
        ],

        myRole:
            'Led architecture and implementation efforts as the senior engineer on each engagement, from technical design through deployment, while mentoring developers through code reviews and architecture discussions.',

        technicalChallenges: [
            {
                title: 'Legacy Modernization',
                description:
                    'Modernized legacy .NET applications using reusable architectural patterns and components, reducing technical debt while preserving business continuity.'
            },
            {
                title: 'Performance',
                description:
                    'Optimized application workflows, backend services, and SQL queries, reducing processing times by approximately 25% for a large-scale logistics platform.'
            },
            {
                title: 'Scalability',
                description:
                    'Restructured a legacy insurance application architecture to improve scalability, maintainability, and performance ahead of an Azure Cloud deployment.'
            }
        ],

        architecture: [
            'Angular',
            'ASP.NET Core API',
            'Service Layer',
            'Entity Framework',
            'SQL Server'
        ],

        deepDive: [
            {
                title: 'Data Model',
                description:
                    'Domain entities are modeled in SQL Server via Entity Framework, kept separate from API-facing DTOs so the underlying schema can evolve without breaking API contracts.'
            },
            {
                title: 'API Design',
                description:
                    'RESTful endpoints follow consistent, versioned contracts, with the API layer kept thin and business logic pushed into the service layer for testability and reuse.'
            },
            {
                title: 'Testing',
                description:
                    'Business-critical logic is covered by unit tests, with integration tests around API endpoints and data access to catch regressions before they reach production.'
            },
            {
                title: 'Security',
                description:
                    'Authentication and authorization follow least-privilege access, with secrets managed outside source control and sensitive data protected in transit and at rest.'
            },
            {
                title: 'CI/CD',
                description:
                    'Changes flow through automated build and release pipelines with test gates before deployment, reducing the risk of shipping regressions to production.'
            }
        ]

    },

    {
        id: 'hexing',

        image: '/images/games/hexing-board.webp',

        tile: 'large',

        title: 'Hexing',

        description:
            'A roguelite deckbuilder / tower defense built solo in Godot 4 with C#. Heroes march in waves to destroy your summoning circle, and you deal monster camps onto a procedurally generated hex board to stop them.',

        tags: [
            'Godot',
            'C#',
            '.NET',
            'Roguelite',
            'Steam'
        ],

        status:
            'Wishlist on Steam',

        result:
            'Solo-developed commercial game with a live Steam page, backed by ~890 unit tests and 160+ automated in-game test scripts.',

        link: '/projects/hexing',

        gallery: gameGallery('hexing'),

        featured: true,

        overview: [
            'Hexing is a roguelite deckbuilder / tower defense built solo in Godot 4.7 with C# (.NET 8). Heroes march in waves from the edge of a procedurally generated hex board toward your summoning circle; you deal monster camps, shrines, traps, runes, and rituals onto the board to stop them, and each run is about building something that grows exponentially stronger.',
            'As the sole developer I own it end-to-end: game design, gameplay systems, UI, tooling, Steamworks integration, store page, and release planning. The Steam page is live, with a demo targeted at Steam Next Fest (February 2027) and full release after it.'
        ],

        myRole:
            'Sole developer responsible for game design, software architecture, gameplay programming, procedural generation, unit AI, data-driven content, UI/UX, test automation, Steamworks integration, and release.',

        technicalChallenges: [
            {
                title: 'Hex Board & Procedural Maps',
                description:
                    'A procedurally generated hex board where placement is the strategy: cards have multi-hex footprints, shrines lend their trait to adjacent camps, and terrain (swamp, road, scorched ground) changes how units behave.'
            },
            {
                title: 'Combat & Unit AI',
                description:
                    'Wave budgets spawn heroes that march to destroy the core, fighting whatever blocks or attacks them on the way, while each camp spawns monsters with their own abilities and traits (burn, shred, slow, pierce, splash, taunt).'
            },
            {
                title: 'Layered Progression',
                description:
                    'Each progression system owns exactly one kind of growth (kill scaling, terrain, camp stacking and evolutions, the risk/reward "Hexing" upgrade, support cards, and a meta Soul Shop skill tree) so new content never makes another system redundant.'
            },
            {
                title: 'Data-Driven Content',
                description:
                    'Cards, camps, heroes, terrain bonuses, and balance numbers live in JSON data files, so content and tuning change without touching engine code, with data-integrity tests checking every card, animation, and trait.'
            },
            {
                title: 'Steamworks Integration',
                description:
                    'Achievements, lifetime user stats, and Steam Workshop publishing and loading call the Steamworks SDK\'s flat C API directly via P/Invoke (no wrapper library), active only in release builds so test runs never touch a real account.'
            },
            {
                title: 'Daily Runs, Saves & Modding',
                description:
                    'A seeded daily run picks its deck, modifiers, and map from the UTC date; versioned saves migrate forward across releases; and a built-in level editor paints, test-plays, and publishes custom maps to the Workshop.'
            }
        ],

        architecture: [
            'Godot 4.7 (.NET 8 / C#)',
            'Engine-Free C# Rules Layer',
            'Managers & Services (Waves, Combat, Economy, Hand)',
            'JSON Game Data (Cards / Balance / Terrain)',
            'Versioned Saves + Migrations',
            'Steamworks SDK (P/Invoke)'
        ],

        deepDive: [
            {
                title: 'Testing',
                description:
                    'Game rules are written as pure C# in an engine-free Rules layer and covered by ~890 xUnit tests. A scripted automation service drives the real game headless or off-screen for 160+ end-to-end scripts, and the runner maps changed files to game areas so each change runs only the scripts that cover it.'
            },
            {
                title: 'CI/CD',
                description:
                    'GitHub Actions runs the unit tests on every push, and a release workflow exports a Windows player build whenever the changelog names a new version, so releases come straight from versioned, player-facing changelog entries.'
            },
            {
                title: 'AI-Assisted Workflow',
                description:
                    'Built with Claude Code agents working from a docs-first repo: an indexed set of architecture and design docs, a scoped task queue that fresh agent sessions pull from, and grading rubrics for code, docs, and task readiness, with design and balance calls kept with me.'
            },
            {
                title: 'Playtesting & Balance',
                description:
                    'Playtest feedback is logged and drives UX priorities, and automated balance runs tune the numbers behind wave growth, hex odds, and camp scaling.'
            }
        ],

        links: {
            steam: 'https://store.steampowered.com/app/4998470/Hexing/'
        }

    },

    {
        id: 'taskbar',

        image: '/images/games/taskbar-village.webp',

        title: 'Taskbar (working title)',

        description:
            'A cozy idle RPG that lives on your desktop, built solo in Godot 4 with C#. A Japanese village docks above the Windows taskbar while you work; its party gathers, crafts and fights on its own and keeps earning while the game is closed.',

        tags: [
            'Godot',
            'C#',
            '.NET',
            'Idle RPG',
            'Desktop'
        ],

        status:
            'In development',

        result:
            'A desktop-resident game that stays out of the way: click-through window, ~1-3% of a CPU core at idle, and ~1,200 unit tests over an engine-free rules layer.',

        link: '/projects/taskbar',

        gallery: gameGallery('taskbar'),

        overview: [
            'Taskbar is an idle RPG designed to run all day beside real work. Suzu and her party live in a small Japanese village that sits on the desktop just above the taskbar; they gather, craft (smithing, cooking and more), fight yokai and level thirteen skills whether or not you are watching.',
            'I own it end-to-end as the sole developer: design, gameplay systems, the desktop window behaviour, the save and online layers, localisation and tooling.'
        ],

        myRole:
            'Sole developer responsible for game design, software architecture, gameplay programming, desktop integration, save and online systems, localisation, and test automation.',

        technicalChallenges: [
            {
                title: 'A Polite Desktop Guest',
                description:
                    'The game runs in a floating, resizable, borderless window that docks above the taskbar, with a click-through "ghost mode" so mouse input falls through to whatever you are working on underneath.'
            },
            {
                title: 'Idle CPU Budget',
                description:
                    'A game that stays open all day has to be nearly free. Each frame the village reports whether anyone is walking, working or being interacted with, and frame pacing lowers the frame cap and switches to low-processor mode when nothing is, keeping idle use at around 1-3% of one core.'
            },
            {
                title: 'Progress While Closed',
                description:
                    'Gathering, crafting and combat are simulated by pure rules code that takes time as an input, so the same logic that runs live also catches the village up on everything that happened while the game was closed.'
            },
            {
                title: 'Offline-First, Online Optional',
                description:
                    'Local play never needs the network. An opt-in online profile is kept fully separate and talks to its own C# server for hiscores, a shared world boss and hunting parties, so online progress cannot be edited on the client.'
            },
            {
                title: 'Localisation From Day One',
                description:
                    'Every player-facing line lives in CSV string files read through one text layer, never as literals in code, with English, Japanese and Chinese supported from the start.'
            }
        ],

        architecture: [
            'Godot 4.7 (.NET 8 / C#)',
            'Engine-Free C# Rules Layer (time and randomness injected)',
            'Versioned JSON Saves + Migrations',
            'CSV String Tables (EN / JA / ZH)',
            'Standalone C# Game Server (online profile)'
        ],

        deepDive: [
            {
                title: 'Testing',
                description:
                    'All game logic that is not drawing sits in a Rules layer with no engine types, covered by ~1,200 xUnit tests. Visual changes are checked with scripted off-screen runs that capture the transparent window the way it appears on a real desktop.'
            },
            {
                title: 'AI-Assisted Workflow',
                description:
                    'Built with Claude Code agents running in parallel waves from a docs-first repo: a design doc of decisions, a short queue of open work, and capped lists of unchecked items so verification never falls behind features. Design and feel calls stay with me.'
            }
        ]

    },

    {
        id: 'qwonks',

        image: '/images/games/qwonks-round.webp',

        title: 'Qwonks',

        description:
            'A round-based multiplayer stealth FPS built solo in Godot 4 with C#. Translucent Honk geese sneak in to plant a bomb; armed Quack ducks have to track them down by sound.',

        tags: [
            'Godot',
            'C#',
            '.NET',
            'Multiplayer',
            'Networking'
        ],

        status:
            'In development',

        result:
            'Server-authoritative multiplayer with bots and internet play, backed by ~470 unit tests and scripted host-and-client in-game test runs.',

        link: '/projects/qwonks',

        gallery: gameGallery('qwonks'),

        overview: [
            'Qwonks is a round-based asymmetric stealth shooter. One team plays nearly invisible geese armed only with their beaks, trying to plant a bomb; the other plays ducks with guns who can only find them by listening. Its pillars: sound is information, stealth is a skill, comedy supports the tactics, and multiplayer stays fair.',
            'As the sole developer I own design, networking, gameplay, bots, maps, tooling and release builds.'
        ],

        myRole:
            'Sole developer responsible for game design, multiplayer architecture, gameplay programming, bot AI, level design, test automation, and release builds.',

        technicalChallenges: [
            {
                title: 'Server-Authoritative Multiplayer',
                description:
                    'An ENet listen server owns player ids, teams, round state, the bomb, damage and score. Clients only send action requests, each player action has one server-side entry point, and disconnects re-check win conditions so a round can never be left in an invalid state.'
            },
            {
                title: 'Internet Play Without a Backend',
                description:
                    'Hosting maps the UDP port through UPnP on a worker thread, with fallbacks for routers that report themselves unusually, so friends can join a host directly. Steam lobbies are planned to replace direct connections.'
            },
            {
                title: 'Sound as Gameplay',
                description:
                    'Audio is a gameplay system: footsteps, breathing and actions are timed on every peer from replicated state or server events, never streamed and never revealing positions beyond what a cue needs. Cues are designed so a listener can tell direction, distance, who and what by ear, while geese fade from invisible to visible with how fast they move.'
            },
            {
                title: 'Bots and Practice',
                description:
                    'Server-run bots fill either team over the same entry points players use, and a practice mode is an ordinary local host bound to the loopback address, so every system that expects a server works unchanged.'
            }
        ],

        architecture: [
            'Godot 4.7 (.NET 8 / C#)',
            'ENet Listen Server (server-authoritative)',
            'Engine-Free C# Rules Layer',
            'UPnP Port Mapping',
            'GitHub Actions Release Builds'
        ],

        deepDive: [
            {
                title: 'Testing',
                description:
                    'Round, bomb, connection and team rules are pure C# covered by ~470 unit tests. A debug-only automation hook drives the real game from command scripts, including paired host and client runs that check replication, and a runner picks only the scripts a change affects.'
            },
            {
                title: 'CI/CD',
                description:
                    'Release builds are produced by CI whenever the changelog names a new version, so every build traces back to a player-facing changelog entry.'
            }
        ]

    },

    {
        id: 'manga-reader',

        image: '/images/projects/manga-reader/manga-library.webp',

        tile: 'tall',

        title: 'Manga Reader',

        description:
            'An Android manga and webtoon reader for local files, built in C# with .NET MAUI and a custom SkiaSharp reader that scrolls long vertical strips at a steady 60 fps on a budget phone.',

        tags: [
            'C#',
            '.NET MAUI',
            'Android',
            'SkiaSharp',
            'Mobile'
        ],

        status:
            'Complete',

        result:
            'A GPU-drawn reader that holds 60 fps on a OnePlus Nord N20, over an engine-free core library covered by 130+ unit tests.',

        link: '/projects/manga-reader',

        gallery: {
            phone: true,
            images: [
                { src: '/images/projects/manga-reader/manga-library.webp', alt: 'Library in dark mode with a Continue reading row and series cards showing covers, read progress and new-chapter badges' },
                { src: '/images/projects/manga-reader/manga-reader-strip.webp', alt: 'Webtoon strip reader in full screen, showing comic panels with speech bubbles' },
                { src: '/images/projects/manga-reader/manga-series.webp', alt: 'Series page with cover, status, genre chips, description, Continue button and chapter list' },
                { src: '/images/projects/manga-reader/manga-reader-bars.webp', alt: 'Reader controls: chapter title, Paged toggle, page slider and previous/next chapter buttons' },
                { src: '/images/projects/manga-reader/manga-reader-paged.webp', alt: 'Paged reading mode with a full comic page and a reading-direction toggle' },
                { src: '/images/projects/manga-reader/manga-search.webp', alt: 'Library search filtering series by genre' }
            ]
        },

        overview: [
            'Manga Reader is an Android app for reading manga and webtoons stored on the phone: folders of images or CBZ/ZIP archives. It has a library with covers, search, genres and "N new" chapter markers, a vertical webtoon mode and a paged mode (right-to-left or left-to-right), and it remembers reading progress per chapter.',
            'As the sole developer I own the design, the Android integration, the reader rendering and the tooling.'
        ],

        myRole:
            'Sole developer responsible for app architecture, the rendering engine, Android storage integration, UI, and test coverage.',

        technicalChallenges: [
            {
                title: 'Smooth Scrolling on a Budget Phone',
                description:
                    'Drawn on the CPU, a frame cost about 16 ms on a OnePlus Nord N20, so scrolling ran at an uneven 30 fps. Moving the strip view to a GPU canvas brought frames back to every 16.6 ms, but meant painting on the GL thread: all view state sits behind one lock held for the whole frame, and fling frames are paced through Android\'s Choreographer because the GL surface doesn\'t wait for vsync.'
            },
            {
                title: 'Memory With Hundreds of Large Pages',
                description:
                    'MAUI\'s built-in image and list controls slow down and run out of memory on long chapters, so the reader decodes pages itself at view width, keeps only a margin of screens around the viewport, and draws zoomed pages from the same bitmaps instead of re-decoding them.'
            },
            {
                title: 'Android Scoped Storage',
                description:
                    'The library folder is picked through the Storage Access Framework with a persisted read grant, so the app needs no storage permission on any Android version. Archives are read through a seekable file descriptor rather than copied, so large CBZ files are never buffered whole.'
            },
            {
                title: 'Real-World Library Layouts',
                description:
                    'Libraries mix chapter folders, volume archives and nested volume folders. The scanner flattens them into series and chapters named by relative path, sorted naturally, without opening archives until a chapter is read; the last scan is cached so the library appears instantly at launch while a rescan runs in the background.'
            }
        ],

        architecture: [
            '.NET 10 MAUI (Android, API 26+)',
            'SkiaSharp (GPU-drawn reader)',
            'Engine-Free .NET Core Library',
            'Storage Access Framework',
            'SQLite Reading Progress'
        ],

        deepDive: [
            {
                title: 'Testing',
                description:
                    'Library scanning, archive reading, progress, zoom and layout math live in a plain .NET library with no MAUI or Android references, covered by 130+ xUnit tests that run on Windows without a device. Android-only APIs sit behind interfaces declared in that library.'
            },
            {
                title: 'Series Metadata',
                description:
                    'A PC-side script fills each series folder with a small JSON file and cover from AniList\'s public GraphQL API, so the phone app needs no network code and the metadata travels with the files.'
            }
        ]

    },

    {
        id: 'sleepfan',

        image: '/images/projects/sleepfan/sleepfan-sounds.webp',

        tile: 'tall',

        title: 'SleepFan',

        description:
            'A battery-light Android sleep-sound app in C# on .NET for Android: 19 fan, noise, machine and nature sounds that play all night with the screen locked, at about 1% battery per hour.',

        tags: [
            'C#',
            '.NET for Android',
            'Android',
            'Audio',
            'Mobile'
        ],

        status:
            'Complete',

        result:
            'Measured at about 1% battery per hour on a OnePlus Nord N20 with the screen off; the app\'s own process uses about 0.1 s of CPU per hour of playback.',

        link: '/projects/sleepfan',

        gallery: {
            phone: true,
            images: [
                { src: '/images/projects/sleepfan/sleepfan-playing.webp', alt: 'Now-playing card for Ocean waves with a pause button, above a grid of 19 sound tiles with the playing tile ringed in orange' },
                { src: '/images/projects/sleepfan/sleepfan-sounds.webp', alt: 'Main screen before playing: Box fan ready with a big play button, the sound grid and a volume slider' },
                { src: '/images/projects/sleepfan/sleepfan-lock-screen.webp', alt: 'Lock screen media controls showing Ocean waves playing with a pause button' }
            ]
        },

        overview: [
            'SleepFan is an Android app that plays fan, brown-noise, machine and nature sounds to sleep to. One screen: a now-playing card with a big play button, a grid of sound tiles and a volume slider. Sound keeps playing with the phone locked and after the app is swiped away, until it is stopped from the app, the notification or the lock screen.',
            'The number one rule was low battery use with the screen off, so every playback choice was measured on the phone with adb before it was kept. There are no network, analytics or ads, and no sleep timer by design.',
            'As the sole developer I own the design, the sound generator, the Android playback service and the battery measurements.'
        ],

        myRole:
            'Sole developer responsible for app architecture, procedural audio generation, Android playback and media integration, UI, and on-device battery profiling.',

        technicalChallenges: [
            {
                title: 'Seamless Loops Without Live Synthesis',
                description:
                    'Generating noise in real time would keep the CPU busy all night, so each sound is a pre-rendered 60 s loop at the phone\'s native 48 kHz. The noise is rendered 2 s past the end and that tail is folded onto the start with an equal-power crossfade, so the seam is inaudible and the level never dips. Tones and swells use whole-number frequencies so they repeat exactly and are never crossfaded against themselves, and every loop is normalized to the same loudness so switching sounds doesn\'t jump in volume.'
            },
            {
                title: 'Choosing the Player by Measurement',
                description:
                    'Compressed-audio offload looked cheapest on paper, but logcat and AudioManager showed this phone never offloads, so decoding AAC was pure cost: 13.7 s of CPU per minute with MediaPlayer against 4.9 s for a static-mode AudioTrack holding raw PCM with loop points set to repeat forever. The AudioTrack won, Media3 was removed, and the loop points also make the seam sample-exact.'
            },
            {
                title: 'Surviving the Phone\'s Background Killer',
                description:
                    'The app runs as a mediaPlayback foreground service with a MediaSession and MediaStyle notification for lock-screen controls. On-device logs showed the vendor\'s battery cleaner kills playback at media volume 0 after five minutes but leaves audible playback alone, so the app needs no battery-optimization exemption and holds no wake lock of its own.'
            },
            {
                title: 'Fast First Play',
                description:
                    'Loops are rendered on the phone and cached as PCM, so the APK ships no generated audio. Renders run one at a time behind a gate, and tapping past a sound cancels its render, so taps always feel instant. Nature recordings (CC0 and credited CC BY files) ship as OGG cut to their loop on the PC without re-encoding, and are decoded with NVorbis, which was about 15x faster on the phone than the platform decoder\'s per-packet IPC.'
            }
        ],

        architecture: [
            '.NET 10 for Android (API 26+, no MAUI)',
            'Static AudioTrack PCM Loops',
            'Foreground Service + MediaSession',
            'Engine-Free .NET Sound Generator',
            'adb batterystats Profiling'
        ],

        deepDive: [
            {
                title: 'Why Not MAUI',
                description:
                    'It is one screen, so MAUI\'s layers would only add startup time and APK size. The app uses Android views and services directly from C#, sharing the same .NET toolchain as Manga Reader.'
            },
            {
                title: 'Testing',
                description:
                    'The sound catalog and the loop generator live in a plain .NET library with xUnit tests that check the seam step, the loudness, and that the crossfade middle holds level. A PC tool renders every loop to WAV plus a three-times-repeated preview for listening to the seam.'
            },
            {
                title: 'Battery Method',
                description:
                    'Each playback change gets a screen-off run: reset batterystats, lock the phone for a set time, then read CPU time and wake locks per process, plus a quick /proc CPU-tick comparison for A/B tests. The hour-long run measured about 1.0-1.2% per hour, with almost all the cost in the system audio mixer every audio app pays.'
            }
        ]

    },

    {
        id: 'wordle-solver',

        image: '/images/projects/tiles/wordle-solver.webp',

        title: 'Wordle Solver',

        description:
            'An automated Wordle-playing solver that filters candidate words using constraint-based logic from each guess\'s letter feedback.',

        tags: [
            'C#',
            '.NET',
            'Algorithms',
            'Playwright'
        ],

        result:
            'Averages 3.6 guesses per solve, closely approaching the information-theoretic optimum.',

        link: '/projects/wordle-solver',

        featured: true,

        overview: [
            'An automated Wordle-playing solver that plays the daily puzzle end-to-end, filtering the candidate word list using constraint-based logic derived from each guess\'s letter feedback.',
            'Built to explore how closely a straightforward constraint-satisfaction approach can approach the information-theoretic optimum for the game, without relying on precomputed guess trees, in the spirit of 3Blue1Brown\'s information-theory breakdown of optimal Wordle strategy.'
        ],

        myRole:
            'Designed and built the solver\'s guessing strategy, scoring system, constraint-filtering logic, and browser automation end-to-end.',

        technicalChallenges: [
            {
                title: 'Algorithm Design',
                description:
                    'Implemented constraint-based candidate filtering from letter feedback (correct, present, absent) to narrow the word list after each guess.'
            },
            {
                title: 'Guess Strategy & Scoring',
                description:
                    'Scored candidate guesses by how much they narrow the remaining word list, balancing information gain against the odds of guessing correctly outright.'
            },
            {
                title: 'Browser Automation',
                description:
                    'Used Playwright to drive the live Wordle game, submit guesses, and read back letter-feedback state automatically.'
            }
        ],

        deepDive: [
            {
                title: 'Testing',
                description:
                    'The constraint-filtering logic is covered by unit tests validating candidate-narrowing behavior against known letter-feedback scenarios.'
            },
            {
                title: 'Performance',
                description:
                    'The candidate-filtering approach stays fast against the full solution word list, avoiding the need for precomputed guess trees.'
            }
        ],

        links: {
            github: 'https://github.com/austinrobichaux18/Wordle'
        }

    },

    {
        id: 'quiz',

        image: '/images/projects/tiles/quiz.webp',

        title: 'Quiz',

        description:
            'A browser-based quiz runner that reads and writes quiz files and score history directly to a local folder, no backend or accounts, built on the File System Access API.',

        tags: [
            'Angular',
            'TypeScript',
            'File System Access API',
            'IndexedDB'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/quiz',

        overview: [
            'Quiz loads a folder of JSON quiz files straight from disk via the File System Access API, no upload step and no server, then writes score history back into that same folder as quiz-scores.json.',
            'Built to explore what a fully local, no-backend web app can do when the browser is given direct (permissioned) read/write access to the filesystem, instead of defaulting to a database and an API layer.'
        ],

        myRole:
            'Designed and built the file-access flow, quiz-taking state machine, timing instrumentation, and score persistence end-to-end.',

        technicalChallenges: [
            {
                title: 'File System Access API Lifecycle',
                description:
                    'Persists the picked directory handle in IndexedDB so returning visitors skip the folder picker, then re-requests readwrite permission on each return visit since a stored handle doesn\'t carry permission forever.'
            },
            {
                title: 'Validating Untrusted JSON',
                description:
                    'Runtime type guards check arbitrary quiz files and quiz-scores.json against the expected shape before trusting them, rather than assuming well-formed input from disk.'
            },
            {
                title: 'Per-Question Timing',
                description:
                    'Tracks elapsed time per question and overall via signals and an interval timer, surfaced on the results screen without affecting the scoring logic itself.'
            },
            {
                title: 'Mouse/Keyboard Navigation',
                description:
                    'A global listener maps browser back/forward mouse buttons to previous/next question or screen, consistently across every view state in the quiz flow.'
            }
        ],

        architecture: [
            'File System Access API (directory picker)',
            'IndexedDB (persisted folder handle)',
            'Runtime JSON validation layer',
            'Angular signals (quiz state machine)',
            'JSON write-back (quiz-scores.json)'
        ],

        deepDive: [
            {
                title: 'State Modeling',
                description:
                    'A single view-state signal drives every screen transition explicitly, keeping the sample/folder/quiz-taking flows mutually exclusive by construction instead of juggling several boolean flags.'
            },
            {
                title: 'Testing',
                description:
                    'Covered by component and data-layer specs validating quiz/attempt shape checking independently of the UI.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/quiz',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/quiz'
        }

    },

    {
        id: 'localflix',

        image: '/images/projects/tiles/localflix.webp',

        title: 'LocalFlix',

        description:
            'A local media browser and player for a folder of video files that generates and caches its own episode thumbnails and resumes playback exactly where you left off.',

        tags: [
            'Angular',
            'File System Access API',
            'Canvas API',
            'HTML5 Video'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/localflix',

        overview: [
            'LocalFlix turns a folder of show/episode video files into a Netflix-style browsing experience entirely client-side: no uploads, no transcoding server, no media database.',
            'It generates its own poster art and episode thumbnails by sampling frames directly from the video files in the browser, and tracks per-episode watch progress in a history file written back to the same folder.'
        ],

        myRole:
            'Designed and built the folder traversal, thumbnail generation pipeline, playback/resume logic, and history persistence end-to-end.',

        technicalChallenges: [
            {
                title: 'Client-Side Thumbnail Generation',
                description:
                    'Seeks a detached, never-DOM-attached <video> element partway into a file, draws the frame to an offscreen canvas, and encodes it to a JPEG blob, then caches the result in a hidden folder via the File System Access API so it\'s never regenerated.'
            },
            {
                title: 'Bounded-Concurrency Pipeline',
                description:
                    'A small worker-pool pattern processes the shared queue of episodes so thumbnail generation never tries to open dozens of video files at once.'
            },
            {
                title: 'Stale-Write Protection',
                description:
                    'Generation counters are bumped on every folder or subfolder change; in-flight async thumbnail work checks the counter before writing results, so slow background work from a folder the user already left can\'t corrupt the view they\'re now on.'
            },
            {
                title: 'Resumable Watch History',
                description:
                    'Playback position, duration, and completion are written to a per-show history.json keyed by path relative to the show root, throttled to once every 5 seconds, so nested season folders never collide.'
            }
        ],

        architecture: [
            'File System Access API',
            'Recursive directory traversal (natural sort)',
            'Canvas-based thumbnail extraction (cached to disk)',
            'HTML5 video playback',
            'history.json progress persistence'
        ],

        deepDive: [
            {
                title: 'Memory Management',
                description:
                    'Every generated thumbnail and video object URL is tracked and explicitly revoked on folder change or component teardown, avoiding a classic blob-URL leak in a single-page app that never fully reloads.'
            },
            {
                title: 'Testing',
                description:
                    'Covered by component specs validating folder/show/episode state transitions.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/localflix',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/localflix'
        }

    },

    {
        id: 'kana',

        image: '/images/projects/tiles/kana.webp',

        imageFocus: 'top center',

        tile: 'wide',

        title: 'Japanese Kana Trainer',

        description:
            'An adaptive hiragana/katakana drilling tool that weights which characters you\'re quizzed on by a time-decayed miss rate, rather than drilling randomly or in a fixed order.',

        tags: [
            'Angular',
            'TypeScript',
            'SVG',
            'Speech Synthesis API'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/kana',

        overview: [
            'A spaced-practice tool for hiragana and katakana that adapts in real time to what the user is actually struggling with, instead of cycling through characters in a fixed or purely random order.',
            'Per-character accuracy and response time are tracked across sessions, with a custom weighted-selection algorithm biasing practice toward the characters that need it most.'
        ],

        myRole:
            'Designed and built the adaptive selection algorithm, practice-session state machine, stats/history persistence, and SVG trend visualization end-to-end.',

        technicalChallenges: [
            {
                title: 'Weighted-Random Adaptive Selection',
                description:
                    'Computes a per-character weight from a Laplace-smoothed miss rate (misses plus a time penalty, plus one, over attempts plus two), so characters answered wrong or slowly are sampled more often, while never repeating the immediately-previous character.'
            },
            {
                title: 'Response Time as a Soft Penalty',
                description:
                    'Average response time beyond a 2-second healthy threshold converts into a capped penalty folded into the same weight as misses, so stalling on a character pulls it back into rotation even when it\'s eventually answered correctly.'
            },
            {
                title: 'Sample-Size-Aware Mastery Badges',
                description:
                    'A flat miss-rate cutoff marks a character "struggling" immediately, but "mastered" status additionally requires a minimum attempt count, so one lucky guess can\'t earn the same badge a single miss can trigger.'
            },
            {
                title: 'Custom SVG Trend Chart',
                description:
                    'Session accuracy history is rendered as a hand-built line chart, manual path generation, hover tooltips, and gridlines, with no charting library dependency.'
            }
        ],

        architecture: [
            'Static kana dataset',
            'Weighted selection algorithm',
            'Angular signals (practice loop)',
            'Per-character stats + session history',
            'LocalStorage persistence + JSON import/export'
        ],

        deepDive: [
            {
                title: 'Algorithm Correctness',
                description:
                    'The character-matching, weighting, and persistence logic are unit-tested in isolation from the component, independent of the UI.'
            },
            {
                title: 'Progressive Enhancement',
                description:
                    'Speech Synthesis API support is feature-detected and used for optional audio playback of the current character, with a graceful no-op fallback when unavailable.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/kana',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/kana'
        }

    },

    {
        id: 'investment-calculator',

        image: '/images/projects/tiles/investment-calculator.webp',

        tile: 'wide',

        title: 'Investment Calculator',

        description:
            'A compound-interest and retirement-planning calculator with an attached household-budget estimator that models real 2025 U.S. federal tax brackets, FICA, and state tax rates rather than a simplified rule of thumb.',

        tags: [
            'Angular',
            'TypeScript',
            'SVG',
            'Financial Modeling'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/investment-calculator',

        overview: [
            'Projects an investment\'s ending balance, contributions, and interest from a starting amount, contribution schedule, and compounding frequency, then discounts the result to today\'s purchasing power.',
            'A companion household-budget widget estimates real take-home pay, using actual 2025 IRS tax brackets, FICA rules, and state tax rates, to translate a salary into a realistic monthly contribution figure instead of a guessed one.'
        ],

        myRole:
            'Designed and built the compounding engine, tax/budget calculator, SVG charts, and scenario history end-to-end.',

        technicalChallenges: [
            {
                title: 'Month-by-Month Compounding Engine',
                description:
                    'Supports five compounding frequencies plus continuous compounding, converted to a per-month growth factor, with contributions applied at either the beginning or end of each period and an optional delay while emergency-fund buffers are filled first.'
            },
            {
                title: 'Real vs. Nominal Projections',
                description:
                    'Every yearly balance is separately discounted back to today\'s purchasing power using an inflation-rate input, so long-horizon projections aren\'t misleadingly large in future dollars.'
            },
            {
                title: 'Goal-Seeking Time Horizon',
                description:
                    'Time horizon, retirement age, goal balance, and goal yearly withdrawal are four views of one value — editing any of them re-derives the rest. Whichever was edited last is held fixed: the horizon is a computed signal solved from the held target, so changing income, rates, or contributions re-solves it without retyping the goal. Balance and withdrawal goals are inverted by binary-searching the month count over the simulation, which works because the balance only grows with time.'
            },
            {
                title: 'Shareable, Agent-Readable Scenarios',
                description:
                    'Every input serializes to a readable query string from one parameter table, which also generates the JSON Schema for WebMCP tools — so a copied link restores the exact scenario, and in-browser AI agents can read results and change inputs through the same validated path the share link uses.'
            },
            {
                title: 'Progressive Tax Bracket Calculator',
                description:
                    'Implements the actual 2025 IRS federal brackets and standard deduction for single vs. married filing jointly, plus FICA (Social Security capped at the wage base, uncapped Medicare) and a per-state effective tax rate, to estimate real take-home pay from gross income.'
            },
            {
                title: 'Hand-Rolled SVG Visualizations',
                description:
                    'A stacked bar chart (contributions vs. interest per year) and a pie chart (principal/contributions/interest breakdown) are built from scratch with manual polar-to-Cartesian arc-path math, no charting library.'
            }
        ],

        architecture: [
            'Pure calculation functions (investment math, tax/budget math)',
            'Angular signals / computed() reactive pipeline',
            'Hand-built SVG charts',
            'LocalStorage-backed scenario history',
            'URL query-string scenario sharing + WebMCP agent tools'
        ],

        deepDive: [
            {
                title: 'Separation of Concerns',
                description:
                    'All financial math lives in plain, dependency-free functions decoupled from the component, making it directly unit-testable and reusable outside the UI.'
            },
            {
                title: 'Testing',
                description:
                    'The investment math, budget/tax math, persistence layer, and component are each covered by their own spec file.'
            },
            {
                title: 'Data Sourcing',
                description:
                    'Tax brackets, FICA rates, and income/spending averages are pulled from and cited to primary sources (IRS, SSA, BLS Consumer Expenditure Survey), with inline documentation of methodology and known limitations.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/investment-calculator',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/investment-calculator'
        }

    },

    {
        id: 'us-career-data',

        image: '/images/projects/tiles/us-career-data.webp',

        tile: 'wide',

        title: 'US Career Data',

        description:
            'A searchable, filterable explorer for ~830 U.S. occupations\' real BLS wage and employment-outlook data, with CSV export, a shareable-link-encoded filter state, and a quadrant scatter chart.',

        tags: [
            'Angular',
            'RxJS',
            'TypeScript',
            'Data Visualization'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/us-career-data',

        overview: [
            'Lets a visitor search, filter, sort, and compare national employment and wage data for roughly 830 U.S. occupations, sourced directly from the BLS Occupational Employment and Wage Statistics and Employment Projections programs.',
            'Filter state, sort order, and search terms all round-trip through a compact, shareable URL, so a specific filtered view can be bookmarked or sent to someone else, not just screenshotted.'
        ],

        myRole:
            'Designed and built the data-join pipeline, filtering/sorting engine, shareable-state encoding, CSV export, and scatter chart end-to-end.',

        technicalChallenges: [
            {
                title: 'Large Client-Side Dataset Pipeline',
                description:
                    'Joins two ~830-row JSON datasets (wage data and outlook data) by occupation code via a single forkJoin, then filters through seven category facets, six numeric range filters, and free-text search, all computed reactively.'
            },
            {
                title: 'Shareable, URL-Encoded Filter State',
                description:
                    'The entire filter/sort configuration round-trips through a compact JSON schema with short keys, URI-encoded into a single query parameter, validated by a defensive runtime type guard before anything from a URL or localStorage is trusted.'
            },
            {
                title: 'Domain-Specific Ordinal Sorting',
                description:
                    'Education level, experience required, AI exposure, and job outlook sort by a domain-specific rank order (e.g. high school diploma below bachelor\'s below doctorate) instead of alphabetically, matching how the data is actually meant to be read.'
            },
            {
                title: 'Custom Resizable Data Grid',
                description:
                    'A 14-column table with drag-to-resize columns, a show/hide column picker, and a synced top/bottom scrollbar, implemented without a grid library.'
            },
            {
                title: 'Quadrant Scatter Chart',
                description:
                    'Median salary against education-level rank, dot radius scaled by employment share and dot color by AI-exposure tier, built from scratch and plotted from the exact same filtered dataset as the table so chart and table always agree.'
            }
        ],

        architecture: [
            'Static BLS OEWS + Employment Projections datasets',
            'HttpClient + forkJoin (join by occupation code)',
            'Angular signals (filter/sort/pagination state)',
            'URL/localStorage-encoded shareable filter state',
            'CSV export / SVG scatter chart'
        ],

        deepDive: [
            {
                title: 'Data Provenance Transparency',
                description:
                    'A column glossary explicitly separates what\'s real sourced BLS data (education, experience, wage percentiles, projected growth) from what\'s this site\'s own rule-based estimate (job environment, AI exposure, remote-work potential), rather than presenting both as equally authoritative.'
            },
            {
                title: 'Performance',
                description:
                    'Filtering, sorting, and pagination are all derived through computed(), so the signal graph only recomputes when an actual dependency changes, even with ~830 rows re-filtered on every keystroke.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/us-career-data',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/us-career-data'
        }

    },

    {
        id: 'japanese-phrase-cards',

        image: '/images/projects/tiles/japanese-phrase-cards.webp',

        tile: 'wide',

        title: 'Japanese Travel Phrase Cards',

        description:
            'Mobile-first phrase cards for travelers in Japan, rendered from a typed phrase data file, with search, situation filters, a yen converter with typical prices in six home currencies, and a full-screen show mode built to be held up so a local reads the Japanese while the traveler reads the English, then taps one of the common answers to reply.',

        tags: [
            'Angular',
            'TypeScript',
            'Signals'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/japanese-phrase-cards',

        overview: [
            'Collects the polite phrases a tourist actually needs (asking for the bathroom, prices, recommendations, allergies, trains, hotels and emergencies), each with Japanese, romaji and English, grouped by situation.',
            'Tapping a card opens it full screen in large dark-on-white text so it can be shown to someone at arm\'s length, with previous/next buttons to move through the current results.'
        ],

        myRole:
            'Researched and wrote the phrase set, designed the card model, and built the page.',

        technicalChallenges: [
            {
                title: 'Show Mode Over Filtered Results',
                description:
                    'Search and the situation filter feed one computed list of visible phrases; show mode stores an index into that list, so previous/next wrap through exactly what is on screen, and keyboard arrows and Escape work on desktop. Every card gets a number from its position, assigned once in the data file so there are never gaps (a spec checks the 1, 2, 3… order), and a numeric query like "12" or "#12" jumps straight to that card. Cards are role="button" elements rather than <button>s so their text stays selectable on phones, and a tap that ends a text selection does not open show mode.'
            },
            {
                title: 'Readable Japanese at a Distance',
                description:
                    'Japanese text is tagged lang="ja" with a Japanese font stack so browsers pick Japanese rather than Chinese glyph forms, and show-mode text scales with the viewport via clamp(). Every kanji carries furigana: the data marks readings inline as {漢字|かんじ}, a pipe parses them into <ruby> segments, search runs on the stripped text, and a spec fails if any kanji is left without a reading. Readings are user-select: none, so copying a phrase yields clean Japanese.'
            }
        ],

        architecture: [
            'Static phrase data (core/data)',
            'Standalone component with Angular signals',
            'Pure filter function with unit tests'
        ],

        deepDive: [
            {
                title: 'Pure, Tested Filtering',
                description:
                    'The filter is an exported pure function matching English, romaji or Japanese case-insensitively and dropping empty groups, so it is tested without rendering the page; a data spec guards against duplicate or blank cards.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/japanese-phrase-cards',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/japanese-phrase-cards'
        }

    },

    {
        id: 'japanese-how-to-start',

        image: '/images/projects/tiles/japanese-how-to-start.webp',

        title: 'Japanese: How to Start',

        description:
            'A numbered beginner roadmap for learning Japanese, rendered entirely from a typed step data file, with per-step timing badges, warning callouts, and links that route internally to this site\'s own Kana and Grammar tools or out to external resources.',

        tags: [
            'Angular',
            'TypeScript',
            'Control Flow'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/japanese-how-to-start',

        overview: [
            'Lays out the order to learn Japanese in, from reading the Moe Way guide and drilling hiragana through daily Anki limits, a capped first pass of Cure Dolly grammar, and finally sentence mining and no-subs immersion.',
            'Acts as the entry point for the Japanese tools on this site: steps hand off to the Kana trainer, the Grammar module, and the Learning Resources hub at the moment they become useful.'
        ],

        myRole:
            'Wrote the roadmap from my own study experience, designed the step model, and built the page.',

        technicalChallenges: [
            {
                title: 'Mixed Internal and External Links',
                description:
                    'Each step link carries either an external url or an in-app route; the template renders routerLink for routes (no full page reload, lazy-loaded target) and a new-tab anchor for URLs, and a spec asserts every link sets exactly one of the two.'
            },
            {
                title: 'Optional Step Sections',
                description:
                    'Duration badges, bullet lists, and warning callouts are all optional fields, so steps of very different shapes render from one template with @if blocks instead of per-step markup.'
            }
        ],

        architecture: [
            'Static step data (core/data)',
            'Standalone component with RouterLink',
            'Angular @for / @if control flow'
        ],

        deepDive: [
            {
                title: 'Accessible Numbering',
                description:
                    'The visual step number is aria-hidden, while each heading carries a visually-hidden "Step N:" prefix inside a semantic ordered list, so screen readers announce position once rather than twice.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/japanese-how-to-start',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/japanese-how-to-start'
        }

    },

    {
        id: 'learning-resources',

        image: '/images/projects/tiles/learning-resources.webp',

        title: 'Japanese Learning Resources',

        description:
            'A searchable, categorized hub of external resources for learning Japanese, with live client-side filtering across dictionaries, grammar guides, graded readers, immersion tools, and community-sourced recommendation lists.',

        tags: [
            'Angular',
            'TypeScript',
            'Signals'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/learning-resources',

        overview: [
            'Collects external Japanese-learning resources (dictionary, grammar guides, comprehensible input, graded readers, Anki decks, podcasts, and community recommendation lists) into one categorized, searchable reference page.',
            'Built as the first of this site\'s "Modules" content-only tools, where the value is in the organization and curation of the list rather than any interactive practice mechanic.'
        ],

        myRole:
            'Designed the data model, wrote the categorized resource data, and built the filtering UI end-to-end.',

        technicalChallenges: [
            {
                title: 'Live, Cross-Field Search',
                description:
                    'A single search box filters resources by title or description text across every category simultaneously via a computed() signal, hiding any category left with zero matches rather than showing empty sections.'
            },
            {
                title: 'Data-Driven Content Model',
                description:
                    'Resources are plain data (category, title, optional URL, optional note) rather than hardcoded template markup, so adding or recategorizing a resource is a data-file edit, not a template change.'
            }
        ],

        architecture: [
            'Static categorized resource data (core/data)',
            'Angular signals (search filter state)',
            'computed() cross-field search'
        ],

        deepDive: [
            {
                title: 'Graceful Handling of Missing URLs',
                description:
                    'A resource\'s URL is optional in the model — entries with no stable public link (like a named Anki deck) render as plain text instead of a dead or guessed link.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/learning-resources',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/learning-resources'
        }

    },

    {
        id: 'grammar',

        image: '/images/projects/tiles/grammar.webp',

        tile: 'wide',

        title: 'Japanese Grammar',

        description:
            'A browsable reference for foundational Japanese grammar — particles, conjugation forms, and sentence structure — paired with a flashcard-style self-test mode to drill recall.',

        tags: [
            'Angular',
            'TypeScript',
            'Signals'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/grammar',

        overview: [
            'Collects foundational Japanese grammar points (particles, sentence enders, verb conjugation forms, negation, verb stem swaps, etc.) into a categorized, searchable reference, plus a flashcard practice mode to actively test recall instead of just re-reading.',
            'Extends the "Modules" content-tool pattern established by the Japanese Learning Resources module, adding a lightweight practice mechanic on top of the reference content.'
        ],

        myRole:
            'Designed the data model, transcribed and structured the grammar reference content, and built both the reference and practice UI end-to-end.',

        technicalChallenges: [
            {
                title: 'Shared Reference/Practice Data Model',
                description:
                    'Grammar points are plain data (category, term, summary, optional examples) consumed by two different views — a searchable reference list and a flattened, shuffled flashcard deck — without duplicating any content between them.'
            },
            {
                title: 'Self-Scoring Flashcard Session',
                description:
                    'The practice mode shuffles every grammar point into a one-pass deck, lets the user self-judge recall ("knew it" / "missed it") after revealing the answer, and reports a session accuracy score at the end — state managed entirely with signals, no persistence needed for a short per-visit drill.'
            }
        ],

        architecture: [
            'Static grammar reference data (core/data)',
            'Angular signals (search filter state, flashcard deck/session state)',
            'computed() cross-field search and derived session stats'
        ],

        deepDive: [
            {
                title: 'Data-Driven Content Model',
                description:
                    'Grammar points are organized by category as plain data rather than hardcoded template markup, so adding or editing a grammar point is a data-file edit, not a template change — consistent with the pattern used across this site\'s other content-driven modules.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/grammar',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/grammar'
        }

    },

    {
        id: 'reference-charts',

        image: '/images/projects/tiles/reference-charts.webp',

        title: 'Japanese Reference Charts',

        description:
            'Browsable vocabulary charts for Japanese covering various topics — paired with a flashcard-style self-test mode to drill recall.',

        tags: [
            'Angular',
            'TypeScript',
            'Signals'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/reference-charts',

        overview: [
            'Collects Japanese vocabulary into category-organized, searchable reference charts — tables rather than prose — starting with days of the week (each paired with the elemental kanji it\'s built from) and calendar/relative-day vocabulary, plus a flashcard practice mode over the same data.',
            'Kanji render with inline furigana (readings in a <ruby>/<rt> annotation above each character) instead of a separate romaji/hiragana column, so the chart reads the way a real Japanese reference does.',
            'Designed as an open-ended module: each vocabulary category (greetings, numbers, colors, etc.) slots in as another entry in the same data model without touching the page template, so future categories are a data-file edit, not new UI.'
        ],

        myRole:
            'Designed the data model, transcribed and verified the vocabulary reference content, and built both the chart and practice UI end-to-end.',

        technicalChallenges: [
            {
                title: 'Column-Agnostic Chart Rendering',
                description:
                    'Each reference table carries its own column definitions (key + label) alongside its rows, so the template renders any table\'s headers and cells generically — a category with different columns needs no template change.'
            },
            {
                title: 'Per-Character Furigana as Data',
                description:
                    'A cell is either plain text or an array of {text, reading} segments; the template renders segments with a reading as a <ruby>/<rt> pair and segments without one as plain text, so a compound word like 日曜日 can carry a different reading per kanji (にち／よう／び) without any string-parsing logic.'
            },
            {
                title: 'Shared Chart/Practice Data Model',
                description:
                    'A table opts into practice mode by naming which of its own columns is the flashcard "front"; the rest of that row\'s columns become the "back" automatically, so one data file drives both the browsable chart and a flattened, shuffled flashcard deck with no duplicated content.'
            }
        ],

        architecture: [
            'Static, column-described reference-chart data (core/data)',
            'Angular signals (search filter state, flashcard deck/session state)',
            'computed() cross-column search and derived session stats'
        ],

        deepDive: [
            {
                title: 'Data-Driven Content Model',
                description:
                    'Vocabulary categories, tables, and flashcard eligibility are all plain data rather than hardcoded template markup, so adding a new chart or vocabulary category is a data-file edit, not a template change — consistent with the pattern used across this site\'s other content-driven modules.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/reference-charts',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/reference-charts'
        }

    },

    {
        id: 'music-note-trainer',

        image: '/images/projects/tiles/music-note-trainer.webp',

        title: 'Music Note Trainer',

        description:
            'An adaptive treble and bass clef note-reading drill that weights which notes you\'re quizzed on by miss rate, with classic mnemonics ("Every Good Boy Does Fine", "All Cows Eat Grass") surfaced as an on-demand hint.',

        tags: [
            'Angular',
            'TypeScript',
            'SVG',
            'Signals'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/music-note-trainer',

        overview: [
            'A spaced-practice tool for reading notes on the treble and bass clef that adapts in real time to what the user is actually struggling with, weighted by per-note accuracy and response time across sessions.',
            'Covers the standard mnemonic note sets — "Every Good Boy Does Fine" (treble lines), "FACE" (treble spaces), "Good Boys Do Fine Always" (bass lines), "All Cows Eat Grass" (bass spaces) — plus the middle C ledger line, with each note\'s mnemonic word highlighted during practice.'
        ],

        myRole:
            'Designed and built the SVG staff renderer, adaptive selection algorithm, practice-session state machine, mnemonic hint system, and stats/history persistence end-to-end.',

        technicalChallenges: [
            {
                title: 'Inline SVG Staff Renderer',
                description:
                    'Renders a five-line staff with treble or bass clef symbol, note head at the correct staff position (1–5 for lines, 1.5–4.5 for spaces, 0 for ledger below), note stem direction determined by staff position, and a short ledger line drawn through note heads outside the staff — all from a staffPosition number, no image assets.'
            },
            {
                title: 'Weighted-Random Adaptive Selection',
                description:
                    'Uses the same Laplace-smoothed miss-rate weighting as the Kana Trainer: misses plus a time penalty (for notes answered slowly but correctly) over attempts plus two, so notes the user struggles with are sampled more often without repeating the immediately-previous note.'
            },
            {
                title: 'Mnemonic-Aware Hint System',
                description:
                    'Each note carries its mnemonic phrase and word index as data; the hint renders the full phrase with the current note\'s word highlighted in blue, so users can reinforce the memory hook without leaving the practice flow.'
            },
            {
                title: 'Single-Keystroke Answer Loop',
                description:
                    'Note names are single letters (A–G), so the answer loop is near-instantaneous: the first keystroke either matches and advances, or mismatches and shows the correct letter after a 900ms delay — tighter feedback than multi-character romaji entry.'
            }
        ],

        architecture: [
            'Static note dataset (treble/bass lines, spaces, ledger)',
            'Weighted selection algorithm (shared with Kana Trainer)',
            'Angular signals (practice loop)',
            'Per-note stats + session history',
            'LocalStorage persistence + JSON import/export',
            'Inline SVG staff rendering'
        ],

        deepDive: [
            {
                title: 'Algorithm Correctness',
                description:
                    'The note matching, weighting, and persistence logic are unit-tested in isolation from the component, independent of the UI — mirroring the same test coverage pattern as the Kana Trainer.'
            },
            {
                title: 'Shared Architecture with Kana Trainer',
                description:
                    'Deliberately mirrors the Kana Trainer\'s component architecture (same signal/state-machine pattern, same storage/selector structure) so the two tools are maintained consistently and new practice modules can follow the same blueprint.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/music-note-trainer',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/music-note-trainer'
        }

    },

    {
        id: 'morse-code',

        image: '/images/projects/tiles/morse-code.webp',

        title: 'Morse Code Trainer',

        description:
            'An audio-first Morse trainer built on the Koch method: characters play as a Web Audio tone at full speed, answers are timed, and the next character is offered once the active set holds 90% accuracy.',

        tags: [
            'Angular',
            'TypeScript',
            'Web Audio API',
            'Speech Synthesis',
            'Signals'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/morse-code',

        overview: [
            'A tool for learning Morse letters and numbers by ear, following the Koch method used by LCWO and CW Academy: start with two characters sent too fast to count dits, and add one more only once the current set is reliably recognised.',
            'There are no dot-dash charts in the training flow. A character plays and the learner types it into an answer box (or taps an answer button on a phone), graded automatically against a time limit, or switches to self-grading: name it, reveal it (the browser voice says it aloud) and mark it right or wrong. A passive Listen mode loops tone and voice for practice away from the keyboard.'
        ],

        myRole:
            'Researched the training method, then designed and built the tone generator, timing engine, adaptive character selection, readiness gate, drill state machine and persistence end-to-end.',

        technicalChallenges: [
            {
                title: 'Click-Free Tone Generation',
                description:
                    'Each character is scheduled as a sequence of Web Audio oscillator segments timed from the standard PARIS word length (dit = 1200 / wpm ms), with 5 ms gain ramps on every edge so the sine tone starts and stops without audible clicks. Speed and pitch are user-adjustable.'
            },
            {
                title: 'Timed Answers, Not Just Correct Ones',
                description:
                    'Instant character recognition is the real skill, so an answer only counts as "good" if it is correct and given within a time limit measured from the end of the tone. Running out of time reveals the character and records a miss.'
            },
            {
                title: 'A Readiness Gate That Measures Retention',
                description:
                    'The next character is offered only when the last 50 answers are at least 90% good, every active character is at least 80% good over its own recent attempts, and at least 20 of those answers come from today, so a streak from yesterday can\'t unlock a character on its own. All thresholds live in one config object.'
            },
            {
                title: 'Cancellable Async Drill Loop',
                description:
                    'Tone, pause and voice steps are awaited promises that resolve false when interrupted. A run token bumped on every new round or screen change lets stale steps bail out, so answering early, ending a drill or leaving the page never leaves a tone or timer running.'
            }
        ],

        architecture: [
            'Koch-order character dataset (letters and numbers)',
            'Pure timing, selection and readiness engines with unit tests',
            'Web Audio sine tone + speechSynthesis voice',
            'Angular signals (drill state machine)',
            'Per-character stats + LocalStorage persistence'
        ],

        deepDive: [
            {
                title: 'Adaptive Character Selection',
                description:
                    'Each character is weighted by its smoothed recent miss rate, a penalty for slow answers, and a boost if it hasn\'t been heard for 12 hours. A newly added character gets a fixed share of draws until it has 20 answers, so it gets practised without crowding out the rest.'
            },
            {
                title: 'Research-Backed Defaults',
                description:
                    'Defaults follow published practice: LCWO\'s Koch character order, 20 wpm character speed (fast enough that dits can\'t be counted), and a 2-second answer window matching CW Academy\'s beginner pace. The design doc records the sources and notes where the evidence is tradition rather than tested science.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/morse-code',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/morse-code'
        }

    },

    {
        id: 'python-for-csharp',

        image: '/images/projects/tiles/python-for-csharp.webp',

        title: 'Python for C# Devs',

        description:
            'A lesson-based reference module for experienced .NET developers learning Python, presenting key concepts side-by-side with their C# equivalents and ending each lesson with a short multiple-choice quiz.',

        tags: [
            'Angular',
            'TypeScript',
            'Signals'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/python-for-csharp',

        overview: [
            'A self-contained learning tool that presents Python concepts alongside their C# equivalents — variables, null/None, string formatting, collections, and LINQ translation — framed for developers who already know the .NET ecosystem.',
            'Each lesson is a set of annotated side-by-side code comparisons (C# on the left, Python on the right) with gotcha notes, followed by a per-lesson multiple-choice quiz to test recall.'
        ],

        myRole:
            'Designed the lesson and quiz data model, authored the comparison content, and built the lesson/quiz UI end-to-end.',

        technicalChallenges: [
            {
                title: 'Lesson + Quiz State Machine',
                description:
                    'A single viewState signal drives three mutually exclusive views — lesson list, lesson content, and quiz — with quiz answer state, submission, and scoring all derived via computed() signals from the selected lesson and the user\'s answers array.'
            },
            {
                title: 'Structured Content Model',
                description:
                    'Lessons are plain data (title, description, code comparisons with C#/Python snippets and notes, plus quiz questions with options, correct index, and explanation), so adding a new lesson or question is a data-file edit with no template changes.'
            }
        ],

        architecture: [
            'Static lesson + quiz data (core/data)',
            'Angular signals (viewState, quiz answers, score)',
            'computed() quiz scoring and all-answered check'
        ],

        deepDive: [
            {
                title: 'Content Framing',
                description:
                    'Comparisons are written from the perspective of someone who already knows C# — notes emphasize gotchas and semantic differences (e.g., `is None` vs `== None`, list comprehension ordering) rather than restating beginner Python fundamentals.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/python-for-csharp',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/python-for-csharp'
        }

    },

    {

        id: 'my-kitchen',

        image: '/images/projects/tiles/my-kitchen.webp',

        title: 'My Kitchen',

        description:
            'A local-first family recipe manager: text-first recipe entry with live ingredient parsing, option groups within a dish, servings scaling, cook mode, and a cook log that drives "what should we make?" suggestions.',

        tags: [
            'Angular',
            'TypeScript',
            'Signals',
            'File System Access API'
        ],

        result:
            'A self-contained tool in this site\'s "Modules" section.',

        link: '/projects/my-kitchen',

        overview: [
            'A recipe library for the dishes a family actually cooks, stored as one folder per recipe (recipe.json plus photos, optionally grouped one level deep) in a local folder the user picks — nothing is uploaded.',
            'Recipes are typed or pasted as plain text and parsed live into structured ingredients (quantity, range, unit, package size, prep, flags), support option groups like toppings or protein swaps, scale by servings, and log each cook with options, rating and notes.',
            'A read-only demo with sample recipes runs in any browser, so it can be tried without a recipes folder or File System Access API support.'
        ],

        myRole:
            'Planned the module against explicit grading criteria (usefulness, ease of use, trust, future pantry/cost/nutrition features), designed the data model, and built the parser, storage layer and UI end-to-end.',

        technicalChallenges: [
            {
                title: 'Ingredient Parsing That Never Loses Data',
                description:
                    'A tolerant parser turns lines like "1 (14 oz) can diced tomatoes, drained" or "2–3 cloves garlic" into canonical units, ranges and package sizes, but always keeps the raw line. Re-parsing edited text matches each line back to its previous version, so manual fixes and future pantry links survive edits — verified by round-trip tests.'
            },
            {
                title: 'Options Within a Dish',
                description:
                    'Pick-one and pick-any option groups (each with their own ingredients and steps) flow through the recipe view, servings scaler, cook mode and cook log, so "ramen with egg" and "ramen with tofu" are one recipe instead of drifting copies.'
            },
            {
                title: 'Storage Behind an Interface',
                description:
                    'All reads and writes go through a KitchenStore interface: a File System Access implementation for real use (atomic writes, deletes moved to a _trash folder) and an in-memory one for tests, so a cloud backend can replace the folder later without touching the pages.'
            }
        ],

        architecture: [
            'Child routes sharing a route-scoped state service (signals)',
            'Pure, unit-tested lib layer: parser, scaler, loader/validator, suggestions, recipe checks',
            'KitchenStore interface with folder and in-memory implementations',
            'Client-side image resizing to WebP with thumbnails'
        ],

        deepDive: [
            {
                title: 'Kitchen-Aware Scaling',
                description:
                    'Scaled amounts round to measurable fractions (⅓ cup, 3 ¾ tbsp, 375 g), whole items never go fractional ("1.5 eggs" becomes "1–2 eggs"), and to-taste or [no-scale] lines are left exactly as written.'
            },
            {
                title: 'Trust and Suggestions',
                description:
                    'Recipes carry a trust status (untested → tested → ours) and a target frequency; the cook log feeds "due again" suggestions, a first-cook "keep it?" prompt, and live recipe checks that flag steps mentioning unlisted ingredients.'
            }
        ],

        links: {
            demo: 'https://austinrobichaux.com/modules/my-kitchen',
            github: 'https://github.com/austinrobichaux18/portfolio/tree/master/src/other-modules/app/pages/my-kitchen'
        }

    }

];
