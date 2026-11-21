import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Games } from './games';
import { games } from '../../core/data/games';
import { projects } from '../../core/data/projects';
import { studio } from '../../core/data/studio';

describe('Games', () => {
  let component: Games;
  let fixture: ComponentFixture<Games>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Games],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Games);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('renders one article per game', () => {
    const articles = fixture.nativeElement.querySelectorAll('article.game');
    expect(articles.length).toBe(games.length);
  });

  it('swaps the hero image when a thumbnail is clicked', () => {
    const game = games.find((g) => g.images.length > 1)!;
    const article: HTMLElement = fixture.nativeElement.querySelector(`#${game.id}`);
    article.querySelectorAll<HTMLButtonElement>('.thumbs button')[1].click();
    fixture.detectChanges();
    expect(article.querySelector('.hero')!.getAttribute('src')).toBe(game.images[1].src);
    expect(component.heroIndex(game.id)).toBe(1);
  });
});

describe('games data', () => {
  it('has unique ids', () => {
    expect(new Set(games.map((g) => g.id)).size).toBe(games.length);
  });

  it('gives every game a title and at least one image with alt text', () => {
    for (const game of games) {
      expect(game.title.trim().length).toBeGreaterThan(0);
      expect(game.images.length).toBeGreaterThan(0);
      for (const image of game.images) {
        expect(image.src).toMatch(/^\/images\/games\/.+\.webp$/);
        expect(image.alt.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('uses https for every outbound link', () => {
    const urls = [
      studio.site,
      ...studio.socials.map((s) => s.url),
      ...games.flatMap((g) => g.links.map((l) => l.url)),
    ];
    for (const url of urls) {
      expect(url).toMatch(/^https:\/\//);
    }
  });

  it('points case studies at an existing project with the same id', () => {
    const projectIds = new Set(projects.map((p) => p.id));
    for (const game of games) {
      if (game.caseStudy) {
        expect(game.caseStudy).toBe(`/projects/${game.id}`);
        expect(projectIds.has(game.id)).toBe(true);
      }
    }
  });
});
