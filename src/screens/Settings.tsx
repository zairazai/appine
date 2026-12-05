import { useRef, useState } from 'react';
import { useStore } from '../lib/store';
import { initialState, normalizeState } from '../lib/state';
import { dayKey } from '../lib/util';
import { go } from '../lib/router';
import { DISCLAIMER, PageHead } from '../components/Shell';

export function Settings() {
  const { state, update, replace, notify } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const set = <K extends keyof typeof state.settings>(k: K, v: (typeof state.settings)[K]) =>
    update((s) => {
      s.settings[k] = v;
    });

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `ine-academy-respaldo-${dayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const importData = async (f: File) => {
    try {
      const data = JSON.parse(await f.text());
      if (data?.v !== 1 || typeof data.xp !== 'number') throw new Error('formato');
      replace(normalizeState(data));
      setMsg('Respaldo importado correctamente.');
      notify({ icon: '📥', title: 'Progreso restaurado' });
    } catch {
      setMsg('El archivo no es un respaldo válido de INE Academy.');
    }
  };

  return (
    <div>
      <PageHead title="⚙️ Ajustes" onBack={() => go('/')} />
      <section className="card">
        <h3>Apariencia</h3>
        <div className="seg" role="radiogroup" aria-label="Tema de color">
          {(
            [
              ['system', '🖥️ Sistema'],
              ['light', '☀️ Claro'],
              ['dark', '🌙 Oscuro'],
            ] as const
          ).map(([v, label]) => (
            <button key={v} role="radio" aria-checked={state.settings.theme === v} className={state.settings.theme === v ? 'on' : ''} onClick={() => set('theme', v)}>
              {label}
            </button>
          ))}
        </div>
        <p className="small muted">«Sistema» sigue el modo claro u oscuro de tu teléfono o computadora.</p>
      </section>
      <section className="card">
        <h3>Estudio</h3>
        <label className="switch-row">
          <input type="checkbox" checked={state.settings.freeMode} onChange={(e) => set('freeMode', e.target.checked)} />
          <span>
            <b>Modo libre</b>: abre todas las unidades sin aprobar los exámenes anteriores (útil si el examen está cerca).
          </span>
        </label>
        <label className="switch-row">
          <input type="checkbox" checked={state.settings.hearts} onChange={(e) => set('hearts', e.target.checked)} />
          <span>
            <b>Corazones</b>: pierdes uno por error en ejercicios y repaso; se recupera uno cada 30 minutos o al corregir tus errores. Las lecciones, tarjetas y exámenes nunca se
            bloquean.
          </span>
        </label>
        <label className="field">
          Meta diaria de XP
          <select value={state.settings.dailyGoal} onChange={(e) => set('dailyGoal', Number(e.target.value))}>
            {[20, 50, 100, 150, 250].map((g) => (
              <option key={g} value={g}>
                {g} XP
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Preguntas por examen de unidad
          <select value={state.settings.examSize} onChange={(e) => set('examSize', Number(e.target.value))}>
            {[5, 10, 12].map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="card">
        <h3>Tu progreso</h3>
        <p className="small muted">Se guarda sólo en este dispositivo (IndexedDB del navegador). Para pasarlo a otro equipo, exporta un respaldo e impórtalo allá.</p>
        <div className="actions">
          <button className="btn ghost" onClick={exportData}>
            📤 Exportar respaldo
          </button>
          <button className="btn ghost" onClick={() => fileRef.current?.click()}>
            📥 Importar respaldo
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) importData(f);
              e.target.value = '';
            }}
          />
          <button
            className="btn bad"
            onClick={() => {
              if (confirm('¿Borrar todo tu progreso? Esta acción no se puede deshacer.')) {
                replace(initialState());
                setMsg('Progreso reiniciado.');
              }
            }}
          >
            🗑️ Reiniciar progreso
          </button>
        </div>
        {msg && <p className="note">{msg}</p>}
      </section>

      <section className="card">
        <h3>Instalar la app</h3>
        <p className="small">
          En Android (Chrome): menú ⋮ → <b>Instalar aplicación</b> o <b>Agregar a la pantalla principal</b>. En iPhone (Safari): botón Compartir → <b>Agregar a inicio</b>. Una vez
          instalada funciona sin conexión.
        </p>
      </section>

      <section className="card">
        <h3>Acerca de</h3>
        <p className="small">{DISCLAIMER}</p>
        <button className="btn ghost" onClick={() => go('/fuentes')}>
          Ver fuentes
        </button>
      </section>
    </div>
  );
}
