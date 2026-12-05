import { useMemo, useState } from 'react';
import { questionsOfTopic, questionsOfUnit, unitById } from '../data';
import type { Unit } from '../data/types';
import { useStore } from '../lib/store';
import { gainXp, heartsNow, msToNextHeart, PASS_SCORE, uid, type Attempt } from '../lib/state';
import { isUnlocked, stepDone, unitPercent, unitSteps } from '../lib/progress';
import { pickPractice, pickUnitExam, scoreOf } from '../lib/quiz';
import { nextReview } from '../lib/srs';
import { shuffle } from '../lib/util';
import { go } from '../lib/router';
import { PageHead, ProgressBar } from '../components/Shell';
import { Blocks } from '../components/Blocks';
import { QuizSession, type SessionResult } from '../components/QuizSession';
import { Results } from '../components/Results';
import { Rich } from '../components/Rich';
import { Confetti } from '../components/Confetti';

export function UnitRouter({ route }: { route: string[] }) {
  const { state } = useStore();
  const u = unitById(Number(route[1]));
  if (!u) return <NotFound />;
  if (!isUnlocked(state, u.id))
    return (
      <div className="card center">
        <h2>🔒 Unidad {u.id} bloqueada</h2>
        <p>Aprueba el examen de la unidad {u.id - 1} con 7.0 o más, o activa el modo libre en Ajustes.</p>
        <button className="btn primary" onClick={() => go(`/unidad/${u.id - 1}`)}>
          Ir a la unidad {u.id - 1}
        </button>
      </div>
    );
  switch (route[2]) {
    case 'intro':
      return <Intro key={u.id} u={u} />;
    case 'leccion':
      return <LessonView key={route[3]} u={u} lessonId={route[3]} />;
    case 'tarjetas':
      return <Flashcards key={u.id} u={u} />;
    case 'ejercicios':
      return <Practice key={u.id} u={u} />;
    case 'repaso':
      return <Review key={u.id} u={u} />;
    case 'examen':
      return <UnitExam key={u.id} u={u} />;
    default:
      return <UnitOverview key={u.id} u={u} />;
  }
}

export function NotFound() {
  return (
    <div className="card center">
      <h2>No encontramos esta página</h2>
      <button className="btn primary" onClick={() => go('/')}>
        Ir al inicio
      </button>
    </div>
  );
}

function UnitOverview({ u }: { u: Unit }) {
  const { state } = useStore();
  const steps = unitSteps(u);
  const pctv = unitPercent(state, u);
  const firstPending = steps.findIndex((s) => !stepDone(state, u, s));
  return (
    <div>
      <PageHead title={`${u.icon} Unidad ${u.id}`} sub={u.title} onBack={() => go('/ruta')} />
      <div className="card">
        <div className="row-between">
          <span>Avance de la unidad</span>
          <b>{pctv}%</b>
        </div>
        <ProgressBar value={pctv} color={u.color} />
        <p className="muted small">{u.intro.learn}</p>
      </div>
      <ol className="steps">
        {steps.map((s, i) => {
          const done = stepDone(state, u, s);
          return (
            <li key={s.route}>
              <button className={`step ${done ? 'done' : ''} ${i === firstPending ? 'current' : ''}`} style={{ ['--u' as string]: u.color }} onClick={() => go(s.route)}>
                <span className="step-ic">{done ? '✔' : stepIcon(s.kind)}</span>
                <span className="step-txt">{s.label}</span>
                {s.kind === 'exam' && state.units[u.id]?.examBest !== undefined && <span className="chip">mejor {state.units[u.id]!.examBest!.toFixed(1)}</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const stepIcon = (k: string) => ({ intro: '🎯', lesson: '📖', flashcards: '🃏', practice: '✏️', review: '🔁', exam: '🏁' })[k] ?? '•';

function nextRoute(u: Unit, current: string): string {
  const steps = unitSteps(u);
  const i = steps.findIndex((s) => s.route === current);
  return steps[i + 1]?.route ?? `/unidad/${u.id}`;
}

function Intro({ u }: { u: Unit }) {
  const { update } = useStore();
  const route = `/unidad/${u.id}/intro`;
  return (
    <div>
      <PageHead title="Introducción" sub={`Unidad ${u.id}: ${u.title}`} onBack={() => go(`/unidad/${u.id}`)} />
      <section className="card">
        <h3>🎯 Qué voy a aprender</h3>
        <p>{u.intro.learn}</p>
      </section>
      <section className="card">
        <h3>✅ Objetivos</h3>
        <ul>
          {u.intro.objectives.map((o, i) => (
            <li key={i}>{o}</li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h3>🔑 Conceptos clave</h3>
        <div className="tags">
          {u.intro.concepts.map((c) => (
            <span key={c} className="tag">
              {c}
            </span>
          ))}
        </div>
      </section>
      <section className="card">
        <h3>⭐ Por qué es importante</h3>
        <p>{u.intro.importance}</p>
      </section>
      <button
        className="btn primary block"
        onClick={() => {
          update((s) => {
            if (!s.units[u.id]?.intro) gainXp(s, 5);
            s.units[u.id] = { ...s.units[u.id], intro: true };
          });
          go(nextRoute(u, route));
        }}
      >
        Empezar las lecciones
      </button>
    </div>
  );
}

function LessonView({ u, lessonId }: { u: Unit; lessonId: string }) {
  const { state, update, notify } = useStore();
  const idx = u.lessons.findIndex((l) => l.id === lessonId);
  const lesson = u.lessons[idx];
  const [phase, setPhase] = useState<'read' | 'check' | 'done'>('read');
  const [score, setScore] = useState<{ ok: number; total: number } | null>(null);
  const checkQs = useMemo(() => (lesson ? shuffle(questionsOfTopic(u.id, lesson.title)).slice(0, 3) : []), [u.id, lesson]);
  if (!lesson) return <NotFound />;
  const route = `/unidad/${u.id}/leccion/${lesson.id}`;
  const done = !!state.lessons[lesson.id];

  const complete = () => {
    update((s) => {
      if (!s.lessons[lesson.id]) gainXp(s, 15);
      s.lessons[lesson.id] = true;
    });
    if (!done) notify({ icon: '📖', title: 'Lección completada', text: '+15 XP' });
  };

  if (phase === 'check')
    return (
      <QuizSession
        title={`Comprueba: ${lesson.title}`}
        questions={checkQs}
        reveal
        xpPerCorrect={5}
        onExit={() => setPhase('read')}
        onFinish={(r) => {
          complete();
          setScore({ ok: r.items.filter((i) => i.ok).length, total: r.items.length });
          setPhase('done');
        }}
      />
    );

  if (phase === 'done')
    return (
      <div className="card center">
        {score && score.ok === score.total && <Confetti />}
        <h2>✔ Lección completada</h2>
        {score && (
          <p>
            Comprobación: {score.ok} de {score.total} correctas.{' '}
            {score.ok < score.total ? 'Revisa la explicación de las que fallaste: ya están en «Mis errores».' : '¡Perfecto!'}
          </p>
        )}
        <div className="actions">
          <button className="btn ghost" onClick={() => setPhase('read')}>
            Volver a leer
          </button>
          <button className="btn primary" onClick={() => go(nextRoute(u, route))}>
            Siguiente
          </button>
        </div>
      </div>
    );

  return (
    <div>
      <PageHead title={lesson.title} sub={`Unidad ${u.id} · Lección ${idx + 1} de ${u.lessons.length}${lesson.pages ? ` · Guía, págs. ${lesson.pages}` : ''}`} onBack={() => go(`/unidad/${u.id}`)} />
      <article className="card lesson" style={{ ['--u' as string]: u.color }}>
        <Blocks blocks={lesson.blocks} />
      </article>
      <div className="actions">
        {idx > 0 && (
          <button className="btn ghost" onClick={() => go(`/unidad/${u.id}/leccion/${u.lessons[idx - 1].id}`)}>
            ← Anterior
          </button>
        )}
        {checkQs.length > 0 ? (
          <button className="btn primary" onClick={() => setPhase('check')}>
            {done ? 'Repetir comprobación' : `Comprobar lo aprendido (${checkQs.length})`}
          </button>
        ) : (
          <button
            className="btn primary"
            onClick={() => {
              complete();
              go(nextRoute(u, route));
            }}
          >
            Marcar como leída y seguir
          </button>
        )}
        {done && (
          <button className="btn ghost" onClick={() => go(nextRoute(u, route))}>
            Siguiente →
          </button>
        )}
      </div>
    </div>
  );
}

function Flashcards({ u }: { u: Unit }) {
  const { state, update } = useStore();
  const route = `/unidad/${u.id}/tarjetas`;
  const [queue, setQueue] = useState(() => shuffle(u.flashcards.map((_, i) => i)));
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [again, setAgain] = useState(0);
  const total = u.flashcards.length;

  const rate = (ok: boolean) => {
    const i = queue[0];
    const key = `f${u.id}-${i}`;
    update((s) => {
      s.cards[key] = nextReview(s.cards[key], ok);
    });
    if (ok) setKnown((k) => k + 1);
    else setAgain((a) => a + 1);
    setQueue((qq) => (ok ? qq.slice(1) : [...qq.slice(1), i]));
    setFlipped(false);
  };

  if (queue.length === 0) {
    return (
      <div className="card center">
        <h2>🃏 ¡Repasaste las {total} tarjetas!</h2>
        <p>
          Veces que pediste repasar una tarjeta: {again}. Quedaron programadas en tu repaso espaciado.
        </p>
        <div className="actions">
          <button
            className="btn ghost"
            onClick={() => {
              setQueue(shuffle(u.flashcards.map((_, i) => i)));
              setKnown(0);
              setAgain(0);
            }}
          >
            Repasar otra vez
          </button>
          <button
            className="btn primary"
            onClick={() => {
              update((s) => {
                if (!s.units[u.id]?.flashcards) gainXp(s, 10);
                s.units[u.id] = { ...s.units[u.id], flashcards: true };
              });
              go(nextRoute(u, route));
            }}
          >
            {state.units[u.id]?.flashcards ? 'Continuar' : 'Terminar (+10 XP)'}
          </button>
        </div>
      </div>
    );
  }

  const card = u.flashcards[queue[0]];
  return (
    <div>
      <PageHead title="Tarjetas de memoria" sub={`Unidad ${u.id} · ${known} de ${total} dominadas`} onBack={() => go(`/unidad/${u.id}`)} />
      <ProgressBar value={(known / total) * 100} color={u.color} />
      <button className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((f) => !f)} aria-label="Voltear tarjeta">
        <div className="fc-inner">
          <div className="fc-face fc-front">
            <small>Pregunta</small>
            <Rich text={card.q} />
            <em>Toca para ver la respuesta</em>
          </div>
          <div className="fc-face fc-back">
            <small>Respuesta</small>
            <Rich text={card.a} />
          </div>
        </div>
      </button>
      {flipped ? (
        <div className="actions two">
          <button className="btn bad" onClick={() => rate(false)}>
            🔁 Repasar de nuevo
          </button>
          <button className="btn good" onClick={() => rate(true)}>
            ✔ Lo sabía
          </button>
        </div>
      ) : (
        <button className="btn primary block" onClick={() => setFlipped(true)}>
          Ver respuesta
        </button>
      )}
    </div>
  );
}

function HeartsBlocked() {
  const { state } = useStore();
  const mins = Math.ceil(msToNextHeart(state) / 60000);
  return (
    <div className="card center">
      <h2>💔 Te quedaste sin corazones</h2>
      <p>Recuperas uno cada 30 minutos (siguiente en {mins} min). Mientras tanto, aprende sin perder nada:</p>
      <div className="actions">
        <button className="btn primary" onClick={() => go('/errores')}>
          Corregir mis errores (+1 ♥ por acierto)
        </button>
        <button className="btn ghost" onClick={() => go('/ajustes')}>
          Desactivar corazones
        </button>
      </div>
    </div>
  );
}

function Practice({ u }: { u: Unit }) {
  const { state, update } = useStore();
  const [run, setRun] = useState(0);
  const [result, setResult] = useState<SessionResult | null>(null);
  const qs = useMemo(() => pickPractice(state, u.id, 10), [u.id, run]); // eslint-disable-line react-hooks/exhaustive-deps
  const route = `/unidad/${u.id}/ejercicios`;
  if (state.settings.hearts && heartsNow(state) === 0 && !result) return <HeartsBlocked />;

  if (result)
    return (
      <Results
        title={`Ejercicios · Unidad ${u.id}`}
        items={result.items}
        durationSec={result.durationSec}
        passScore={6}
        note={result.cut === 'hearts' ? 'La sesión terminó porque te quedaste sin corazones.' : undefined}
        actions={[
          {
            label: 'Otra ronda',
            onClick: () => {
              setResult(null);
              setRun((r) => r + 1);
            },
          },
          { label: 'Siguiente paso', primary: true, onClick: () => go(nextRoute(u, route)) },
        ]}
      />
    );
  return (
    <QuizSession
      key={run}
      title={`Ejercicios · Unidad ${u.id}`}
      questions={qs}
      reveal
      useHearts
      xpPerCorrect={10}
      onExit={() => go(`/unidad/${u.id}`)}
      onFinish={(r) => {
        if (r.items.length > 0)
          update((s) => {
            s.units[u.id] = { ...s.units[u.id], practice: true };
          });
        setResult(r);
      }}
    />
  );
}

function Review({ u }: { u: Unit }) {
  const { state, update } = useStore();
  const route = `/unidad/${u.id}/repaso`;
  return (
    <div>
      <PageHead title="Repaso de la unidad" sub={`Unidad ${u.id}: ${u.title}`} onBack={() => go(`/unidad/${u.id}`)} />
      <section className="card">
        <h3>📝 Resumen</h3>
        <ul>
          {u.review.summary.map((s, i) => (
            <li key={i}>
              <Rich text={s} />
            </li>
          ))}
        </ul>
      </section>
      <section className="card warn-card">
        <h3>⚠️ Errores comunes</h3>
        <ul>
          {u.review.errors.map((s, i) => (
            <li key={i}>
              <Rich text={s} />
            </li>
          ))}
        </ul>
      </section>
      <button
        className="btn primary block"
        onClick={() => {
          update((s) => {
            if (!s.units[u.id]?.review) gainXp(s, 5);
            s.units[u.id] = { ...s.units[u.id], review: true };
          });
          go(nextRoute(u, route));
        }}
      >
        {state.units[u.id]?.review ? 'Ir al examen' : 'Listo, ir al examen'}
      </button>
    </div>
  );
}

function UnitExam({ u }: { u: Unit }) {
  const { state, update } = useStore();
  const [phase, setPhase] = useState<'start' | 'run' | 'done'>('start');
  const [qs, setQs] = useState(() => pickUnitExam(state, u.id, state.settings.examSize));
  const [result, setResult] = useState<SessionResult | null>(null);
  const [prev, setPrev] = useState<Attempt[]>([]);
  const poolSize = questionsOfUnit(u.id).length;
  const history = state.attempts.filter((a) => a.kind === 'unit' && a.unit === u.id);
  const n = Math.min(state.settings.examSize, poolSize);

  if (phase === 'start')
    return (
      <div>
        <PageHead title="🏁 Examen de la unidad" sub={`Unidad ${u.id}: ${u.title}`} onBack={() => go(`/unidad/${u.id}`)} />
        <section className="card">
          <ul>
            <li>{n} preguntas, una a la vez. La respuesta correcta y la explicación aparecen sólo después de responder.</li>
            <li>Apruebas con <b>{PASS_SCORE.toFixed(1)}</b> o más y se desbloquea la siguiente unidad.</li>
            <li>Al reintentar recibes preguntas distintas a las del intento anterior (banco de {poolSize} preguntas de la unidad).</li>
            <li>Ganas 5 XP por acierto, +50 XP al aprobar por primera vez y +50 XP si sacas 10.</li>
          </ul>
          {history.length > 0 && (
            <p className="muted">
              Intentos: {history.length} · Mejor calificación: {Math.max(...history.map((a) => scoreOf(a.correct, a.total))).toFixed(1)}
            </p>
          )}
        </section>
        <button className="btn primary block" onClick={() => setPhase('run')}>
          Comenzar examen
        </button>
      </div>
    );

  if (phase === 'run')
    return (
      <QuizSession
        title={`Examen · Unidad ${u.id}`}
        questions={qs}
        reveal
        xpPerCorrect={5}
        onExit={() => setPhase('start')}
        onFinish={(r) => {
          const correct = r.items.filter((i) => i.ok).length;
          const score = scoreOf(correct, r.items.length);
          setPrev(history);
          // Un examen abandonado no cuenta para aprobar, pero sí se guarda en el historial.
          const complete = r.items.length === qs.length;
          update((s) => {
            s.attempts.push({ id: uid(), kind: 'unit', unit: u.id, ts: Date.now(), total: r.items.length, correct, durationSec: r.durationSec, items: r.items });
            const p = { ...s.units[u.id] };
            if (complete) {
              p.examBest = Math.max(p.examBest ?? 0, score);
              if (score >= PASS_SCORE && !p.passed) {
                p.passed = true;
                gainXp(s, 50);
              }
              if (score === 10) gainXp(s, 50);
            }
            s.units[u.id] = p;
          });
          setResult(r);
          setPhase('done');
        }}
      />
    );

  const passedNow = result && scoreOf(result.items.filter((i) => i.ok).length, result.items.length) >= PASS_SCORE;
  const nextUnit = unitById(u.id + 1);
  return (
    <Results
      title={`Examen · Unidad ${u.id}`}
      items={result!.items}
      durationSec={result!.durationSec}
      previous={prev}
      passScore={PASS_SCORE}
      note={result!.cut === 'user' ? 'Examen incompleto: no cuenta para aprobar la unidad.' : passedNow && nextUnit ? `¡Desbloqueaste la Unidad ${nextUnit.id}: ${nextUnit.title}!` : undefined}
      actions={[
        {
          label: 'Reintentar con otras preguntas',
          onClick: () => {
            setQs(pickUnitExam(state, u.id, state.settings.examSize));
            setResult(null);
            setPhase('start');
          },
        },
        passedNow && nextUnit
          ? { label: `Ir a la Unidad ${nextUnit.id}`, primary: true, onClick: () => go(`/unidad/${nextUnit.id}`) }
          : { label: 'Volver a la unidad', primary: true, onClick: () => go(`/unidad/${u.id}`) },
      ]}
    />
  );
}
