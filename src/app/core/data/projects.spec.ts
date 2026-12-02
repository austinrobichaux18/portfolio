import { projects } from './projects';
import { projectSections } from './project-sections';

describe('projects data', () => {

  it('puts every project in exactly one /projects section', () => {
    const listed = projectSections.flatMap((section) => section.projectIds);
    expect(new Set(listed).size).toBe(listed.length);
    expect([...listed].sort()).toEqual(projects.map((project) => project.id).sort());
  });

  it('gives every project a site-relative webp tile image', () => {
    for (const project of projects) {
      expect(project.image, project.id).toMatch(/^\/images\/.+\.webp$/);
    }
  });

  it('has a non-empty id and title for every project', () => {
    for (const project of projects) {
      expect(project.id.trim().length).toBeGreaterThan(0);
      expect(project.title.trim().length).toBeGreaterThan(0);
    }
  });

  it('has unique ids', () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('points internal case-study links at the project\'s own id', () => {
    for (const project of projects) {
      if (project.link && !/^https?:\/\//.test(project.link)) {
        expect(project.link).toBe(`/projects/${project.id}`);
      }
    }
  });

  it('gives every gallery image a site-relative webp path and alt text', () => {
    for (const project of projects) {
      for (const image of project.gallery?.images ?? []) {
        expect(image.src).toMatch(/^\/images\/.+\.webp$/);
        expect(image.alt.trim().length).toBeGreaterThan(0);
      }
    }
  });

});
