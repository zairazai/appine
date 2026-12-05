import { UNITS, QUESTIONS } from '../data';
import { useStore } from '../lib/store';
import { currentStreak } from '../lib/state';
import { nextStep, overallPercent, pendingLessons, isUnlocked } from '../lib/progress';
import { errorQuestions, pickSmartReview } from '../lib/quiz';
import { dayKey, daysBetween } from '../lib/util';
import { go } from '../lib/router';
import { DISCLAIMER, Logo, ProgressBar } from '../components/Shell';

// Fecha del examen de conocimientos publicada en la convocatoria 2026-2027 (ver Fuentes).
const EXAM_DAY = '2026-12-12';

export function Home() {
  const { state } = useStore();
  const overall = overallPercent(state);
  const streak = currentStreak(state);
  const passed = UNITS.filter((u) => state.units[u.id]?.passed).length;
  const pending = pendingLessons(state);
  const next = nextStep(state);
  const today = dayKey();
  const todayXp = state.daily[today] ?? 0;
  const goal = state.settings.dailyGoal;
  const errors = errorQuestions(state).length;
  const unlocked = UNITS.filter((u) => isUnlocked(state, u.id)).map((u) => u.id);
  const due = pickSmartReview(state, unlocked).due;
  const daysLeft = daysBetween(today, EXAM_DAY);
  const accuracy = state.answered ? Math.round((state.correctTotal / state.answered) * 100) : 0;

  return (
    <div className="home">
      <section className="hero">
        <Logo size={56} />
        <div>
          <h1>INE Academy</h1>
          <p>Preparación para el examen de Supervisor/a Electoral (SE) y Capacitador/a-Asistente Electoral (CAE) · Proceso Electoral 2026-2027</p>
        </div>
      </section>

      {daysLeft >= -1 && daysLeft <= 60 && (
        <div className="countdown">
          📅{' '}
          {daysLeft <= 0
            ? 'El examen se aplica el 12 y 13 de diciembre de 2026. ¡Mucho éxito!'
            : `Faltan ${daysLeft} ${daysLeft === 1 ? 'día' : 'días'} para el examen (12 y 13 de diciembre de 2026, según la convocatoria).`}
        </div>
      )}

      <section className="card progress-card">
        <div className="row-between">
          <h2>Tu avance total</h2>
          <b className="big-pct">{overall}%</b>
        </div>
        <ProgressBar value={overall} />
        <div className="stat-grid">
          <div className="stat">
            <span className="stat-ic">🔥</span>
            <b>{streak}</b>
            <span>días de racha</span>
          </div>
          <div className="stat">
            <span className="stat-ic">⚡</span>
            <b>{state.xp}</b>
            <span>XP</span>
          </div>
          <div className="stat">
            <span className="stat-ic">🏅</span>
            <b>
              {passed}/{UNITS.length}
            </b>
            <span>unidades completadas</span>
          </div>
          <div className="stat">
            <span className="stat-ic">📖</span>
            <b>{pending}</b>
            <span>lecciones pendientes</span>
          </div>
        </div>
        <div className="daily">
          <span>
            Meta diaria: {Math.min(todayXp, goal)}/{goal} XP {todayXp >= goal ? '✅' : ''}
          </span>
          <ProgressBar value={Math.min(100, (todayXp / goal) * 100)} color="#f2b632" />
        </div>
      </section>

      {next ? (
        <button className="continue" style={{ ['--u' as string]: next.unit.color }} onClick={() => go(next.step.route)}>
          <span className="cont-ic">{next.unit.icon}</span>
          <span className="cont-txt">
            <b>Continuar estudiando</b>
            <span>
              Unidad {next.unit.id} · {next.step.label}
            </span>
          </span>
          <span className="cont-go">▶</span>
        </button>
      ) : (
        <button className="continue" onClick={() => go('/simulador')}>
          <span className="cont-ic">🏆</span>
          <span className="cont-txt">
            <b>¡Completaste la ruta disponible!</b>
            <span>Ponte a prueba en el simulador de examen</span>
          </span>
          <span className="cont-go">▶</span>
        </button>
      )}

      <div className="quick-grid">
        <button className="quick" onClick={() => go('/simulador')}>
          <span>📝</span>
          <b>Simulador de examen</b>
          <small>3 niveles · hasta 60 preguntas</small>
        </button>
        <button className="quick" onClick={() => go('/repaso')}>
          <span>🧠</span>
          <b>Repaso inteligente</b>
          <small>{due > 0 ? `${due} preguntas para hoy` : 'Prioriza tus temas débiles'}</small>
        </button>
        <button className="quick" onClick={() => go('/errores')}>
          <span>❌</span>
          <b>Mis errores</b>
          <small>{errors} por corregir</small>
        </button>
        <button className="quick" onClick={() => go('/estadisticas')}>
          <span>📊</span>
          <b>Estadísticas</b>
          <small>
            {state.answered} respuestas · {accuracy}% aciertos
          </small>
        </button>
        <button className="quick" onClick={() => go('/ruta')}>
          <span>🗺️</span>
          <b>Ruta de aprendizaje</b>
          <small>{UNITS.length} unidades</small>
        </button>
        <button className="quick" onClick={() => go('/fuentes')}>
          <span>📚</span>
          <b>Fuentes y pendientes</b>
          <small>Origen de cada dato</small>
        </button>
      </div>

      <p className="disclaimer">
        {DISCLAIMER} Banco actual: {QUESTIONS.length} preguntas de práctica.
      </p>
    </div>
  );
}
