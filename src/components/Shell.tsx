import type { ReactNode } from 'react';
import { useStore } from '../lib/store';
import { currentStreak, heartsNow } from '../lib/state';
import { go } from '../lib/router';
import { Hearts } from './Hearts';

export function Logo({ size = 32 }: { size?: number }) {
  // Ícono propio (urna con palomita); no reproduce logotipos oficiales.
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#a3125f" />
      <rect x="14" y="30" width="36" height="22" rx="4" fill="#fff" />
      <rect x="24" y="27" width="16" height="4" rx="2" fill="#5b2c83" />
      <path d="M22 18 l7 7 l13 -14" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 41 h16" stroke="#a3125f" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const NAV = [
  { path: '/', icon: '🏠', label: 'Inicio', match: [''] },
  { path: '/ruta', icon: '🗺️', label: 'Ruta', match: ['ruta', 'unidad'] },
  { path: '/practicar', icon: '🎯', label: 'Practicar', match: ['practicar', 'repaso', 'errores'] },
  { path: '/simulador', icon: '📝', label: 'Simulador', match: ['simulador'] },
  { path: '/estadisticas', icon: '📊', label: 'Progreso', match: ['estadisticas', 'insignias'] },
];

export function Shell({ route, children, bare }: { route: string[]; children: ReactNode; bare?: boolean }) {
  const { state, toasts, saveError } = useStore();
  const streak = currentStreak(state);
  const top = route[0] ?? '';
  return (
    <div className="app">
      {!bare && (
        <header className="topbar">
          <button className="brand" onClick={() => go('/')} aria-label="Ir al inicio">
            <Logo size={30} />
            <span>INE Academy</span>
          </button>
          <div className="top-stats">
            <span className="pill" title="Racha de días">
              🔥 {streak}
            </span>
            <span className="pill" title="Puntos de experiencia">
              ⚡ {state.xp}
            </span>
            {state.settings.hearts && <Hearts n={heartsNow(state)} />}
            <button className="icon-btn" aria-label="Ajustes" onClick={() => go('/ajustes')}>
              ⚙️
            </button>
          </div>
        </header>
      )}
      {saveError && <div className="save-error">No se pudo guardar en este navegador (¿modo incógnito?). Tu progreso podría perderse al cerrar.</div>}
      <main className={bare ? 'main bare' : 'main'}>{children}</main>
      {!bare && (
        <nav className="bottomnav" aria-label="Navegación principal">
          {NAV.map((n) => (
            <button key={n.path} className={n.match.includes(top) ? 'on' : ''} onClick={() => go(n.path)}>
              <span className="nav-ic">{n.icon}</span>
              <span>{n.label}</span>
            </button>
          ))}
        </nav>
      )}
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            <span className="toast-ic">{t.icon}</span>
            <div>
              <b>{t.title}</b>
              {t.text && <div>{t.text}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProgressBar({ value, color }: { value: number; color?: string }) {
  return (
    <div className="bar" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="bar-fill" style={{ width: `${value}%`, background: color }} />
    </div>
  );
}

export function PageHead({ title, sub, onBack }: { title: string; sub?: string; onBack?: () => void }) {
  return (
    <div className="page-head">
      {onBack && (
        <button className="icon-btn" aria-label="Regresar" onClick={onBack}>
          ←
        </button>
      )}
      <div>
        <h1>{title}</h1>
        {sub && <p className="sub">{sub}</p>}
      </div>
    </div>
  );
}

export const DISCLAIMER =
  'App de estudio no oficial, sin relación con el INE. Las preguntas son de práctica, elaboradas a partir de la guía de estudio y de fuentes públicas; no son las preguntas reales del examen.';
