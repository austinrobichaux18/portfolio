// /projects: bento grid of project tiles, grouped by the sections in core/data/project-sections.ts.
import { Component } from '@angular/core';
import { ProjectTile } from '../../shared/project-tile/project-tile';
import { projects } from '../../core/data/projects';
import { projectSections } from '../../core/data/project-sections';

@Component({
  selector: 'app-projects',
  imports: [ProjectTile],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {

    sections = projectSections.map((section) => ({
        ...section,
        projects: section.projectIds.map((id) => projects.find((project) => project.id === id)!),
    }));

}
