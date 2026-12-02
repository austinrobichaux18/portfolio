// Image-filled bento tile for one project on /projects: picture, status badge, title, tags,
// and a description that slides up on hover/focus (always shown on touch screens and large tiles).
import { NgTemplateOutlet } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../core/models/Project';

@Component({
  selector: 'app-project-tile',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './project-tile.html',
  styleUrl: './project-tile.scss',
})
export class ProjectTile {

    @Input() project!: Project;

    get isExternalLink(): boolean {
        return !!this.project.link && /^https?:\/\//.test(this.project.link);
    }

    get meta(): string {
        return this.project.tags.slice(0, 2).join(' · ');
    }

}
