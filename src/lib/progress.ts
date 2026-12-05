import { UNITS } from '../data';
import type { Unit } from '../data/types';
import type { AppState } from './state';

export type StepKind = 'intro' | 'lesson' | 'flashcards' | 'practice' | 'review' | 'exam';

export interface Step {
  kind: StepKind;
  label: string;
  route: string;
  lessonId?: string;
}

export function unitSteps(u: Unit): Step[] {
  const base = `/unidad/${u.id}`;
  return [
    { kind: 'intro', label: 'Introducción', route: `${base}/intro` },
    ...u.lessons.map((l, i) => ({
      kind: 'lesson' as const,
      label: `Lección ${i + 1}: ${l.title}`,
      route: `${base}/leccion/${l.id}`,
      lessonId: l.id,
    })),
    { kind: 'flashcards', label: 'Tarjetas de memoria', route: `${base}/tarjetas` },
    { kind: 'practice', label: 'Ejercicios interactivos', route: `${base}/ejercicios` },
    { kind: 'review', label: 'Repaso y errores comunes', route: `${base}/repaso` },
    { kind: 'exam', label: 'Examen de la unidad', route: `${base}/examen` },
  ];
}

export function stepDone(s: AppState, u: Unit, st: Step): boolean {
  const p = s.units[u.id] ?? {};
  switch (st.kind) {
    case 'intro':
      return !!p.intro;
    case 'lesson':
      return !!s.lessons[st.lessonId!];
    case 'flashcards':
      return !!p.flashcards;
    case 'practice':
      return !!p.practice;
    case 'review':
      return !!p.review;
    case 'exam':
      return !!p.passed;
  }
}

export function unitPercent(s: AppState, u: Unit): number {
  const steps = unitSteps(u);
  return Math.round((steps.filter((x) => stepDone(s, u, x)).length / steps.length) * 100);
}

export function isUnlocked(s: AppState, id: number): boolean {
  return s.settings.freeMode || id === 1 || !!s.units[id - 1]?.passed;
}

export const isUnitComplete = (s: AppState, u: Unit) => unitSteps(u).every((x) => stepDone(s, u, x));

export function overallPercent(s: AppState): number {
  let done = 0;
  let total = 0;
  for (const u of UNITS) {
    const steps = unitSteps(u);
    total += steps.length;
    done += steps.filter((x) => stepDone(s, u, x)).length;
  }
  return total ? Math.round((done / total) * 100) : 0;
}

export function pendingLessons(s: AppState): number {
  return UNITS.reduce((n, u) => n + u.lessons.filter((l) => !s.lessons[l.id]).length, 0);
}

export function unlockedUnits(s: AppState): number[] {
  return UNITS.filter((u) => isUnlocked(s, u.id)).map((u) => u.id);
}

/** Siguiente paso recomendado: el primer paso pendiente de la primera unidad desbloqueada sin terminar. */
export function nextStep(s: AppState): { unit: Unit; step: Step } | null {
  for (const u of UNITS) {
    if (!isUnlocked(s, u.id)) continue;
    const st = unitSteps(u).find((x) => !stepDone(s, u, x));
    if (st) return { unit: u, step: st };
  }
  return null;
}
