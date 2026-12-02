// Layout for every module page (not the Modules home): a left sidebar listing all modules by
// group, with the current module's group expanded, next to the module itself. The whole
// sidebar collapses to a slim rail on desktop (remembered per browser); on narrow screens it
// becomes a "Modules" disclosure above the page.
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { moduleGroups, modules } from '../../core/data/modules';
import { Module, ModuleGroup } from '../../core/models/Module';

const COLLAPSED_KEY = 'other-modules-shell:collapsed';

/** The module whose route is the first segment after /modules in `url`, if any. */
export function moduleForUrl(url: string): Module | undefined {
  const segment = url.split(/[?#]/)[0].split('/').filter(Boolean)[1];
  return modules.find((m) => m.route === segment);
}

/** Sidebar label: the title without its group name, which the group heading already shows. */
export function navTitle(m: Module): string {
  return m.title.replace(new RegExp(`^${m.group}:?\\s+`), '');
}

@Component({
  selector: 'app-modules-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './modules-shell.html',
  styleUrl: './modules-shell.scss',
})
export class ModulesShell {
  private readonly router = inject(Router);

  readonly groups = moduleGroups.map((label) => ({
    label,
    modules: modules.filter((m) => m.group === label),
  }));

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  readonly current = computed(() => moduleForUrl(this.url()));

  /** Groups the user opened or closed by hand; the current module's group is open otherwise. */
  private readonly toggled = signal(new Map<ModuleGroup, boolean>());

  readonly collapsed = signal(readCollapsed());
  readonly mobileOpen = signal(false);

  readonly navTitle = navTitle;

  isOpen(group: ModuleGroup): boolean {
    return this.toggled().get(group) ?? group === this.current()?.group;
  }

  toggleGroup(group: ModuleGroup): void {
    const next = new Map(this.toggled());
    next.set(group, !this.isOpen(group));
    this.toggled.set(next);
  }

  toggleCollapsed(): void {
    this.collapsed.update((c) => !c);
    try {
      localStorage.setItem(COLLAPSED_KEY, String(this.collapsed()));
    } catch {
      // storage blocked: the choice just isn't remembered
    }
  }
}

function readCollapsed(): boolean {
  try {
    return localStorage.getItem(COLLAPSED_KEY) === 'true';
  } catch {
    return false;
  }
}
