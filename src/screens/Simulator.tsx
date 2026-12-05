import { useState } from 'react';
import { UNITS } from '../data';
import type { Question } from '../data/types';
import { useStore } from '../lib/store';
import { gainXp, uid, type Attempt } from '../lib/state';
import { LEVEL_LABEL, pickSimulator, poolForLevel, scoreOf } from '../lib/quiz';
import { formatDate } from '../lib/util';
import { go } from '../lib/router';
import { DISCLAIMER, PageHead } from '../components/Shell';
import { QuizSession, type SessionResult } from '../components/QuizSession';
import { Results } from '../components/Results';

const LEVEL_DESC = {
  1: 'Conceptos, definiciones y datos clave (preguntas de nivel básico).',
  2: 'Comprensión: niveles básico e intermedio mezclados.',
  3: 'Aplicación: casos prácticos y preguntas intermedias y avanzadas.',
} as const;

const COUNTS = [10, 20, 30, 60];

export function Simulator() {
  const { state, update } = useStore();
  const [level, setLevel] = useState<1 | 2 | 3>(2);
  const [count, setCount] = useState(20);
  const [units, setUnits] = useState<number[]>(UNITS.map((u) => u.id));
  const [timed, setTimed] = useState(false);
  const [immediate, setImmediate] = useState(false);
  const [qs, setQs] = useState<Question[] | null>(null);
  const [result, setResult] = useState<SessionResult | null>(null);
  const [prev, setPrev] = useState<Attempt[]>([]);

  const pool = poolForLevel(level, units).length;
  const n = Math.min(count, pool);
  const sims = state.attempts.filter((a) => a.kind === 'sim');
  // La convocatoria indica 60 reactivos en 2 horas: 2 minutos por pregunta.
  const timeLimit = timed ? n * 120 : undefined;

  if (result)
    return (
      <Results
        title={`Simulador · ${LEVEL_LABEL[level]}`}
        items={result.items}
        durationSec={result.durationSec}
        previous={prev}
        passScore={6}
        note={
          (result.cut === 'time' ? 'Se acabó el tiempo; las preguntas sin responder cuentan como incorrectas. ' : result.cut === 'user' ? 'Terminaste antes; sólo se calificaron las preguntas respondidas. ' : '') +
          'Calificación en escala 0–10. La convocatoria fija 6.0 como mínimo en el examen de conocimientos.'
        }
        actions={[
          {
            label: 'Nuevo simulador',
            primary: true,
            onClick: () => {
              setResult(null);
              setQs(null);
            },
          },
          { label: 'Ver estadísticas', onClick: () => go('/estadisticas') },
        ]}
      />
    );

  if (qs)
    return (
      <QuizSession
        title={`Simulador · ${LEVEL_LABEL[level]}`}
        questions={qs}
        reveal={immediate}
        xpPerCorrect={5}
        timeLimit={timeLimit}
        onExit={() => setQs(null)}
        onFinish={(r) => {
          // Si se acaba el tiempo, las no respondidas cuentan como incorrectas (como en un examen real).
          const items =
            r.cut === 'time'
              ? [...r.items, ...qs.slice(r.items.length).map((q) => ({ qid: q.id, ok: false, given: 'Sin responder (se acabó el tiempo)' }))]
              : r.items;
          const correct = items.filter((i) => i.ok).length;
          setPrev(sims.filter((a) => a.level === level));
          if (items.length > 0)
            update((s) => {
              s.attempts.push({ id: uid(), kind: 'sim', level, ts: Date.now(), total: items.length, correct, durationSec: r.durationSec, items });
              if (scoreOf(correct, items.length) >= 6) gainXp(s, 25);
            });
          setResult({ ...r, items });
        }}
      />
    );

  const toggleUnit = (id: number) => setUnits((us) => (us.includes(id) ? us.filter((x) => x !== id) : [...us, id].sort((a, b) => a - b)));

  return (
    <div>
      <PageHead title="📝 Simulador de examen SE y CAE" sub="Practica en condiciones parecidas al examen de conocimientos." />
      <p className="disclaimer">{DISCLAIMER}</p>

      <section className="card">
        <h3>1. Nivel</h3>
        <div className="level-grid">
          {([1, 2, 3] as const).map((l) => (
            <button key={l} className={`level ${level === l ? 'on' : ''}`} onClick={() => setLevel(l)} aria-pressed={level === l}>
              <b>{LEVEL_LABEL[l]}</b>
              <small>{LEVEL_DESC[l]}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>2. Número de preguntas</h3>
        <div className="seg wrap">
          {COUNTS.map((c) => (
            <button key={c} className={count === c ? 'on' : ''} onClick={() => setCount(c)}>
              {c}
            </button>
          ))}
          <label className="custom-count">
            Otro:
            <input type="number" min={5} max={pool || 5} value={count} onChange={(e) => setCount(Math.max(1, Math.min(200, Number(e.target.value) || 1)))} />
          </label>
        </div>
        <p className="muted small">
          Disponibles con este nivel y unidades: {pool}. {count > pool && pool > 0 ? `Se usarán ${pool}.` : ''} El examen real tiene 60 reactivos.
        </p>
      </section>

      <section className="card">
        <div className="row-between">
          <h3>3. Unidades</h3>
          <div className="seg">
            <button onClick={() => setUnits(UNITS.map((u) => u.id))}>Todas</button>
            <button onClick={() => setUnits([])}>Ninguna</button>
          </div>
        </div>
        <div className="unit-chips">
          {UNITS.map((u) => (
            <button key={u.id} className={`unit-chip ${units.includes(u.id) ? 'on' : ''}`} style={{ ['--u' as string]: u.color }} onClick={() => toggleUnit(u.id)} aria-pressed={units.includes(u.id)} title={u.title}>
              {u.icon} U{u.id}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>4. Modalidad</h3>
        <label className="switch-row">
          <input type="checkbox" checked={timed} onChange={(e) => setTimed(e.target.checked)} />
          <span>Con tiempo límite (2 minutos por pregunta, como 60 reactivos en 2 horas){timed && n > 0 ? ` · ${Math.round((n * 2) / 6) / 10} h` : ''}</span>
        </label>
        <label className="switch-row">
          <input type="checkbox" checked={immediate} onChange={(e) => setImmediate(e.target.checked)} />
          <span>Ver la respuesta correcta después de cada pregunta (si no, todo se revisa al final, como en el examen)</span>
        </label>
      </section>

      <button className="btn primary block" disabled={n === 0} onClick={() => setQs(pickSimulator(state, level, n, units))}>
        {n === 0 ? 'Elige al menos una unidad' : `Comenzar simulador (${n} preguntas)`}
      </button>

      {sims.length > 0 && (
        <section className="card">
          <h3>Intentos anteriores</h3>
          <table className="simple">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Nivel</th>
                <th>Preguntas</th>
                <th>Calificación</th>
              </tr>
            </thead>
            <tbody>
              {[...sims].reverse().slice(0, 10).map((a) => (
                <tr key={a.id}>
                  <td>{formatDate(a.ts)}</td>
                  <td>{a.level ? LEVEL_LABEL[a.level] : '—'}</td>
                  <td>{a.total}</td>
                  <td className={scoreOf(a.correct, a.total) >= 6 ? 't-ok' : 't-bad'}>{scoreOf(a.correct, a.total).toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
