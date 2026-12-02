// Sections of the /projects bento grid and the order of their tiles.
// Order matters: with each project's `tile` size it decides how a 4-column row fills (see docs/projects-page.md).
import { ProjectSection } from '../models/ProjectSection';

export const projectSections: ProjectSection[] = [
    {
        id: 'flagship',
        title: 'Flagship',
        blurb: 'Games, enterprise work and shipped apps.',
        projectIds: ['hexing', 'manga-reader', 'sleepfan', 'enterprise-platforms', 'taskbar', 'qwonks'],
    },
    {
        id: 'tools',
        title: 'Tools',
        blurb: 'Small apps and utilities. Most run live in this site\'s Modules section.',
        projectIds: ['investment-calculator', 'us-career-data', 'localflix', 'my-kitchen', 'quiz', 'wordle-solver'],
    },
    {
        id: 'learning',
        title: 'Learning',
        blurb: 'Adaptive trainers that drill what you miss, plus a Japanese study kit.',
        projectIds: [
            'kana', 'music-note-trainer', 'morse-code',
            'japanese-phrase-cards', 'python-for-csharp', 'reference-charts',
            'grammar', 'japanese-how-to-start', 'learning-resources',
        ],
    },
];
