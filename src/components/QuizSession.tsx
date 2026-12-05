import { useEffect, useRef, useState } from 'react';
import type { Question } from '../data/types';
import { useStore } from '../lib/store';
import { gainXp, heartsNow, loseHeart, recordAnswer, addHeart, type AttemptItem } from '../lib/state';
import { QuestionView } from './QuestionView';
import { Hearts } from './Hearts';

export interface SessionResult {
  items: AttemptItem[];
  durationSec: number;
  /** Se terminó antes (sin corazones o se acabó el tiempo). */
  cut?: 'hearts' | 'time' | 'user';
}

interface Props {
  title: string;
  questions: Question[];
  reveal: boolean;
  /** Usa corazones (sólo si están activados en Ajustes). */
  useHearts?: boolean;
  /** XP por acierto. */
  xpPerCorrect: number;
  /** Límite total en segundos (simulador cronometrado). */
  timeLimit?: number;
  /** Recupera un corazón por acierto (práctica de errores). */
  heartOnCorrect?: boolean;
  onFinish: (r: SessionResult) => void;
  onExit: () => void;
}

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function QuizSession({ title, questions, reveal, useHearts, xpPerCorrect, timeLimit, heartOnCorrect, onFinish, onExit }: Props) {
  const { state, update } = useStore();
  const [idx, setIdx] = useState(0);
  const [items, setItems] = useState<AttemptItem[]>([]);
  const [now, setNow] = useState(Date.now());
  const startRef = useRef(Date.now());
  const doneRef = useRef(false);
  const heartsOn = !!useHearts && state.settings.hearts;
  const hearts = heartsNow(state);

  const finish = (list: AttemptItem[], cut?: SessionResult['cut']) => {
    if (doneRef.current) return;
    doneRef.current = true;
    onFinish({ items: list, durationSec: Math.round((Date.now() - startRef.current) / 1000), cut });
  };

  useEffect(() => {
    if (!timeLimit) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [timeLimit]);

  const remaining = timeLimit ? Math.max(0, timeLimit - Math.floor((now - startRef.current) / 1000)) : 0;
  useEffect(() => {
    if (timeLimit && remaining === 0) finish(items, 'time');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, timeLimit]);

  const q = questions[idx];

  const answer = (ok: boolean, given: string) => {
    const list = [...items, { qid: q.id, ok, given }];
    setItems(list);
    let outOfHearts = false;
    update((s) => {
      recordAnswer(s, q, ok, given);
      if (ok) gainXp(s, xpPerCorrect);
      if (ok && heartOnCorrect) addHeart(s);
      if (!ok && heartsOn) {
        loseHeart(s);
        outOfHearts = heartsNow(s) === 0;
      }
    });
    if (outOfHearts) finish(list, 'hearts');
    else if (idx + 1 >= questions.length) finish(list);
    else setIdx(idx + 1);
  };

  if (!q) return null;
  const progress = (idx / questions.length) * 100;

  return (
    <div className="quiz">
      <div className="quiz-top">
        <button
          className="icon-btn"
          aria-label="Salir"
          onClick={() => {
            if (items.length === 0 || confirm('¿Salir? Las respuestas dadas ya se guardaron en tus estadísticas.')) {
              if (items.length > 0) finish(items, 'user');
              else onExit();
            }
          }}
        >
          ✕
        </button>
        <div className="bar" aria-label={`Progreso ${Math.round(progress)}%`}>
          <div className="bar-fill" style={{ width: `${progress}%` }} />
        </div>
        {heartsOn && <Hearts n={hearts} />}
        {timeLimit ? <span className={`timer ${remaining < 60 ? 'warn' : ''}`}>⏱ {fmt(remaining)}</span> : null}
      </div>
      <div className="quiz-sub">
        <span>{title}</span>
        <span>
          Pregunta {idx + 1} de {questions.length}
        </span>
      </div>
      <QuestionView key={`${q.id}-${idx}`} q={q} reveal={reveal} onDone={answer} />
    </div>
  );
}
