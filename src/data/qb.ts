import type { Origin, Question } from './types';

type L = 1 | 2 | 3;

/**
 * Constructor del banco de preguntas de una unidad.
 * Convención: en mc/case/fill la PRIMERA opción es la correcta; la app baraja al mostrar.
 * Los ids son estables (u{unidad}-{n}) siempre que sólo se agreguen preguntas al final.
 */
export function qb(unit: number) {
  const list: Question[] = [];
  let n = 0;
  let topic = '';
  let origin: Origin = 'pdf';
  const base = (level: L, explain: string) => ({
    id: `u${unit}-${String(++n).padStart(2, '0')}`,
    unit,
    topic,
    level,
    origin,
    explain,
  });
  const api = {
    list,
    topic(t: string, o: Origin = 'pdf') {
      topic = t;
      origin = o;
      return api;
    },
    mc(level: L, prompt: string, options: string[], explain: string) {
      list.push({ ...base(level, explain), type: 'mc', prompt, options, answer: 0 });
      return api;
    },
    case(level: L, scenario: string, prompt: string, options: string[], explain: string) {
      list.push({ ...base(level, explain), type: 'case', scenario, prompt, options, answer: 0 });
      return api;
    },
    tf(level: L, prompt: string, answer: boolean, explain: string) {
      list.push({ ...base(level, explain), type: 'tf', prompt, answer });
      return api;
    },
    multi(level: L, prompt: string, correct: string[], wrong: string[], explain: string) {
      const options = [...correct, ...wrong];
      list.push({ ...base(level, explain), type: 'multi', prompt, options, answers: correct.map((_, i) => i) });
      return api;
    },
    fill(level: L, prompt: string, options: string[], explain: string) {
      list.push({ ...base(level, explain), type: 'fill', prompt, options, answer: 0 });
      return api;
    },
    match(level: L, prompt: string, pairs: [string, string][], explain: string) {
      list.push({ ...base(level, explain), type: 'match', prompt, pairs });
      return api;
    },
    order(level: L, prompt: string, items: string[], explain: string) {
      list.push({ ...base(level, explain), type: 'order', prompt, items });
      return api;
    },
  };
  return api;
}
