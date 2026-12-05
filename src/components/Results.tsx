import { useState } from 'react';
import { questionById, unitById } from '../data';
import type { Attempt, AttemptItem } from '../lib/state';
import { correctText, promptOf, scoreOf } from '../lib/quiz';
import { formatDate } from '../lib/util';
import { go } from '../lib/router';
import { Rich } from './Rich';
import { Confetti } from './Confetti';

interface Props {
  title: string;
  items: AttemptItem[];
  durationSec: number;
  /** Intentos anteriores comparables (más antiguos primero, sin incluir el actual). */
  previous?: Attempt[];
  passScore?: number;
  note?: string;
  actions: { label: string; onClick: () => void; primary?: boolean }[];
}

export function Results({ title, items, durationSec, previous = [], passScore = 6, note, actions }: Props) {
  const [filter, setFilter] = useState<'all' | 'wrong'>('wrong');
  const total = items.length;
  const correct = items.filter((i) => i.ok).length;
  const score = scoreOf(correct, total);
  const pctv = total ? Math.round((correct / total) * 100) : 0;
  const passed = score >= passScore;

  const weak = new Map<string, { unit: number; topic: string; wrong: number; total: number }>();
  for (const it of items) {
    const q = questionById.get(it.qid);
    if (!q) continue;
    const k = `${q.unit}|${q.topic}`;
    const w = weak.get(k) ?? { unit: q.unit, topic: q.topic, wrong: 0, total: 0 };
    w.total++;
    if (!it.ok) w.wrong++;
    weak.set(k, w);
  }
  const weakList = [...weak.values()].filter((w) => w.wrong > 0).sort((a, b) => b.wrong / b.total - a.wrong / a.total);
  const prevScores = previous.map((a) => scoreOf(a.correct, a.total));
  const best = prevScores.length ? Math.max(...prevScores) : null;
  const last = prevScores.length ? prevScores[prevScores.length - 1] : null;
  const shown = filter === 'all' ? items : items.filter((i) => !i.ok);

  return (
    <div className="results">
      {passed && <Confetti />}
      <div className={`score-card ${passed ? 'pass' : 'fail'}`}>
        <div className="score-title">{title}</div>
        <div className="score-big">{score.toFixed(1)}</div>
        <div className="score-sub">
          {passed ? '¡Aprobado! Sigue así.' : `Necesitas ${passScore.toFixed(1)} para aprobar. ¡Repasa y vuelve a intentarlo!`}
        </div>
        <div className="score-grid">
          <div>
            <b>{pctv}%</b>
            <span>porcentaje</span>
          </div>
          <div>
            <b className="t-ok">{correct}</b>
            <span>correctas</span>
          </div>
          <div>
            <b className="t-bad">{total - correct}</b>
            <span>incorrectas</span>
          </div>
          <div>
            <b>{Math.floor(durationSec / 60)}:{String(durationSec % 60).padStart(2, '0')}</b>
            <span>tiempo</span>
          </div>
        </div>
      </div>
      {note && <p className="note">{note}</p>}

      {previous.length > 0 && (
        <section className="card">
          <h3>Comparación con intentos anteriores</h3>
          <p>
            Intento anterior: <b>{last!.toFixed(1)}</b> · Mejor anterior: <b>{best!.toFixed(1)}</b> ·{' '}
            {score > last! ? (
              <span className="t-ok">mejoraste {(score - last!).toFixed(1)} puntos</span>
            ) : score < last! ? (
              <span className="t-bad">bajaste {(last! - score).toFixed(1)} puntos</span>
            ) : (
              <span>mismo resultado</span>
            )}
          </p>
          <div className="mini-chart" aria-label="Historial de calificaciones">
            {[...previous.slice(-9).map((a) => ({ s: scoreOf(a.correct, a.total), d: formatDate(a.ts), now: false })), { s: score, d: 'Ahora', now: true }].map((x, i) => (
              <div key={i} className="mc-col" title={`${x.d}: ${x.s.toFixed(1)}`}>
                <div className={`mc-bar ${x.now ? 'now' : ''}`} style={{ height: `${Math.max(4, x.s * 10)}%` }} />
                <span>{x.s.toFixed(1)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {weakList.length > 0 && (
        <section className="card">
          <h3>Temas que debes reforzar</h3>
          <ul className="weak-list">
            {weakList.map((w) => {
              const u = unitById(w.unit)!;
              const lesson = u.lessons.find((l) => l.title === w.topic);
              return (
                <li key={`${w.unit}|${w.topic}`}>
                  <button className="link" onClick={() => lesson && go(`/unidad/${u.id}/leccion/${lesson.id}`)}>
                    <span className="u-dot" style={{ background: u.color }} /> U{u.id} · {w.topic}
                  </button>
                  <span className="t-bad">
                    {w.wrong}/{w.total} errores
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="actions">
        {actions.map((a) => (
          <button key={a.label} className={`btn ${a.primary ? 'primary' : 'ghost'}`} onClick={a.onClick}>
            {a.label}
          </button>
        ))}
      </div>

      <section className="card">
        <div className="row-between">
          <h3>Revisión de respuestas</h3>
          <div className="seg">
            <button className={filter === 'wrong' ? 'on' : ''} onClick={() => setFilter('wrong')}>
              Incorrectas
            </button>
            <button className={filter === 'all' ? 'on' : ''} onClick={() => setFilter('all')}>
              Todas
            </button>
          </div>
        </div>
        {shown.length === 0 && <p>¡Ninguna incorrecta! 🎉</p>}
        <ol className="review-list">
          {shown.map((it) => {
            const q = questionById.get(it.qid)!;
            return (
              <li key={it.qid} className={it.ok ? 'ok' : 'bad'}>
                <div className="rv-head">
                  <span>{it.ok ? '✔' : '✘'}</span>
                  <span className="rv-unit">U{q.unit} · {q.topic}</span>
                </div>
                <p className="rv-q">
                  <Rich text={promptOf(q)} />
                </p>
                {!it.ok && (
                  <p className="rv-given">
                    <span>Tu respuesta:</span> {it.given}
                  </p>
                )}
                <p className="rv-correct">
                  <span>Correcta:</span> {correctText(q)}
                </p>
                <p className="rv-explain">
                  <Rich text={q.explain} />
                </p>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
