import { UNITS } from '../data';
import type { AppState } from './state';
import { scoreOf } from './quiz';

export interface Badge {
  id: string;
  icon: string;
  name: string;
  desc: string;
  test: (s: AppState) => boolean;
}

const sims = (s: AppState) => s.attempts.filter((a) => a.kind === 'sim');
const passedUnits = (s: AppState) => UNITS.filter((u) => s.units[u.id]?.passed).length;

export const BADGES: Badge[] = [
  { id: 'first-lesson', icon: '📖', name: 'Primer paso', desc: 'Completa tu primera lección.', test: (s) => Object.keys(s.lessons).length >= 1 },
  { id: 'lessons-20', icon: '📚', name: 'Lectora/lector constante', desc: 'Completa 20 lecciones.', test: (s) => Object.keys(s.lessons).length >= 20 },
  { id: 'all-lessons', icon: '🎓', name: 'Temario completo', desc: 'Completa todas las lecciones del curso.', test: (s) => UNITS.every((u) => u.lessons.every((l) => s.lessons[l.id])) },
  { id: 'unit-1', icon: '🏅', name: 'Primera unidad', desc: 'Aprueba el examen de una unidad.', test: (s) => passedUnits(s) >= 1 },
  { id: 'unit-7', icon: '🥈', name: 'Media ruta', desc: 'Aprueba 7 exámenes de unidad.', test: (s) => passedUnits(s) >= 7 },
  { id: 'unit-all', icon: '🏆', name: 'Ruta completa', desc: 'Aprueba los 13 exámenes de unidad.', test: (s) => passedUnits(s) === UNITS.length },
  { id: 'perfect', icon: '💯', name: 'Examen perfecto', desc: 'Obtén 10 en un examen de unidad.', test: (s) => s.attempts.some((a) => a.kind === 'unit' && a.correct === a.total && a.total > 0) },
  { id: 'sim-pass', icon: '🗳️', name: 'Simulacro aprobado', desc: 'Obtén 6.0 o más en el simulador.', test: (s) => sims(s).some((a) => scoreOf(a.correct, a.total) >= 6) },
  { id: 'sim-60', icon: '⏱️', name: 'Prueba real', desc: 'Termina un simulador de 60 preguntas.', test: (s) => sims(s).some((a) => a.total >= 60) },
  { id: 'sim-adv', icon: '🧠', name: 'Nivel avanzado', desc: 'Obtén 8.0 o más en el simulador avanzado.', test: (s) => sims(s).some((a) => a.level === 3 && scoreOf(a.correct, a.total) >= 8) },
  { id: 'streak-3', icon: '🔥', name: 'Racha de 3 días', desc: 'Estudia 3 días seguidos.', test: (s) => s.streak.best >= 3 },
  { id: 'streak-7', icon: '🌟', name: 'Racha de 7 días', desc: 'Estudia 7 días seguidos.', test: (s) => s.streak.best >= 7 },
  { id: 'q-100', icon: '✍️', name: '100 respuestas', desc: 'Responde 100 preguntas.', test: (s) => s.answered >= 100 },
  { id: 'q-500', icon: '🚀', name: '500 respuestas', desc: 'Responde 500 preguntas.', test: (s) => s.answered >= 500 },
  { id: 'fix-10', icon: '🔧', name: 'Aprender del error', desc: 'Corrige 10 preguntas de «Mis errores».', test: (s) => s.fixedErrors >= 10 },
  { id: 'xp-1000', icon: '⚡', name: '1 000 XP', desc: 'Acumula 1 000 puntos de experiencia.', test: (s) => s.xp >= 1000 },
];

/** Otorga las insignias recién obtenidas y las devuelve. */
export function awardBadges(s: AppState): Badge[] {
  const out: Badge[] = [];
  for (const b of BADGES) {
    if (!s.badges[b.id] && b.test(s)) {
      s.badges[b.id] = Date.now();
      out.push(b);
    }
  }
  return out;
}
