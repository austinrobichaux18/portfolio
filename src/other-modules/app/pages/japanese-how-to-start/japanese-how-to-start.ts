/** Japanese "How to Start": a read-only, numbered beginner roadmap rendered from core/data/japanese-start-steps. */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JAPANESE_START_STEPS } from '../../core/data/japanese-start-steps';

@Component({
  selector: 'app-japanese-how-to-start',
  imports: [RouterLink],
  templateUrl: './japanese-how-to-start.html',
  styleUrl: './japanese-how-to-start.scss',
})
export class JapaneseHowToStart {
  readonly steps = JAPANESE_START_STEPS;
}
