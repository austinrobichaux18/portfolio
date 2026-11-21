// The indie label the games ship under (header block of the /games page).
export interface Studio {
    name: string;
    blurb: string;
    site: string;
    socials: { label: string; url: string }[];
}
