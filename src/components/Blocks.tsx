import type { Block } from '../data/types';
import { sourceById } from '../data/sources';
import { go } from '../lib/router';
import { Rich } from './Rich';

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="blocks">
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} />
      ))}
    </div>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'p':
      return (
        <p>
          <Rich text={b.text} />
        </p>
      );
    case 'def':
      return (
        <div className="b-def">
          <div className="b-label">📌 {b.term}</div>
          <Rich text={b.text} />
        </div>
      );
    case 'list': {
      const Tag = b.ordered ? 'ol' : 'ul';
      return (
        <div className="b-list">
          {b.title && <div className="b-list-title">{b.title}</div>}
          <Tag>
            {b.items.map((it, i) => (
              <li key={i}>
                <Rich text={it} />
              </li>
            ))}
          </Tag>
        </div>
      );
    }
    case 'table':
      return (
        <div className="b-table">
          {b.caption && <div className="b-list-title">{b.caption}</div>}
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  {b.head.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} data-label={b.head[j]}>
                        <Rich text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case 'important':
      return (
        <div className="b-important">
          <div className="b-label">⚠️ Importante</div>
          <Rich text={b.text} />
        </div>
      );
    case 'example':
      return (
        <div className="b-example">
          <div className="b-label">💡 {b.title ?? 'Ejemplo'}</div>
          <Rich text={b.text} />
        </div>
      );
    case 'compare':
      return (
        <div className="b-compare">
          {[b.a, b.b].map((side, i) => (
            <div key={i} className="cmp-side">
              <div className="b-label">{side.title}</div>
              <ul>
                {side.items.map((it, j) => (
                  <li key={j}>
                    <Rich text={it} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    case 'comp':
      return (
        <div className="b-comp">
          <div className="b-label">🔎 Complemento (fuera de la guía)</div>
          <Rich text={b.text} />
          <div className="b-sources">
            Fuente:{' '}
            {b.sources.map((id, i) => {
              const s = sourceById(id);
              return (
                <span key={id}>
                  {i > 0 && '; '}
                  <button className="link" onClick={() => go(`/fuentes/${id}`)}>
                    {s ? `${s.institution.split('–')[0].trim()} – ${s.title.length > 70 ? s.title.slice(0, 70) + '…' : s.title}` : id}
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      );
    case 'pending':
      return (
        <div className="b-pending">
          <div className="b-label">⏳ Pendiente de verificación</div>
          <Rich text={b.text} />
        </div>
      );
  }
}
