// /games: the 21 Goblins studio header and one showcase per game (hero image + thumbnail gallery).
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { games } from '../../core/data/games';
import { studio } from '../../core/data/studio';

@Component({
  selector: 'app-games',
  imports: [RouterLink],
  templateUrl: './games.html',
  styleUrl: './games.scss',
})
export class Games {
  games = games;
  studio = studio;

  /** Which image is in each game's hero slot, by game id (default: the first). */
  private selected = signal<Record<string, number>>({});

  heroIndex(gameId: string): number {
    return this.selected()[gameId] ?? 0;
  }

  select(gameId: string, index: number): void {
    this.selected.update((s) => ({ ...s, [gameId]: index }));
  }
}
