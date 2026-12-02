import { GalleryImage } from './GalleryImage';

export interface Project {

    id: string;

    title: string;

    description: string;

    tags: string[];

    /** Tile picture on /projects (site-relative webp). */
    image?: string;

    /** CSS object-position for the tile picture; default 'top left'. Use 'top center' when the subject sits mid-image, since phone tiles crop wide pictures hard. */
    imageFocus?: string;

    /** Bento tile size on /projects: large = 2x2, wide = 2x1, tall = 1x2; omitted = 1x1. */
    tile?: 'large' | 'wide' | 'tall';

    status?: string;

    link?: string;

    repo?: string;

    result?: string;

    featured?: boolean;

    /** Screenshots shown at the top of the case study; `phone` for tall portrait captures. */
    gallery?: { images: GalleryImage[]; phone?: boolean };

    overview?: string[];

    myRole?: string;

    technicalChallenges?: { title: string; description: string }[];

    architecture?: string[];

    deepDive?: { title: string; description: string }[];

    links?: {
        github?: string;
        demo?: string;
        docs?: string;
        video?: string;
        steam?: string;
    };

}
