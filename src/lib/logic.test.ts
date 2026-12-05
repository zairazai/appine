import { describe, expect, it } from 'vitest';
import { QUESTIONS, UNITS, questionsOfUnit } from '../data';
import { addDays, nextReview } from './srs';
import { addHeart, currentStreak, gainXp, HEART_MS, heartsNow, initialState, isInErrors, loseHeart, recordAnswer, uid } from './state';
import { correctText, errorQuestions, pickSimulator, pickSmartReview, pickUnitExam, poolForLevel, scoreOf } from './quiz';
import { isUnlocked, nextStep, overallPercent } from './progress';
import { awardBadges } from './badges';
import { dayKey } from './util';

describe('repetición espaciada', () => {
  it('sube de caja al acertar y regresa a 0 al fallar', () => {
    const t = '2026-12-05';
    const a = nextReview(undefined, true, t);
    expect(a).toEqual({ box: 1, due: '2026-12-06' });
    const b = nextReview(a, true, t);
    expect(b).toEqual({ box: 2, due: '2026-12-07' });
    expect(nextReview(b, false, t)).toEqual({ box: 0, due: t });
  });
  it('suma días cruzando de mes', () => {
    expect(addDays('2026-12-30', 4)).toBe('2027-01-03');
  });
});

describe('estado', () => {
  it('XP y racha', () => {
    const s = initialState();
    gainXp(s, 10);
    expect(s.xp).toBe(10);
    expect(currentStreak(s)).toBe(1);
    s.streak.last = addDays(dayKey(), -1);
    gainXp(s, 5);
    expect(s.streak.current).toBe(2);
    s.streak.last = addDays(dayKey(), -3);
    expect(currentStreak(s)).toBe(0);
  });

  it('corazones: se pierden, se recargan con el tiempo y no pasan de 5', () => {
    const s = initialState();
    loseHeart(s);
    loseHeart(s);
    expect(heartsNow(s)).toBe(3);
    expect(heartsNow(s, Date.now() + HEART_MS + 10)).toBe(4);
    addHeart(s);
    addHeart(s);
    addHeart(s);
    expect(heartsNow(s)).toBe(5);
  });

  it('mis errores: entra al fallar y sale tras dos aciertos seguidos', () => {
    const s = initialState();
    const q = QUESTIONS[0];
    recordAnswer(s, q, false, 'x');
    expect(isInErrors(s.q[q.id])).toBe(true);
    expect(errorQuestions(s).map((x) => x.id)).toContain(q.id);
    recordAnswer(s, q, true, 'y');
    expect(isInErrors(s.q[q.id])).toBe(true);
    recordAnswer(s, q, true, 'y');
    expect(isInErrors(s.q[q.id])).toBe(false);
    expect(s.fixedErrors).toBe(1);
    expect(s.answered).toBe(3);
  });
});

describe('selección de preguntas', () => {
  it('el reintento del examen de unidad usa preguntas distintas cuando el banco alcanza', () => {
    const s = initialState();
    const first = pickUnitExam(s, 3, 10);
    expect(first).toHaveLength(10);
    expect(first.every((q) => q.unit === 3)).toBe(true);
    s.attempts.push({ id: uid(), kind: 'unit', unit: 3, ts: 1, total: 10, correct: 5, durationSec: 1, items: first.map((q) => ({ qid: q.id, ok: true, given: '' })) });
    const second = pickUnitExam(s, 3, 10);
    const overlap = second.filter((q) => first.some((f) => f.id === q.id)).length;
    expect(overlap).toBe(Math.max(0, 20 - questionsOfUnit(3).length));
  });

  it('simulador respeta nivel, unidades y cantidad', () => {
    const s = initialState();
    const units = UNITS.map((u) => u.id);
    const basic = pickSimulator(s, 1, 30, units);
    expect(basic).toHaveLength(30);
    expect(basic.every((q) => q.level === 1)).toBe(true);
    expect(new Set(basic.map((q) => q.id)).size).toBe(30);
    expect(new Set(basic.map((q) => q.unit)).size).toBeGreaterThan(8);
    const adv = pickSimulator(s, 3, 60, units);
    expect(adv.every((q) => q.level >= 2)).toBe(true);
    expect(adv.filter((q) => q.level === 3).length).toBe(QUESTIONS.filter((q) => q.level === 3).length);
    const few = pickSimulator(s, 2, 500, [12]);
    expect(few).toHaveLength(poolForLevel(2, [12]).length);
  });

  it('repaso inteligente prioriza errores y vencidas', () => {
    const s = initialState();
    const q = questionsOfUnit(1)[0];
    recordAnswer(s, q, false, 'x');
    const { list, due } = pickSmartReview(s, [1]);
    expect(list[0].id).toBe(q.id);
    expect(due).toBe(1);
  });

  it('texto de respuesta correcta para todos los tipos', () => {
    for (const q of QUESTIONS) expect(correctText(q).length, q.id).toBeGreaterThan(0);
    expect(scoreOf(6, 10)).toBe(6);
    expect(scoreOf(2, 3)).toBe(6.7);
  });
});

describe('progreso y desbloqueo', () => {
  it('sólo la unidad 1 abre al inicio; aprobar abre la siguiente; modo libre abre todo', () => {
    const s = initialState();
    expect(isUnlocked(s, 1)).toBe(true);
    expect(isUnlocked(s, 2)).toBe(false);
    s.units[1] = { passed: true };
    expect(isUnlocked(s, 2)).toBe(true);
    s.settings.freeMode = true;
    expect(isUnlocked(s, 13)).toBe(true);
  });
  it('siguiente paso y avance', () => {
    const s = initialState();
    expect(nextStep(s)?.step.kind).toBe('intro');
    expect(overallPercent(s)).toBe(0);
    s.units[1] = { intro: true };
    expect(nextStep(s)?.step.kind).toBe('lesson');
  });
  it('insignias', () => {
    const s = initialState();
    s.lessons['1-1'] = true;
    expect(awardBadges(s).map((b) => b.id)).toContain('first-lesson');
    expect(awardBadges(s)).toHaveLength(0);
  });
});
