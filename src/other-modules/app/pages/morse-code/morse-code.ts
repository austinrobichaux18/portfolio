/**
 * Morse Code Trainer page: audio-first Koch-method drill (docs/morse-code-trainer.md).
 * Owns the screens (setup, learn, drill, listen, results), the drill loop and keyboard
 * shortcuts; timing, readiness, selection and storage live in the sibling pure files.
 */
import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnalyticsService } from '../../../../app/core/services/analytics';
import { MorseAnswer, MorseSettings } from '../../core/models/MorseStats';
import {
  KOCH_ORDER,
  KOCH_STAGES,
  MIN_ACTIVE,
  MORSE_CHARS,
  codeDisplay,
  morseChar,
  stageChars,
  stageReached,
} from '../../core/data/morse-chars';
import { MorseAudio } from './morse-audio';
import { LOG_CAP, READINESS, addToStats, checkReadiness, medianMs } from './morse-readiness';
import { pickNextChar } from './morse-selector';
import {
  SETTING_LIMITS,
  loadProgress,
  loadSettings,
  loadStats,
  resetHistory,
  saveProgress,
  saveSettings,
  saveStats,
} from './morse-storage';

type ViewState = 'setup' | 'learn' | 'drill' | 'listen' | 'results';
type DrillPhase = 'playing' | 'waiting' | 'revealed';

interface RoundResult {
  correct: boolean;
  good: boolean;
  ms: number;
  timedOut: boolean;
  /** Type mode: what the learner pressed. */
  typed?: string;
}

/** Answers faster than this are "instant" (plan: just above the 600 ms ICR target). */
export const INSTANT_MS = 1000;
const NEXT_DELAY_MS = 400;
const TIMEOUT_SHOW_MS = 1500;
const TYPED_RIGHT_SHOW_MS = 700;
const TYPED_WRONG_SHOW_MS = 1600;
const LEARN_LOOPS = 15;

@Component({
  selector: 'app-morse-code',
  imports: [RouterLink],
  providers: [MorseAudio],
  templateUrl: './morse-code.html',
  styleUrl: './morse-code.scss',
})
export class MorseCode {
  private readonly audio = inject(MorseAudio);
  private readonly analytics = inject(AnalyticsService);

  protected readonly limits = SETTING_LIMITS;
  protected readonly readinessRule = READINESS;
  protected readonly instantMs = INSTANT_MS;
  protected readonly totalChars = KOCH_ORDER.length;
  protected readonly stageCount = KOCH_STAGES.length;
  protected readonly stages = KOCH_STAGES;
  protected readonly minActive = MIN_ACTIVE;
  protected readonly code = (char: string) => codeDisplay(morseChar(char).code);
  /** The reference grid at the bottom of setup: every character with its code. */
  protected readonly gridSections = [
    { label: 'Letters', chars: MORSE_CHARS.filter((c) => /[A-Z]/.test(c.char)) },
    { label: 'Numbers', chars: MORSE_CHARS.filter((c) => /[0-9]/.test(c.char)) },
    { label: 'Punctuation', chars: MORSE_CHARS.filter((c) => c.punctuation) },
  ];

  protected readonly settings = signal<MorseSettings>(loadSettings());
  protected readonly progress = signal(loadProgress());
  protected readonly stats = signal(loadStats());

  protected readonly viewState = signal<ViewState>('setup');
  protected readonly phase = signal<DrillPhase>('playing');
  protected readonly current = signal<string | null>(null);
  protected readonly result = signal<RoundResult | null>(null);
  protected readonly sessionLog = signal<MorseAnswer[]>([]);
  protected readonly offerDismissed = signal(false);
  protected readonly loopChar = signal<string | null>(null);
  protected readonly loopRevealed = signal(false);
  protected readonly looping = signal(false);
  /** Drill paused with Space: sound and the time limit stop until resumed. */
  protected readonly paused = signal(false);
  private readonly typeBox = viewChild<ElementRef<HTMLInputElement>>('typeBox');
  protected readonly confirmingReset = signal(false);

  protected readonly active = computed(() => this.progress().active);
  private readonly activeSet = computed(() => new Set(this.active()));
  /** First character in the Koch order that isn't active yet. */
  protected readonly nextChar = computed(
    () => KOCH_ORDER.find((c) => !this.activeSet().has(c)) ?? null,
  );
  protected readonly stage = computed(() => stageReached(this.active()));
  /** The most recently added character gets extra draws while it is new. */
  private readonly newestChar = computed(() =>
    this.active().length > MIN_ACTIVE ? this.active()[this.active().length - 1] : null,
  );
  protected readonly readiness = computed(() =>
    checkReadiness(this.progress().log, this.stats(), this.active(), Date.now()),
  );
  protected readonly showOffer = computed(
    () => this.readiness().ready && this.nextChar() !== null && !this.offerDismissed(),
  );
  protected readonly charRows = computed(() =>
    this.active().map((char) => {
      const recent = this.stats()[char]?.recent ?? [];
      const good = recent.filter((r) => r.good).length;
      return {
        char,
        goodPct: recent.length ? Math.round((good / recent.length) * 100) : null,
        medianMs: medianMs(this.stats(), char),
        weak: this.readiness().weakChars.includes(char),
      };
    }),
  );
  protected readonly windowGoodPct = computed(() => {
    const g = this.readiness().windowGood;
    return g === null ? null : Math.round(g * 100);
  });
  protected readonly summary = computed(() => summarise(this.sessionLog()));

  private toneEndAt = 0;
  /** Self mode: reveal time, held until the learner grades. */
  private pendingMs = 0;
  private limitTimer: ReturnType<typeof setTimeout> | null = null;
  /** Bumped by every new round or screen change; stale async steps check it and bail. */
  private run = 0;
  private wakeLock: WakeLockSentinel | null = null;

  constructor() {
    effect(() =>
      this.viewState() === 'setup' || this.viewState() === 'results'
        ? this.releaseWake()
        : this.keepAwake(),
    );
    const onVisible = () => {
      if (document.visibilityState === 'visible' && this.isRunning()) this.keepAwake();
    };
    document.addEventListener('visibilitychange', onVisible);
    inject(DestroyRef).onDestroy(() => {
      document.removeEventListener('visibilitychange', onVisible);
      this.halt();
      this.releaseWake();
    });
  }

  // ----- settings -----

  protected updateSetting<K extends keyof MorseSettings>(key: K, value: MorseSettings[K]): void {
    this.settings.update((s) => ({ ...s, [key]: value }));
    saveSettings(this.settings());
  }

  protected numberFrom(event: Event): number {
    return Number((event.target as HTMLInputElement).value);
  }

  protected checkedFrom(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }

  /** Setup chips: tap to hear a character and its name. */
  protected async hear(char: string): Promise<void> {
    this.halt();
    const token = this.run;
    const s = this.settings();
    if (!(await this.audio.play(morseChar(char).code, s.wpm, s.toneHz)) || token !== this.run) {
      return;
    }
    if (s.voice && (await this.audio.wait(300))) await this.audio.speak(morseChar(char).spoken);
  }

  // ----- character set -----

  protected addNext(): void {
    const next = this.nextChar();
    if (!next) return;
    this.setProgress({ active: [...this.active(), next], log: [] });
    this.offerDismissed.set(false);
    this.analytics.track('morse_char_added', { char: next, count: this.active().length });
    this.startLearn(next);
  }

  protected isActive(char: string): boolean {
    return this.activeSet().has(char);
  }

  /** Grid tile: add a character (and play it) or drop it, keeping at least MIN_ACTIVE. */
  protected toggleChar(char: string): void {
    if (this.isActive(char)) {
      if (this.active().length <= MIN_ACTIVE) return;
      this.setProgress({
        active: this.active().filter((c) => c !== char),
        log: this.progress().log.filter((a) => a.char !== char),
      });
    } else {
      // A new character restarts the readiness count, as with the 90% offer.
      this.setProgress({ active: [...this.active(), char], log: [] });
      void this.hear(char);
    }
    this.offerDismissed.set(false);
  }

  /** Stage stepper: the active set becomes every character in stages 1..stage. */
  protected setStage(stage: number): void {
    if (stage < 1 || stage > KOCH_STAGES.length) return;
    const chars = stageChars(stage);
    const same =
      chars.length === this.active().length && chars.every((c) => this.activeSet().has(c));
    if (same) return;
    // Adding characters restarts the readiness count; only dropping some keeps it.
    const grows = chars.some((c) => !this.activeSet().has(c));
    const kept = new Set(chars);
    const log = grows ? [] : this.progress().log.filter((a) => kept.has(a.char));
    this.setProgress({ active: chars, log });
    this.offerDismissed.set(false);
    this.analytics.track('morse_stage_set', { stage });
  }

  protected resetHistory(): void {
    resetHistory(this.active());
    this.progress.set(loadProgress());
    this.stats.set(loadStats());
    this.confirmingReset.set(false);
  }

  private setProgress(progress: { active: string[]; log: MorseAnswer[] }): void {
    this.progress.set(progress);
    saveProgress(progress);
  }

  // ----- learn and listen loops -----

  protected startLearn(char: string): void {
    this.halt();
    this.audio.unlock();
    this.loopChar.set(char);
    this.loopRevealed.set(true);
    this.viewState.set('learn');
    void this.learnLoop();
  }

  protected startListen(): void {
    this.halt();
    this.audio.unlock();
    this.loopChar.set(null);
    this.viewState.set('listen');
    void this.listenLoop();
  }

  protected toggleLoop(): void {
    if (this.looping()) {
      this.halt();
    } else if (this.viewState() === 'learn') {
      void this.learnLoop();
    } else if (this.viewState() === 'listen') {
      void this.listenLoop();
    }
  }

  private async learnLoop(): Promise<void> {
    const token = ++this.run;
    const char = this.loopChar();
    if (!char) return;
    const { code, spoken } = morseChar(char);
    this.looping.set(true);
    for (let i = 0; i < LEARN_LOOPS; i++) {
      const s = this.settings();
      if (!(await this.audio.play(code, s.wpm, s.toneHz))) break;
      if (!(await this.audio.wait(500))) break;
      if (s.voice && !(await this.audio.speak(spoken))) break;
      if (!(await this.audio.wait(1100))) break;
    }
    if (token === this.run) this.looping.set(false);
  }

  private async listenLoop(): Promise<void> {
    const token = ++this.run;
    this.looping.set(true);
    let last: string | null = null;
    while (token === this.run) {
      const s = this.settings();
      const char = pickNextChar(this.active(), {}, last, null, s.timeLimitMs, Date.now());
      last = char;
      this.loopChar.set(char);
      this.loopRevealed.set(false);
      if (!(await this.audio.play(morseChar(char).code, s.wpm, s.toneHz))) break;
      if (!(await this.audio.wait(s.timeLimitMs))) break;
      this.loopRevealed.set(true);
      if (s.voice && !(await this.audio.speak(morseChar(char).spoken))) break;
      if (!(await this.audio.wait(900))) break;
    }
    if (token === this.run) this.looping.set(false);
  }

  // ----- drill -----

  protected startDrill(): void {
    this.halt();
    this.audio.unlock();
    this.sessionLog.set([]);
    this.offerDismissed.set(false);
    this.current.set(null);
    this.viewState.set('drill');
    this.analytics.track('morse_session_started', {
      chars: this.active().length,
      mode: this.settings().mode,
    });
    void this.nextRound();
  }

  protected endSession(): void {
    this.halt();
    const log = this.sessionLog();
    if (log.length) {
      this.analytics.track('morse_session_completed', {
        answers: log.length,
        goodPct: this.summary().goodPct,
        chars: this.active().length,
      });
    }
    this.viewState.set(log.length ? 'results' : 'setup');
  }

  protected backToSetup(): void {
    this.halt();
    this.viewState.set('setup');
  }

  /** Pauses or resumes the drill. A round cut off mid-way replays its character from the start. */
  protected togglePause(): void {
    if (this.viewState() !== 'drill') return;
    if (!this.paused()) {
      this.halt();
      this.paused.set(true);
      return;
    }
    this.paused.set(false);
    if (this.phase() !== 'revealed') void this.nextRound(true);
    else if (this.result()) void this.nextRound();
    // self mode, revealed but not graded: the grade buttons are waiting
  }

  private async nextRound(repeat = false): Promise<void> {
    const token = ++this.run;
    this.clearLimitTimer();
    const s = this.settings();
    const char =
      repeat && this.current()
        ? this.current()!
        : pickNextChar(
            this.active(),
            this.stats(),
            this.current(),
            this.newestChar(),
            s.timeLimitMs,
            Date.now(),
          );
    this.current.set(char);
    this.result.set(null);
    this.phase.set('playing');
    this.focusTypeBox();
    const finished = await this.audio.play(morseChar(char).code, s.wpm, s.toneHz);
    if (!finished || token !== this.run || this.phase() !== 'playing') return;
    this.phase.set('waiting');
    this.toneEndAt = performance.now();
    this.limitTimer = setTimeout(() => this.timeUp(token), s.timeLimitMs);
  }

  /** Time since the tone ended; 0 if answered while it was still sounding. */
  private elapsed(): number {
    return this.phase() === 'waiting' ? Math.round(performance.now() - this.toneEndAt) : 0;
  }

  protected reveal(): void {
    if (this.paused() || this.phase() === 'revealed' || this.settings().mode !== 'self') return;
    const ms = this.elapsed();
    this.clearLimitTimer();
    this.phase.set('revealed');
    this.pendingMs = ms;
    this.sayCurrent();
  }

  protected async grade(correct: boolean): Promise<void> {
    if (this.paused() || this.phase() !== 'revealed' || this.result()) return;
    this.record(correct, this.pendingMs, false);
    const token = this.run;
    if ((await this.audio.wait(NEXT_DELAY_MS)) && token === this.run) void this.nextRound();
  }

  protected async answer(char: string): Promise<void> {
    if (this.paused() || this.settings().mode !== 'type' || this.phase() === 'revealed') return;
    const current = this.current();
    if (!current) return;
    const ms = this.elapsed();
    this.clearLimitTimer();
    this.phase.set('revealed');
    const correct = char === current;
    this.record(correct, ms, false, char);
    this.sayCurrent();
    const token = this.run;
    const show = correct ? TYPED_RIGHT_SHOW_MS : TYPED_WRONG_SHOW_MS;
    if ((await this.audio.wait(show)) && token === this.run) void this.nextRound();
  }

  private async timeUp(token: number): Promise<void> {
    if (token !== this.run || this.phase() !== 'waiting') return;
    this.phase.set('revealed');
    this.record(false, this.settings().timeLimitMs, true);
    this.sayCurrent();
    if ((await this.audio.wait(TIMEOUT_SHOW_MS)) && token === this.run) void this.nextRound();
  }

  protected replay(): void {
    const char = this.current();
    if (this.paused() || this.phase() !== 'revealed' || !char) return;
    const s = this.settings();
    void this.audio.play(morseChar(char).code, s.wpm, s.toneHz);
  }

  /**
   * Type mode: focus the answer box so keys land there. Only with a mouse/keyboard; on touch
   * screens focusing would pop the on-screen keyboard over the answer buttons.
   */
  private focusTypeBox(): void {
    if (this.settings().mode !== 'type' || !window.matchMedia?.('(pointer: fine)')?.matches) return;
    setTimeout(() => this.typeBox()?.nativeElement.focus());
  }

  /** Type box keys: a character answers, Space pauses, Esc ends. */
  protected onTypeKey(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const upper = event.key.toUpperCase();
    if (event.key === 'Escape') {
      this.endSession();
    } else if (event.key === ' ') {
      event.preventDefault();
      this.togglePause();
    } else if (event.key.length === 1) {
      event.preventDefault();
      if (KOCH_ORDER.includes(upper)) void this.answer(upper);
    }
  }

  /** Type box text from on-screen keyboards, which often send no usable key code. */
  protected onTypeInput(event: Event): void {
    const box = event.target as HTMLInputElement;
    const upper = box.value.slice(-1).toUpperCase();
    box.value = '';
    if (KOCH_ORDER.includes(upper)) void this.answer(upper);
  }

  private sayCurrent(): void {
    const char = this.current();
    if (char && this.settings().voice) void this.audio.speak(morseChar(char).spoken);
  }

  private record(correct: boolean, ms: number, timedOut: boolean, typed?: string): void {
    const char = this.current();
    if (!char) return;
    const good = correct && !timedOut && ms <= this.settings().timeLimitMs;
    const entry: MorseAnswer = { char, correct, good, ms, at: Date.now() };
    this.stats.update((s) => addToStats(s, entry));
    saveStats(this.stats());
    this.setProgress({
      active: this.active(),
      log: [...this.progress().log, entry].slice(-LOG_CAP),
    });
    this.sessionLog.update((log) => [...log, entry]);
    this.result.set({ correct, good, ms, timedOut, typed });
  }

  // ----- plumbing -----

  private isRunning(): boolean {
    return this.viewState() !== 'setup' && this.viewState() !== 'results';
  }

  /** Stops sound and every pending step. */
  private halt(): void {
    this.run++;
    this.clearLimitTimer();
    this.audio.stop();
    this.looping.set(false);
    this.paused.set(false);
  }

  private clearLimitTimer(): void {
    if (this.limitTimer) clearTimeout(this.limitTimer);
    this.limitTimer = null;
  }

  private keepAwake(): void {
    if (this.wakeLock && !this.wakeLock.released) return;
    navigator.wakeLock
      ?.request('screen')
      .then((lock) => {
        if (this.isRunning()) this.wakeLock = lock;
        else lock.release();
      })
      .catch(() => {
        // not allowed or unsupported: the screen follows its normal timeout
      });
  }

  private releaseWake(): void {
    this.wakeLock?.release().catch(() => {});
    this.wakeLock = null;
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const view = this.viewState();
    const key = event.key;

    if (key === 'Escape') {
      if (view === 'drill') this.endSession();
      else if (view === 'learn' || view === 'listen') this.backToSetup();
      return;
    }
    if (view === 'learn' || view === 'listen') {
      if (key === ' ') {
        event.preventDefault();
        this.toggleLoop();
      }
      return;
    }
    if (view !== 'drill') return;

    if (key === ' ') {
      event.preventDefault();
      this.togglePause();
      return;
    }
    if (this.paused()) return;
    if (this.settings().mode === 'type') {
      const upper = key.toUpperCase();
      if (key.length === 1 && KOCH_ORDER.includes(upper)) {
        event.preventDefault();
        void this.answer(upper);
      }
      return;
    }
    if (key === 'Enter') {
      event.preventDefault();
      this.reveal();
    } else if (key === 'j' || key === 'J' || key === 'ArrowRight') {
      void this.grade(true);
    } else if (key === 'f' || key === 'F' || key === 'ArrowLeft') {
      void this.grade(false);
    } else if (key === 'r' || key === 'R') {
      this.replay();
    }
  }
}

export interface SessionSummary {
  answers: number;
  goodPct: number;
  instantPct: number;
  medianMs: number | null;
  /** Characters with misses, most missed first. */
  missed: { char: string; misses: number }[];
}

/** Session results from the answers given this session. */
export function summarise(log: MorseAnswer[]): SessionSummary {
  const good = log.filter((a) => a.good);
  // Median over good answers: a timed-out miss would just report the limit.
  const times = good.map((a) => a.ms).sort((a, b) => a - b);
  const misses = new Map<string, number>();
  for (const a of log) if (!a.good) misses.set(a.char, (misses.get(a.char) ?? 0) + 1);
  const pct = (n: number) => (log.length ? Math.round((n / log.length) * 100) : 0);
  return {
    answers: log.length,
    goodPct: pct(good.length),
    instantPct: pct(good.filter((a) => a.ms < INSTANT_MS).length),
    medianMs: times.length ? times[Math.floor(times.length / 2)] : null,
    missed: [...misses]
      .map(([char, n]) => ({ char, misses: n }))
      .sort((a, b) => b.misses - a.misses),
  };
}
