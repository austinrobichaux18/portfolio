import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Component } from '@angular/core';
import { ModulesShell, moduleForUrl, navTitle } from './modules-shell';
import { modules } from '../../core/data/modules';

@Component({ template: '' })
class Blank {}

describe('moduleForUrl', () => {
  it('finds the module from its route segment, ignoring query, fragment and child paths', () => {
    expect(moduleForUrl('/modules/kana')?.id).toBe('kana');
    expect(moduleForUrl('/modules/investment-calculator?start=5#x')?.id).toBe(
      'investment-calculator',
    );
    expect(moduleForUrl('/modules/my-kitchen/r/abc/cook')?.id).toBe('my-kitchen');
    expect(moduleForUrl('/modules')).toBeUndefined();
  });
});

describe('navTitle', () => {
  it('drops the group name the heading already shows', () => {
    const byId = (id: string) => modules.find((m) => m.id === id)!;
    expect(navTitle(byId('japanese-how-to-start'))).toBe('How to Start');
    expect(navTitle(byId('kana'))).toBe('Kana');
    expect(navTitle(byId('quiz'))).toBe('Quiz');
  });
});

describe('ModulesShell', () => {
  async function setup(url: string) {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [ModulesShell],
      providers: [
        provideRouter([
          {
            path: 'modules',
            component: ModulesShell,
            children: [{ path: '**', component: Blank }],
          },
        ]),
      ],
    });
    await TestBed.inject(Router).navigateByUrl(url);
    const fixture = TestBed.createComponent(ModulesShell);
    await fixture.whenStable();
    return fixture;
  }

  it('opens only the current module group and marks the current link', async () => {
    const fixture = await setup('/modules/kana');
    const shell = fixture.componentInstance;
    expect(shell.isOpen('Japanese')).toBe(true);
    expect(shell.isOpen('Finance')).toBe(false);

    const active = fixture.nativeElement.querySelector('a.active') as HTMLAnchorElement;
    expect(active.textContent?.trim()).toBe('Kana');
  });

  it('lets groups be toggled by hand', async () => {
    const shell = (await setup('/modules/kana')).componentInstance;
    shell.toggleGroup('Japanese');
    shell.toggleGroup('Finance');
    expect(shell.isOpen('Japanese')).toBe(false);
    expect(shell.isOpen('Finance')).toBe(true);
  });

  it('remembers the collapsed sidebar', async () => {
    const shell = (await setup('/modules/kana')).componentInstance;
    shell.toggleCollapsed();
    expect(shell.collapsed()).toBe(true);
    expect(localStorage.getItem('other-modules-shell:collapsed')).toBe('true');
  });
});
