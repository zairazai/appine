import { UNITS } from '../data';
import { useStore } from '../lib/store';
import { isUnlocked, unitPercent } from '../lib/progress';
import { go } from '../lib/router';
import { PageHead, ProgressBar } from '../components/Shell';
import { scoreOf } from '../lib/quiz';

export function PathMap() {
  const { state, notify } = useStore();
  return (
    <div>
      <PageHead title="Ruta de aprendizaje" sub="Aprueba el examen de cada unidad (7.0 o más) para desbloquear la siguiente." />
      {!state.settings.freeMode && (
        <p className="note">
          ¿Ya dominas algunos temas? Activa el <button className="link" onClick={() => go('/ajustes')}>modo libre</button> para abrir todas las unidades.
        </p>
      )}
      <ol className="path">
        {UNITS.map((u, i) => {
          const open = isUnlocked(state, u.id);
          const p = unitPercent(state, u);
          const prog = state.units[u.id];
          const best = state.attempts
            .filter((a) => a.kind === 'unit' && a.unit === u.id)
            .reduce((m, a) => Math.max(m, scoreOf(a.correct, a.total)), -1);
          return (
            <li key={u.id} className={`path-node ${i % 2 ? 'right' : 'left'} ${open ? '' : 'locked'} ${prog?.passed ? 'done' : ''}`}>
              <button
                className="node-btn"
                style={{ ['--u' as string]: u.color }}
                onClick={() =>
                  open
                    ? go(`/unidad/${u.id}`)
                    : notify({ icon: '🔒', title: 'Unidad bloqueada', text: `Aprueba el examen de la unidad ${u.id - 1} para abrirla.` })
                }
                aria-label={`Unidad ${u.id}: ${u.title}${open ? '' : ' (bloqueada)'}`}
              >
                <span className="node-circle">{open ? (prog?.passed ? '✔' : u.icon) : '🔒'}</span>
              </button>
              <div className="node-info">
                <span className="node-num">Unidad {u.id}</span>
                <b>{u.title}</b>
                <ProgressBar value={p} color={u.color} />
                <small>
                  {p}% · {u.lessons.length} lecciones{best >= 0 ? ` · mejor examen ${best.toFixed(1)}` : ''}
                </small>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
