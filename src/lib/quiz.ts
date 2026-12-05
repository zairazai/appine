import { QUESTIONS, questionsOfUnit } from '../data';
import type { Question } from '../data/types';
import type { AppState, Attempt } from './state';
import { isInErrors } from './state';
import { isDue } from './srs';
import { dayKey, shuffle } from './util';

export const TYPE_LABEL: Record<Question['type'], string> = {
  mc: 'Opción múltiple',
  case: 'Caso práctico',
  tf: 'Verdadero o falso',
  multi: 'Selección múltiple',
  fill: 'Completa el enunciado',
  match: 'Relaciona columnas',
  order: 'Ordena los pasos',
};

export const LEVEL_LABEL = { 1: 'Básico', 2: 'Intermedio', 3: 'Avanzado' } as const;

/** Texto de la respuesta correcta, para retroalimentación y resultados. */
export function correctText(q: Question): string {
  switch (q.type) {
    case 'mc':
    case 'case':
    case 'fill':
      return q.options[q.answer];
    case 'tf':
      return q.answer ? 'Verdadero' : 'Falso';
    case 'multi':
      return q.answers.map((i) => q.options[i]).join(' · ');
    case 'match':
      return q.pairs.map(([a, b]) => `${a} → ${b}`).join(' | ');
    case 'order':
      return q.items.map((t, i) => `${i + 1}. ${t}`).join('  ');
  }
}

export function promptOf(q: Question): string {
  return q.type === 'case' ? `${q.scenario} ${q.prompt}` : q.prompt;
}

/** Orden por menor exposición: primero las no vistas, luego las menos usadas; desempate aleatorio. */
function byFreshness(pool: Question[], counts: Map<string, number>, s?: AppState): Question[] {
  return shuffle(pool).sort((a, b) => {
    const ca = counts.get(a.id) ?? 0;
    const cb = counts.get(b.id) ?? 0;
    if (ca !== cb) return ca - cb;
    return (s?.q[a.id]?.seen ?? 0) - (s?.q[b.id]?.seen ?? 0);
  });
}

function usageCounts(attempts: Attempt[], filter: (a: Attempt) => boolean): Map<string, number> {
  const m = new Map<string, number>();
  attempts.filter(filter).forEach((a, idx, arr) => {
    // El intento más reciente pesa más para garantizar preguntas distintas al reintentar.
    const weight = idx === arr.length - 1 ? 100 : 1;
    for (const it of a.items) m.set(it.qid, (m.get(it.qid) ?? 0) + weight);
  });
  return m;
}

/** Examen de unidad: evita repetir las preguntas del intento anterior y equilibra niveles. */
export function pickUnitExam(s: AppState, unit: number, n: number): Question[] {
  const pool = questionsOfUnit(unit);
  const counts = usageCounts(s.attempts, (a) => a.kind === 'unit' && a.unit === unit);
  return shuffle(byFreshness(pool, counts, s).slice(0, Math.min(n, pool.length)));
}

/** Ejercicios de unidad: prioriza preguntas no vistas y las falladas. */
export function pickPractice(s: AppState, unit: number, n = 10): Question[] {
  const pool = questionsOfUnit(unit);
  const scored = shuffle(pool).map((q) => {
    const st = s.q[q.id];
    const score = !st ? 3 : isInErrors(st) ? 2 : st.box <= 1 ? 1 : 0;
    return { q, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return shuffle(scored.slice(0, Math.min(n, pool.length)).map((x) => x.q));
}

export function poolForLevel(level: 1 | 2 | 3, units: number[]): Question[] {
  const inUnits = QUESTIONS.filter((q) => units.includes(q.unit));
  if (level === 1) return inUnits.filter((q) => q.level === 1);
  if (level === 2) return inUnits.filter((q) => q.level <= 2);
  return inUnits.filter((q) => q.level >= 2);
}

/**
 * Simulador: reparte las preguntas entre las unidades elegidas (en turnos) y
 * prefiere las que no salieron en simulacros anteriores.
 * Avanzado incluye todas las de nivel 3 posibles.
 */
export function pickSimulator(s: AppState, level: 1 | 2 | 3, n: number, units: number[]): Question[] {
  const pool = poolForLevel(level, units);
  const counts = usageCounts(s.attempts, (a) => a.kind === 'sim');
  const ordered = byFreshness(pool, counts, s);
  // En avanzado, primero entran las de nivel 3 y luego se completa con las intermedias.
  const tiers = level === 3 ? [ordered.filter((q) => q.level === 3), ordered.filter((q) => q.level !== 3)] : [ordered];
  const out: Question[] = [];
  const target = Math.min(n, pool.length);
  for (const tier of tiers) {
    const byUnit = new Map<number, Question[]>();
    for (const q of tier) {
      if (!byUnit.has(q.unit)) byUnit.set(q.unit, []);
      byUnit.get(q.unit)!.push(q);
    }
    const queues = shuffle([...byUnit.values()]);
    while (out.length < target && queues.some((qu) => qu.length > 0)) {
      for (const qu of queues) {
        const q = qu.shift();
        if (q) out.push(q);
        if (out.length >= target) break;
      }
    }
  }
  return shuffle(out);
}

export interface TopicStat {
  unit: number;
  topic: string;
  seen: number;
  correct: number;
  acc: number;
}

/** Desempeño por tema (lección), a partir de todas las respuestas registradas. */
export function topicStats(s: AppState): TopicStat[] {
  const m = new Map<string, TopicStat>();
  for (const q of QUESTIONS) {
    const st = s.q[q.id];
    if (!st) continue;
    const key = `${q.unit}|${q.topic}`;
    const t = m.get(key) ?? { unit: q.unit, topic: q.topic, seen: 0, correct: 0, acc: 0 };
    t.seen += st.seen;
    t.correct += st.correct;
    m.set(key, t);
  }
  return [...m.values()].map((t) => ({ ...t, acc: t.seen ? t.correct / t.seen : 0 }));
}

export const isMastered = (t: TopicStat) => t.seen >= 3 && t.acc >= 0.8;
export const isWeak = (t: TopicStat) => t.seen >= 2 && t.acc < 0.6;

/**
 * Repaso inteligente: mezcla preguntas vencidas (repetición espaciada),
 * de temas débiles, errores pendientes y algunas nuevas de unidades disponibles.
 */
export function pickSmartReview(s: AppState, unlocked: number[], n = 15): { list: Question[]; due: number } {
  const today = dayKey();
  const weak = new Set(topicStats(s).filter(isWeak).map((t) => `${t.unit}|${t.topic}`));
  const pool = QUESTIONS.filter((q) => unlocked.includes(q.unit));
  let due = 0;
  const scored = shuffle(pool).map((q) => {
    const st = s.q[q.id];
    let score = 0;
    if (st && isDue(st, today)) {
      score += 5 - Math.min(st.box, 4);
      due++;
    }
    if (st && isInErrors(st)) score += 3;
    if (weak.has(`${q.unit}|${q.topic}`)) score += 2;
    if (!st) score += 1;
    return { q, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return { list: scored.filter((x) => x.score > 0).slice(0, n).map((x) => x.q), due };
}

export function errorQuestions(s: AppState): Question[] {
  return QUESTIONS.filter((q) => {
    const st = s.q[q.id];
    return st && isInErrors(st);
  });
}

export function scoreOf(correct: number, total: number): number {
  return total === 0 ? 0 : Math.round((correct / total) * 100) / 10;
}
