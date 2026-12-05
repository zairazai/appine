import { useMemo, useState } from 'react';
import { UNITS, unitById } from '../data';
import type { Question } from '../data/types';
import { useStore } from '../lib/store';
import { unlockedUnits } from '../lib/progress';
import { heartsNow } from '../lib/state';
import { correctText, errorQuestions, isWeak, pickSmartReview, promptOf, topicStats } from '../lib/quiz';
import { isDue } from '../lib/srs';
import { shuffle } from '../lib/util';
import { go } from '../lib/router';
import { PageHead } from '../components/Shell';
import { QuizSession, type SessionResult } from '../components/QuizSession';
import { Results } from '../components/Results';
import { Rich } from '../components/Rich';

export function PracticeHub() {
  const { state } = useStore();
  const unlocked = unlockedUnits(state);
  const { list, due } = pickSmartReview(state, unlocked);
  const errors = errorQuestions(state).length;
  const weak = topicStats(state).filter(isWeak);
  const dueCards = Object.values(state.cards).filter((c) => isDue(c)).length;
  return (
    <div>
      <PageHead title="Practicar" sub="Refuerza lo que más lo necesita." />
      <button className="big-option" onClick={() => go('/repaso')} disabled={list.length === 0}>
        <span className="bo-ic">🧠</span>
        <span>
          <b>Repaso inteligente</b>
          <small>
            Repetición espaciada: {due} preguntas vencidas hoy · {weak.length} temas débiles · también incluye preguntas nuevas.
          </small>
        </span>
      </button>
      <button className="big-option" onClick={() => go('/errores')}>
        <span className="bo-ic">❌</span>
        <span>
          <b>Mis errores</b>
          <small>{errors} preguntas por corregir. Cada una sale de la lista al acertarla dos veces seguidas.</small>
        </span>
      </button>
      <button className="big-option" onClick={() => go('/simulador')}>
        <span className="bo-ic">📝</span>
        <span>
          <b>Simulador de examen SE y CAE</b>
          <small>Básico, intermedio o avanzado, con el número de preguntas que elijas.</small>
        </span>
      </button>
      <section className="card">
        <h3>🃏 Tarjetas por repasar hoy: {dueCards}</h3>
        <p className="muted small">Repasa las tarjetas de cada unidad desde su ruta:</p>
        <div className="unit-chips">
          {UNITS.filter((u) => unlocked.includes(u.id)).map((u) => {
            const n = u.flashcards.filter((_, i) => isDue(state.cards[`f${u.id}-${i}`])).length;
            return (
              <button key={u.id} className="unit-chip" style={{ ['--u' as string]: u.color }} onClick={() => go(`/unidad/${u.id}/tarjetas`)}>
                {u.icon} U{u.id}
                {n > 0 && <span className="badge-n">{n}</span>}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function SmartReview() {
  const { state } = useStore();
  const [run, setRun] = useState(0);
  const [result, setResult] = useState<SessionResult | null>(null);
  const [started, setStarted] = useState(false);
  const noHearts = state.settings.hearts && heartsNow(state) === 0;
  const qs = useMemo(() => pickSmartReview(state, unlockedUnits(state)).list, [run]); // eslint-disable-line react-hooks/exhaustive-deps

  if (result)
    return (
      <Results
        title="Repaso inteligente"
        items={result.items}
        durationSec={result.durationSec}
        actions={[
          {
            label: 'Otra sesión',
            primary: true,
            onClick: () => {
              setResult(null);
              setRun((r) => r + 1);
            },
          },
          { label: 'Volver', onClick: () => go('/practicar') },
        ]}
      />
    );
  if (!started)
    return (
      <div>
        <PageHead title="🧠 Repaso inteligente" onBack={() => go('/practicar')} />
        <section className="card">
          <p>Esta sesión ordena las preguntas así:</p>
          <ol>
            <li>Las que tocan repasar hoy según la repetición espaciada (las falladas vuelven pronto; las dominadas se espacian 1, 2, 4, 7, 15 y 30 días).</li>
            <li>Las que siguen en «Mis errores».</li>
            <li>Las de tus temas con menos de 60% de aciertos.</li>
            <li>Algunas que aún no has visto, de las unidades disponibles.</li>
          </ol>
          <p>
            <b>{qs.length}</b> preguntas preparadas.
          </p>
        </section>
        {noHearts && <p className="note">💔 Sin corazones: corrige «Mis errores» (cada acierto devuelve uno) o desactívalos en Ajustes.</p>}
        <button className="btn primary block" disabled={qs.length === 0 || noHearts} onClick={() => setStarted(true)}>
          Comenzar
        </button>
      </div>
    );
  return (
    <QuizSession
      key={run}
      title="Repaso inteligente"
      questions={qs}
      reveal
      useHearts
      xpPerCorrect={10}
      onExit={() => setStarted(false)}
      onFinish={setResult}
    />
  );
}

export function Mistakes() {
  const { state } = useStore();
  const [unit, setUnit] = useState<number | 0>(0);
  const [session, setSession] = useState<Question[] | null>(null);
  const [result, setResult] = useState<SessionResult | null>(null);
  const all = errorQuestions(state);
  const list = unit ? all.filter((q) => q.unit === unit) : all;
  const units = [...new Set(all.map((q) => q.unit))].sort((a, b) => a - b);

  if (result)
    return (
      <Results
        title="Práctica de mis errores"
        items={result.items}
        durationSec={result.durationSec}
        note="Una pregunta sale de «Mis errores» cuando la aciertas dos veces seguidas."
        actions={[
          {
            label: 'Volver a mis errores',
            primary: true,
            onClick: () => {
              setResult(null);
              setSession(null);
            },
          },
        ]}
      />
    );
  if (session)
    return (
      <QuizSession
        title="Mis errores"
        questions={session}
        reveal
        xpPerCorrect={10}
        heartOnCorrect
        onExit={() => setSession(null)}
        onFinish={setResult}
      />
    );

  return (
    <div>
      <PageHead title="❌ Mis errores" sub={`${all.length} preguntas por corregir`} onBack={() => go('/practicar')} />
      {all.length === 0 ? (
        <div className="card center">
          <h2>🎉 Sin errores pendientes</h2>
          <p>Las preguntas que falles aparecerán aquí para que las practiques.</p>
          <button className="btn primary" onClick={() => go('/repaso')}>
            Ir al repaso inteligente
          </button>
        </div>
      ) : (
        <>
          <div className="seg wrap">
            <button className={unit === 0 ? 'on' : ''} onClick={() => setUnit(0)}>
              Todas ({all.length})
            </button>
            {units.map((id) => (
              <button key={id} className={unit === id ? 'on' : ''} onClick={() => setUnit(id)}>
                U{id} ({all.filter((q) => q.unit === id).length})
              </button>
            ))}
          </div>
          <button className="btn primary block" onClick={() => setSession(shuffle(list).slice(0, 15))}>
            Practicar {Math.min(15, list.length)} {list.length === 1 ? 'pregunta' : 'preguntas'}
          </button>
          <ol className="review-list">
            {list.map((q) => {
              const st = state.q[q.id];
              const u = unitById(q.unit)!;
              return (
                <li key={q.id} className="bad">
                  <div className="rv-head">
                    <span className="u-dot" style={{ background: u.color }} />
                    <span className="rv-unit">
                      U{q.unit} · {q.topic} · falladas {st.wrong} de {st.seen}
                    </span>
                  </div>
                  <p className="rv-q">
                    <Rich text={promptOf(q)} />
                  </p>
                  <details>
                    <summary>Ver respuesta y explicación</summary>
                    {st.lastWrongGiven && (
                      <p className="rv-given">
                        <span>Tu última respuesta incorrecta:</span> {st.lastWrongGiven}
                      </p>
                    )}
                    <p className="rv-correct">
                      <span>Correcta:</span> {correctText(q)}
                    </p>
                    <p className="rv-explain">
                      <Rich text={q.explain} />
                    </p>
                  </details>
                </li>
              );
            })}
          </ol>
        </>
      )}
    </div>
  );
}
