// A titled group of project tiles on the /projects page.
export interface ProjectSection {
    id: string;
    title: string;
    blurb: string;
    /** Project ids in display order; every project belongs to exactly one section. */
    projectIds: string[];
}
