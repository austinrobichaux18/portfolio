import { GalleryImage } from './GalleryImage';

export interface Project {

    id: string;

    title: string;

    description: string;

    tags: string[];

    image?: string;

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
