// /games: the 21 Goblins studio header and one showcase per game (screenshot gallery + copy).
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { games } from '../../core/data/games';
import { studio } from '../../core/data/studio';
import { ImageGallery } from '../../shared/image-gallery/image-gallery';

@Component({
  selector: 'app-games',
  imports: [RouterLink, ImageGallery],
  templateUrl: './games.html',
  styleUrl: './games.scss',
})
export class Games {
  games = games;
  studio = studio;
}
