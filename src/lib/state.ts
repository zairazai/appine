import type { Question } from '../data/types';
import { nextReview, type SrsItem } from './srs';
import { dayKey, daysBetween } from './util';
import type { ThemePref } from './theme';

export interface QStat extends SrsItem {
  seen: number;
  correct: number;
  wrong: number;
  /** Aciertos consecutivos desde el último error. */
  streakOk: number;
  last: boolean;
  ts: number;
  /** Última respuesta incorrecta registrada (texto). */
  lastWrongGiven?: string;
}

export interface AttemptItem {
  qid: string;
  ok: boolean;
  given: string;
}

export interface Attempt {
  id: string;
  kind: 'unit' | 'sim';
  unit?: number;
  level?: 1 | 2 | 3;
  ts: number;
  total: number;
  correct: number;
  durationSec: number;
  items: AttemptItem[];
}

export interface UnitProg {
  intro?: boolean;
  flashcards?: boolean;
  practice?: boolean;
  review?: boolean;
  examBest?: number;
  passed?: boolean;
}

export interface Settings {
  hearts: boolean;
  freeMode: boolean;
  dailyGoal: number;
  examSize: number;
  theme: ThemePref;
}

export interface AppState {
  v: 1;
  xp: number;
  streak: { current: number; best: number; last: string | null };
  daily: Record<string, number>;
  hearts: number;
  heartsTs: number;
  lessons: Record<string, boolean>;
  units: Record<number, UnitProg>;
  q: Record<string, QStat>;
  cards: Record<string, SrsItem>;
  attempts: Attempt[];
  badges: Record<string, number>;
  settings: Settings;
  answered: number;
  correctTotal: number;
  fixedErrors: number;
}

export const MAX_HEARTS = 5;
export const HEART_MS = 30 * 60 * 1000;
export const PASS_SCORE = 7;

export function initialState(): AppState {
  return {
    v: 1,
    xp: 0,
    streak: { current: 0, best: 0, last: null },
    daily: {},
    hearts: MAX_HEARTS,
    heartsTs: Date.now(),
    lessons: {},
    units: {},
    q: {},
    cards: {},
    attempts: [],
    badges: {},
    settings: { hearts: false, freeMode: false, dailyGoal: 50, examSize: 10, theme: 'system' },
    answered: 0,
    correctTotal: 0,
    fixedErrors: 0,
  };
}

/** Completa campos que falten (respaldo importado o versión anterior). */
export function normalizeState(raw: unknown): AppState {
  const base = initialState();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<AppState>;
  return { ...base, ...r, streak: { ...base.streak, ...r.streak }, settings: { ...base.settings, ...r.settings } };
}

export function gainXp(s: AppState, n: number) {
  if (n <= 0) return;
  const today = dayKey();
  s.xp += n;
  s.daily[today] = (s.daily[today] ?? 0) + n;
  touchStreak(s, today);
}

export function touchStreak(s: AppState, today = dayKey()) {
  const last = s.streak.last;
  if (last === today) return;
  s.streak.current = last && daysBetween(last, today) === 1 ? s.streak.current + 1 : 1;
  s.streak.last = today;
  s.streak.best = Math.max(s.streak.best, s.streak.current);
}

/** Racha vigente (si ya pasó más de un día sin estudiar se muestra 0). */
export function currentStreak(s: AppState): number {
  if (!s.streak.last) return 0;
  return daysBetween(s.streak.last, dayKey()) <= 1 ? s.streak.current : 0;
}

export function heartsNow(s: AppState, now = Date.now()): number {
  if (s.hearts >= MAX_HEARTS) return MAX_HEARTS;
  return Math.min(MAX_HEARTS, s.hearts + Math.floor((now - s.heartsTs) / HEART_MS));
}

export function msToNextHeart(s: AppState, now = Date.now()): number {
  if (heartsNow(s, now) >= MAX_HEARTS) return 0;
  return HEART_MS - ((now - s.heartsTs) % HEART_MS);
}

function setHearts(s: AppState, value: number, now = Date.now()) {
  const current = heartsNow(s, now);
  const regenerated = current - s.hearts;
  // Conserva el avance del temporizador de recarga.
  s.heartsTs = current >= MAX_HEARTS ? now : s.heartsTs + regenerated * HEART_MS;
  s.hearts = Math.max(0, Math.min(MAX_HEARTS, value));
  if (s.hearts >= MAX_HEARTS) s.heartsTs = now;
}

export function loseHeart(s: AppState) {
  setHearts(s, heartsNow(s) - 1);
}

export function addHeart(s: AppState) {
  setHearts(s, heartsNow(s) + 1);
}

/** Registra una respuesta: estadísticas, repetición espaciada y errores. */
export function recordAnswer(s: AppState, q: Question, ok: boolean, given: string) {
  const prev = s.q[q.id];
  const wasInErrors = prev ? isInErrors(prev) : false;
  const stat: QStat = prev
    ? { ...prev }
    : { seen: 0, correct: 0, wrong: 0, streakOk: 0, last: false, ts: 0, box: 0, due: dayKey() };
  stat.seen += 1;
  stat.ts = Date.now();
  stat.last = ok;
  if (ok) {
    stat.correct += 1;
    stat.streakOk += 1;
  } else {
    stat.wrong += 1;
    stat.streakOk = 0;
    stat.lastWrongGiven = given;
  }
  Object.assign(stat, nextReview(stat, ok));
  s.q[q.id] = stat;
  s.answered += 1;
  if (ok) s.correctTotal += 1;
  if (wasInErrors && !isInErrors(stat)) s.fixedErrors += 1;
}

/** Una pregunta sale de «Mis errores» tras dos aciertos seguidos. */
export function isInErrors(st: QStat): boolean {
  return st.wrong > 0 && st.streakOk < 2;
}

export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
