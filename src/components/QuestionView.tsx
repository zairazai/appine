import { useMemo, useState } from 'react';
import type { Question } from '../data/types';
import { correctText, LEVEL_LABEL, TYPE_LABEL } from '../lib/quiz';
import { shuffle } from '../lib/util';
import { Rich } from './Rich';

interface Props {
  q: Question;
  /** true: muestra si acertó, la respuesta correcta y la explicación antes de continuar. */
  reveal: boolean;
  onDone: (ok: boolean, given: string) => void;
}

const PRAISE = ['¡Excelente!', '¡Muy bien!', '¡Correcto!', '¡Así se hace!', '¡Dominas el tema!'];
const ENCOURAGE = ['Casi. Revisa la explicación.', 'No pasa nada: así se aprende.', 'Repasa este punto y vuelve a intentarlo.'];
const pick = (xs: string[]) => xs[Math.floor(Math.random() * xs.length)];

export function QuestionView({ q, reveal, onDone }: Props) {
  const [result, setResult] = useState<{ ok: boolean; given: string } | null>(null);
  const check = (ok: boolean, given: string) => {
    if (reveal) setResult({ ok, given });
    else onDone(ok, given);
  };

  return (
    <div className="question">
      <div className="q-meta">
        <span className="chip">{TYPE_LABEL[q.type]}</span>
        <span className="chip soft">{LEVEL_LABEL[q.level]}</span>
        {q.origin !== 'pdf' && <span className="chip comp">Complementario</span>}
      </div>
      {q.type === 'case' && (
        <div className="scenario">
          <strong>Caso:</strong> <Rich text={q.scenario} />
        </div>
      )}
      <h2 className="q-prompt">
        <Rich text={q.type === 'fill' ? q.prompt.replace('___', '______') : q.prompt} />
      </h2>
      <Body q={q} locked={!!result} onCheck={check} />
      {result && (
        <div className={`feedback ${result.ok ? 'ok' : 'bad'}`} role="status">
          <div className="fb-title">{result.ok ? `✔ ${pick(PRAISE)}` : `✘ ${pick(ENCOURAGE)}`}</div>
          {!result.ok && (
            <>
              <div className="fb-row">
                <span>Tu respuesta:</span> {result.given || '—'}
              </div>
              <div className="fb-row">
                <span>Respuesta correcta:</span> {correctText(q)}
              </div>
            </>
          )}
          <p className="fb-explain">
            <Rich text={q.explain} />
          </p>
          <button className="btn primary block" autoFocus onClick={() => onDone(result.ok, result.given)}>
            Continuar
          </button>
        </div>
      )}
    </div>
  );
}

interface BodyProps {
  q: Question;
  locked: boolean;
  onCheck: (ok: boolean, given: string) => void;
}

function Body({ q, locked, onCheck }: BodyProps) {
  switch (q.type) {
    case 'mc':
    case 'case':
    case 'fill':
      return <Single options={q.options} answer={q.answer} locked={locked} onCheck={onCheck} />;
    case 'tf':
      return <TrueFalse answer={q.answer} locked={locked} onCheck={onCheck} />;
    case 'multi':
      return <Multi options={q.options} answers={q.answers} locked={locked} onCheck={onCheck} />;
    case 'match':
      return <Match pairs={q.pairs} locked={locked} onCheck={onCheck} />;
    case 'order':
      return <Order items={q.items} locked={locked} onCheck={onCheck} />;
  }
}

type Check = (ok: boolean, given: string) => void;

function CheckButton({ disabled, onClick, locked }: { disabled: boolean; onClick: () => void; locked: boolean }) {
  if (locked) return null;
  return (
    <button className="btn primary block check" disabled={disabled} onClick={onClick}>
      Comprobar
    </button>
  );
}

function Single({ options, answer, locked, onCheck }: { options: string[]; answer: number; locked: boolean; onCheck: Check }) {
  const order = useMemo(() => shuffle(options.map((_, i) => i)), [options]);
  const [sel, setSel] = useState<number | null>(null);
  return (
    <>
      <div className="options">
        {order.map((i, k) => {
          const state = locked ? (i === answer ? 'right' : i === sel ? 'wrong' : 'dim') : i === sel ? 'sel' : '';
          return (
            <button key={i} className={`option ${state}`} disabled={locked} onClick={() => setSel(i)} aria-pressed={i === sel}>
              <span className="opt-key">{String.fromCharCode(65 + k)}</span>
              <span>{options[i]}</span>
            </button>
          );
        })}
      </div>
      <CheckButton locked={locked} disabled={sel === null} onClick={() => onCheck(sel === answer, options[sel!])} />
    </>
  );
}

function TrueFalse({ answer, locked, onCheck }: { answer: boolean; locked: boolean; onCheck: Check }) {
  const [sel, setSel] = useState<boolean | null>(null);
  const label = (v: boolean) => (v ? 'Verdadero' : 'Falso');
  return (
    <>
      <div className="options tf">
        {[true, false].map((v) => {
          const state = locked ? (v === answer ? 'right' : v === sel ? 'wrong' : 'dim') : v === sel ? 'sel' : '';
          return (
            <button key={String(v)} className={`option ${state}`} disabled={locked} onClick={() => setSel(v)} aria-pressed={v === sel}>
              <span className="opt-key">{v ? 'V' : 'F'}</span>
              <span>{label(v)}</span>
            </button>
          );
        })}
      </div>
      <CheckButton locked={locked} disabled={sel === null} onClick={() => onCheck(sel === answer, label(sel!))} />
    </>
  );
}

function Multi({ options, answers, locked, onCheck }: { options: string[]; answers: number[]; locked: boolean; onCheck: Check }) {
  const order = useMemo(() => shuffle(options.map((_, i) => i)), [options]);
  const [sel, setSel] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setSel((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  const correct = new Set(answers);
  return (
    <>
      <p className="hint">Selecciona todas las opciones correctas.</p>
      <div className="options">
        {order.map((i) => {
          const picked = sel.has(i);
          const state = locked ? (correct.has(i) ? 'right' : picked ? 'wrong' : 'dim') : picked ? 'sel' : '';
          return (
            <button key={i} className={`option check-opt ${state}`} disabled={locked} onClick={() => toggle(i)} aria-pressed={picked}>
              <span className="box">{picked ? '☑' : '☐'}</span>
              <span>{options[i]}</span>
            </button>
          );
        })}
      </div>
      <CheckButton
        locked={locked}
        disabled={sel.size === 0}
        onClick={() => {
          const ok = sel.size === correct.size && [...sel].every((i) => correct.has(i));
          onCheck(ok, [...sel].map((i) => options[i]).join(' · '));
        }}
      />
    </>
  );
}

function Match({ pairs, locked, onCheck }: { pairs: [string, string][]; locked: boolean; onCheck: Check }) {
  const lefts = useMemo(() => shuffle(pairs.map((p) => p[0])), [pairs]);
  // Las opciones de la derecha se identifican por índice: puede haber valores repetidos.
  const rights = useMemo(() => shuffle(pairs.map((p) => p[1])), [pairs]);
  const expected = useMemo(() => new Map(pairs), [pairs]);
  const [active, setActive] = useState<string | null>(null);
  const [assign, setAssign] = useState<Map<string, number>>(new Map());
  const usedRight = new Set(assign.values());

  const chooseRight = (ri: number) => {
    if (!active) return;
    setAssign((m) => {
      const n = new Map(m);
      for (const [k, v] of n) if (v === ri) n.delete(k);
      n.set(active, ri);
      return n;
    });
    const nextFree = lefts.find((l) => l !== active && !assign.has(l));
    setActive(nextFree ?? null);
  };

  return (
    <>
      <p className="hint">Toca un elemento de la izquierda y después su pareja de la derecha. Toca un par para deshacerlo.</p>
      <div className="match">
        <div className="match-col">
          {lefts.map((l) => {
            const ri = assign.get(l);
            const ok = ri !== undefined && rights[ri] === expected.get(l);
            const state = locked ? (ok ? 'right' : 'wrong') : active === l ? 'sel' : ri !== undefined ? 'paired' : '';
            return (
              <button
                key={l}
                className={`option match-item ${state}`}
                disabled={locked}
                onClick={() => {
                  if (ri !== undefined) {
                    setAssign((m) => {
                      const n = new Map(m);
                      n.delete(l);
                      return n;
                    });
                  }
                  setActive(l);
                }}
              >
                <span>{l}</span>
                {ri !== undefined && <span className="paired-with">→ {rights[ri]}</span>}
                {locked && !ok && <span className="paired-with fix">Correcto: {expected.get(l)}</span>}
              </button>
            );
          })}
        </div>
        <div className="match-col">
          {rights.map((r, ri) => (
            <button
              key={ri}
              className={`option match-item right-side ${usedRight.has(ri) ? 'used' : ''}`}
              disabled={locked || !active}
              onClick={() => chooseRight(ri)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <CheckButton
        locked={locked}
        disabled={assign.size !== pairs.length}
        onClick={() => {
          const ok = lefts.every((l) => rights[assign.get(l)!] === expected.get(l));
          onCheck(ok, lefts.map((l) => `${l} → ${rights[assign.get(l)!]}`).join(' | '));
        }}
      />
    </>
  );
}

function Order({ items, locked, onCheck }: { items: string[]; locked: boolean; onCheck: Check }) {
  const start = useMemo(() => {
    let s = shuffle(items);
    for (let i = 0; i < 5 && s.every((x, k) => x === items[k]); i++) s = shuffle(items);
    return s;
  }, [items]);
  const [seq, setSeq] = useState<string[]>([]);
  const pool = start.filter((x) => !seq.includes(x));
  return (
    <>
      <p className="hint">Toca los pasos en el orden correcto. Toca un paso elegido para regresarlo.</p>
      <ol className="order-seq">
        {seq.map((x, i) => {
          const state = locked ? (items[i] === x ? 'right' : 'wrong') : 'sel';
          return (
            <li key={x}>
              <button className={`option ${state}`} disabled={locked} onClick={() => setSeq((s) => s.filter((y) => y !== x))}>
                <span className="opt-key">{i + 1}</span>
                <span>{x}</span>
              </button>
            </li>
          );
        })}
        {seq.length === 0 && <li className="empty">Aún no eliges pasos.</li>}
      </ol>
      {!locked && (
        <div className="options order-pool">
          {pool.map((x) => (
            <button key={x} className="option" onClick={() => setSeq((s) => [...s, x])}>
              {x}
            </button>
          ))}
        </div>
      )}
      <CheckButton
        locked={locked}
        disabled={seq.length !== items.length}
        onClick={() => onCheck(seq.every((x, i) => x === items[i]), seq.map((x, i) => `${i + 1}. ${x}`).join('  '))}
      />
    </>
  );
}
