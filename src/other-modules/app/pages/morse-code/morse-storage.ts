/**
 * Morse trainer persistence: settings, Koch progress and per-character stats in localStorage
 * under `other-modules-morse:*`. Every read validates and falls back to defaults.
 */
import {
  MorseAnswer,
  MorseProgress,
  MorseSettings,
  MorseStatsMap,
} from '../../core/models/MorseStats';
import { KOCH_ORDER, START_COUNT } from '../../core/data/morse-chars';

const SETTINGS_KEY = 'other-modules-morse:settings';
const PROGRESS_KEY = 'other-modules-morse:progress';
const STATS_KEY = 'other-modules-morse:stats';

export const DEFAULT_SETTINGS: MorseSettings = {
  wpm: 20,
  toneHz: 600,
  timeLimitMs: 2000,
  voice: true,
  mode: 'self',
};

export const SETTING_LIMITS = {
  wpm: { min: 15, max: 30 },
  toneHz: { min: 450, max: 800 },
  timeLimitMs: { min: 800, max: 3000 },
} as const;

function clamp(value: unknown, min: number, max: number, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(max, Math.max(min, value))
    : fallback;
}

function read(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Best-effort: progress just won't survive a reload.
  }
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function isAnswer(v: unknown): v is MorseAnswer {
  return (
    isRecord(v) &&
    typeof v['char'] === 'string' &&
    KOCH_ORDER.includes(v['char']) &&
    typeof v['correct'] === 'boolean' &&
    typeof v['good'] === 'boolean' &&
    typeof v['ms'] === 'number' &&
    typeof v['at'] === 'number'
  );
}

function isRecent(v: unknown): boolean {
  return (
    isRecord(v) &&
    typeof v['good'] === 'boolean' &&
    typeof v['ms'] === 'number' &&
    typeof v['at'] === 'number'
  );
}

export function loadSettings(): MorseSettings {
  const s = read(SETTINGS_KEY);
  if (!isRecord(s)) return { ...DEFAULT_SETTINGS };
  const d = DEFAULT_SETTINGS;
  const l = SETTING_LIMITS;
  return {
    wpm: clamp(s['wpm'], l.wpm.min, l.wpm.max, d.wpm),
    toneHz: clamp(s['toneHz'], l.toneHz.min, l.toneHz.max, d.toneHz),
    timeLimitMs: clamp(s['timeLimitMs'], l.timeLimitMs.min, l.timeLimitMs.max, d.timeLimitMs),
    voice: typeof s['voice'] === 'boolean' ? s['voice'] : d.voice,
    mode: s['mode'] === 'type' || s['mode'] === 'self' ? s['mode'] : d.mode,
  };
}

export function saveSettings(settings: MorseSettings): void {
  write(SETTINGS_KEY, settings);
}

export function loadProgress(): MorseProgress {
  const p = read(PROGRESS_KEY);
  if (!isRecord(p)) return { activeCount: START_COUNT, log: [] };
  const activeCount = Math.round(clamp(p['activeCount'], 1, KOCH_ORDER.length, START_COUNT));
  const log = Array.isArray(p['log']) ? p['log'].filter(isAnswer) : [];
  return { activeCount, log };
}

export function saveProgress(progress: MorseProgress): void {
  write(PROGRESS_KEY, progress);
}

export function loadStats(): MorseStatsMap {
  const s = read(STATS_KEY);
  if (!isRecord(s)) return {};
  const out: MorseStatsMap = {};
  for (const [char, stat] of Object.entries(s)) {
    if (
      KOCH_ORDER.includes(char) &&
      isRecord(stat) &&
      typeof stat['attempts'] === 'number' &&
      typeof stat['good'] === 'number' &&
      Array.isArray(stat['recent']) &&
      stat['recent'].every(isRecent)
    ) {
      out[char] = stat as unknown as MorseStatsMap[string];
    }
  }
  return out;
}

export function saveStats(stats: MorseStatsMap): void {
  write(STATS_KEY, stats);
}

/** Wipes all Morse trainer data except settings. */
export function resetProgress(): void {
  try {
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.removeItem(STATS_KEY);
  } catch {
    // Nothing stored to clear.
  }
}
