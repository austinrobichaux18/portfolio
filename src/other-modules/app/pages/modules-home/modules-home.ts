import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { modules } from '../../core/data/modules';
import { ModuleGroup } from '../../core/models/Module';

@Component({
  selector: 'app-modules-home',
  imports: [RouterLink, DatePipe],
  templateUrl: './modules-home.html',
  styleUrl: './modules-home.scss',
})
export class ModulesHome {
  readonly groups: { label: ModuleGroup; modules: typeof modules }[] = (
    ['Local Folder', 'Finance', 'Japanese', 'Programming', 'Music', 'Radio'] as ModuleGroup[]
  ).map((label) => ({ label, modules: modules.filter((m) => m.group === label) }));
}
