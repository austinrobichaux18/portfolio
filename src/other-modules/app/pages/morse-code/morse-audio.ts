/**
 * Morse trainer sound: plays a character as a sine tone through Web Audio, says it with the
 * browser's speech voice, and waits. Every call returns false if `stop()` cut it short.
 * Thin wrapper (no logic worth unit-testing); the component spec replaces it with a fake.
 */
import { Injectable, OnDestroy } from '@angular/core';
import { toneSegments } from './morse-timing';

/** Raised-cosine-ish edge so the tone doesn't click. */
const RAMP_S = 0.005;

@Injectable()
export class MorseAudio implements OnDestroy {
  private ctx: AudioContext | null = null;
  private oscillators: OscillatorNode[] = [];
  private timers = new Set<ReturnType<typeof setTimeout>>();
  private waiters = new Set<(finished: boolean) => void>();

  /** Call from a user gesture: browsers only allow audio to start after one. */
  unlock(): void {
    const Ctor =
      window.AudioContext ??
      (window as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx && Ctor) this.ctx = new Ctor();
    void this.ctx?.resume();
  }

  /** Plays one character's code; resolves true when the tone has finished. */
  play(code: string, wpm: number, hz: number): Promise<boolean> {
    this.unlock();
    const ctx = this.ctx;
    const segments = toneSegments(code, wpm);
    const totalMs = segments.reduce((sum, s) => sum + s.ms, 0);
    if (ctx) {
      const gain = ctx.createGain();
      gain.connect(ctx.destination);
      gain.gain.value = 0;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = hz;
      osc.connect(gain);
      let t = ctx.currentTime + 0.03;
      const start = t;
      for (const s of segments) {
        const end = t + s.ms / 1000;
        if (s.on) {
          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.5, t + RAMP_S);
          gain.gain.setValueAtTime(0.5, end - RAMP_S);
          gain.gain.linearRampToValueAtTime(0, end);
        }
        t = end;
      }
      osc.start(start);
      osc.stop(t + 0.05);
      this.oscillators.push(osc);
      osc.onended = () => {
        this.oscillators = this.oscillators.filter((o) => o !== osc);
        gain.disconnect();
      };
    }
    return this.wait(totalMs + 30);
  }

  /** Says text with the device voice; resolves true when done (or at once if no voice). */
  speak(text: string): Promise<boolean> {
    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === 'undefined') return Promise.resolve(true);
    return new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.1;
      const done = (finished: boolean) => {
        this.waiters.delete(done);
        clearTimeout(fallback);
        this.timers.delete(fallback);
        resolve(finished);
      };
      // Some browsers never fire `end` (no voice installed): don't hang the loop.
      const fallback = setTimeout(() => done(true), 2500);
      this.timers.add(fallback);
      this.waiters.add(done);
      utterance.onend = () => done(true);
      utterance.onerror = () => done(true);
      synth.cancel();
      synth.speak(utterance);
    });
  }

  /** Resolves true after `ms`, or false if `stop()` is called first. */
  wait(ms: number): Promise<boolean> {
    return new Promise((resolve) => {
      const done = (finished: boolean) => {
        this.waiters.delete(done);
        clearTimeout(timer);
        this.timers.delete(timer);
        resolve(finished);
      };
      const timer = setTimeout(() => done(true), ms);
      this.timers.add(timer);
      this.waiters.add(done);
    });
  }

  /** Silences everything and resolves every pending play/speak/wait with false. */
  stop(): void {
    for (const osc of this.oscillators) {
      try {
        osc.stop();
      } catch {
        // already stopped
      }
    }
    this.oscillators = [];
    window.speechSynthesis?.cancel();
    for (const done of [...this.waiters]) done(false);
  }

  ngOnDestroy(): void {
    this.stop();
    void this.ctx?.close();
    this.ctx = null;
  }
}
