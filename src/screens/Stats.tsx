import { QUESTIONS, UNITS, unitById } from '../data';
import { useStore } from '../lib/store';
import { currentStreak } from '../lib/state';
import { overallPercent, unitPercent } from '../lib/progress';
import { isMastered, isWeak, LEVEL_LABEL, scoreOf, topicStats } from '../lib/quiz';
import { BADGES } from '../lib/badges';
import { addDays } from '../lib/srs';
import { dayKey, formatDate, pct } from '../lib/util';
import { go } from '../lib/router';
import { PageHead, ProgressBar } from '../components/Shell';

export function Stats() {
  const { state } = useStore();
  const topics = topicStats(state);
  const mastered = topics.filter(isMastered);
  const weak = topics.filter(isWeak).sort((a, b) => a.acc - b.acc);
  const exams = state.attempts;
  const scores = exams.map((a) => scoreOf(a.correct, a.total));
  const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
  const best = scores.length ? Math.max(...scores) : null;
  const seenQ = QUESTIONS.filter((q) => state.q[q.id]).length;
  const today = dayKey();
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const maxXp = Math.max(1, ...week.map((d) => state.daily[d] ?? 0));

  const lessonOf = (unit: number, topic: string) => unitById(unit)?.lessons.find((l) => l.title === topic);

  return (
    <div>
      <PageHead title="📊 Estadísticas" sub="Tu avance guardado en este dispositivo." />
      <div className="stat-grid wide">
        <div className="stat">
          <b>{overallPercent(state)}%</b>
          <span>avance general</span>
        </div>
        <div className="stat">
          <b>{avg === null ? '—' : avg.toFixed(1)}</b>
          <span>promedio de exámenes</span>
        </div>
        <div className="stat">
          <b>{best === null ? '—' : best.toFixed(1)}</b>
          <span>mejor resultado</span>
        </div>
        <div className="stat">
          <b>{state.answered}</b>
          <span>preguntas respondidas</span>
        </div>
        <div className="stat">
          <b>{pct(state.correctTotal, state.answered)}%</b>
          <span>respuestas correctas</span>
        </div>
        <div className="stat">
          <b>
            {seenQ}/{QUESTIONS.length}
          </b>
          <span>preguntas distintas vistas</span>
        </div>
        <div className="stat">
          <b>🔥 {currentStreak(state)}</b>
          <span>racha actual (mejor: {state.streak.best})</span>
        </div>
        <div className="stat">
          <b>⚡ {state.xp}</b>
          <span>XP totales</span>
        </div>
      </div>

      <section className="card">
        <h3>XP de los últimos 7 días</h3>
        <div className="mini-chart">
          {week.map((d) => {
            const v = state.daily[d] ?? 0;
            return (
              <div key={d} className="mc-col" title={`${d}: ${v} XP`}>
                <div className={`mc-bar ${d === today ? 'now' : ''}`} style={{ height: `${Math.max(3, (v / maxXp) * 100)}%` }} />
                <span>{v}</span>
                <small>{new Date(d + 'T12:00').toLocaleDateString('es-MX', { weekday: 'short' })}</small>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card">
        <h3>Progreso por unidad</h3>
        <ul className="unit-progress">
          {UNITS.map((u) => {
            const t = topics.filter((x) => x.unit === u.id);
            const seen = t.reduce((s, x) => s + x.seen, 0);
            const ok = t.reduce((s, x) => s + x.correct, 0);
            const p = unitPercent(state, u);
            return (
              <li key={u.id}>
                <button className="link" onClick={() => go(`/unidad/${u.id}`)}>
                  {u.icon} U{u.id} · {u.short}
                </button>
                <ProgressBar value={p} color={u.color} />
                <small>
                  {p}% de la ruta · {seen ? `${pct(ok, seen)}% de aciertos (${seen} respuestas)` : 'sin respuestas aún'}
                  {state.units[u.id]?.examBest !== undefined && ` · examen ${state.units[u.id]!.examBest!.toFixed(1)}`}
                  {state.units[u.id]?.passed && ' ✔'}
                </small>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="two-col">
        <section className="card">
          <h3>✅ Temas dominados ({mastered.length})</h3>
          <p className="muted small">80% o más de aciertos con al menos 3 respuestas.</p>
          {mastered.length === 0 ? (
            <p>Aún ninguno. ¡Sigue practicando!</p>
          ) : (
            <ul className="topic-list">
              {mastered.map((t) => (
                <li key={`${t.unit}|${t.topic}`}>
                  U{t.unit} · {t.topic} <b className="t-ok">{Math.round(t.acc * 100)}%</b>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="card">
          <h3>⚠️ Temas por reforzar ({weak.length})</h3>
          <p className="muted small">Menos de 60% de aciertos. Toca uno para releer la lección.</p>
          {weak.length === 0 ? (
            <p>Ningún tema débil por ahora.</p>
          ) : (
            <ul className="topic-list">
              {weak.map((t) => {
                const l = lessonOf(t.unit, t.topic);
                return (
                  <li key={`${t.unit}|${t.topic}`}>
                    <button className="link" onClick={() => l && go(`/unidad/${t.unit}/leccion/${l.id}`)}>
                      U{t.unit} · {t.topic}
                    </button>{' '}
                    <b className="t-bad">{Math.round(t.acc * 100)}%</b>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      <section className="card">
        <h3>Historial de exámenes</h3>
        {exams.length === 0 ? (
          <p>Todavía no presentas exámenes de unidad ni simuladores.</p>
        ) : (
          <div className="table-scroll">
            <table className="simple">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Tipo</th>
                  <th>Aciertos</th>
                  <th>Calificación</th>
                </tr>
              </thead>
              <tbody>
                {[...exams].reverse().map((a) => {
                  const s = scoreOf(a.correct, a.total);
                  return (
                    <tr key={a.id}>
                      <td>{formatDate(a.ts)}</td>
                      <td>{a.kind === 'unit' ? `Examen U${a.unit}` : `Simulador ${a.level ? LEVEL_LABEL[a.level] : ''}`}</td>
                      <td>
                        {a.correct}/{a.total}
                      </td>
                      <td className={s >= (a.kind === 'unit' ? 7 : 6) ? 't-ok' : 't-bad'}>{s.toFixed(1)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card">
        <h3>🏅 Insignias ({Object.keys(state.badges).length}/{BADGES.length})</h3>
        <div className="badges">
          {BADGES.map((b) => {
            const got = state.badges[b.id];
            return (
              <div key={b.id} className={`badge ${got ? 'got' : ''}`} title={b.desc}>
                <span className="badge-ic">{got ? b.icon : '🔒'}</span>
                <b>{b.name}</b>
                <small>{b.desc}</small>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
