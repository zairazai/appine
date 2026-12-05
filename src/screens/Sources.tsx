import { useEffect } from 'react';
import { QUESTIONS, UNITS } from '../data';
import { SOURCES } from '../data/sources';
import { go } from '../lib/router';
import { DISCLAIMER, PageHead } from '../components/Shell';
import { Rich } from '../components/Rich';

export function Sources({ focus }: { focus?: string }) {
  useEffect(() => {
    if (focus) document.getElementById(`src-${focus}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [focus]);

  const pendings = UNITS.flatMap((u) =>
    u.lessons.flatMap((l) => l.blocks.filter((b) => b.t === 'pending').map((b) => ({ u, l, text: (b as { text: string }).text }))),
  );
  const compCount = UNITS.reduce((n, u) => n + u.lessons.reduce((m, l) => m + l.blocks.filter((b) => b.t === 'comp').length, 0), 0);
  const qComp = QUESTIONS.filter((q) => q.origin !== 'pdf').length;

  return (
    <div>
      <PageHead title="📚 Fuentes y transparencia" sub="De dónde viene cada dato del curso." />
      <section className="card">
        <h3>Cómo leer el contenido</h3>
        <ul className="legend">
          <li>
            <span className="chip">Guía</span> Texto normal: contenido de la <i>Guía de estudio para aspirantes a SE y CAE 2026-2027</i> (se indica la página).
          </li>
          <li>
            <span className="chip comp">🔎 Complemento</span> Recuadros azules: datos que no están en la guía, tomados de documentos oficiales vigentes ({compCount} recuadros; {qComp} preguntas
            complementarias).
          </li>
          <li>
            <span className="chip pend">⏳ Pendiente</span> Recuadros grises: datos que no se pudieron verificar en una fuente oficial al preparar el curso.
          </li>
        </ul>
        <p className="disclaimer">{DISCLAIMER}</p>
      </section>

      <section className="card">
        <h3>Documentos consultados ({SOURCES.length})</h3>
        <ol className="sources">
          {SOURCES.map((s) => (
            <li key={s.id} id={`src-${s.id}`} className={focus === s.id ? 'focus' : ''}>
              <b>{s.title}</b>
              <div className="muted small">
                {s.institution} · {s.date}
              </div>
              {s.note && <p className="small">{s.note}</p>}
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="small break">
                {s.url}
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="card">
        <h3>⏳ Datos pendientes de verificación ({pendings.length})</h3>
        <ul className="pending-list">
          {pendings.map((p, i) => (
            <li key={i}>
              <button className="link" onClick={() => go(`/unidad/${p.u.id}/leccion/${p.l.id}`)}>
                U{p.u.id} · {p.l.title}
              </button>
              <p className="small">
                <Rich text={p.text} />
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
