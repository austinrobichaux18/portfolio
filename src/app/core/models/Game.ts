// A game shown on the /games page: copy, screenshots (first is the hero) and outbound links.
export interface Game {
    id: string;
    title: string;
    tagline: string;
    genre: string;
    engine: string;
    platform: string;
    status: string;
    description: string;
    highlights: string[];
    images: { src: string; alt: string }[];
    /** Internal case-study route, `/projects/<id>`. */
    caseStudy?: string;
    links: { label: string; url: string }[];
}
