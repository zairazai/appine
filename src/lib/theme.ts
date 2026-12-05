import { useEffect } from 'react';

export type ThemePref = 'system' | 'light' | 'dark';

/** Copia en localStorage para aplicar el tema antes de cargar React (ver index.html) y evitar el destello. */
export const THEME_KEY = 'ine-academy-theme';

const META = { light: '#a3125f', dark: '#1f1b26' };

export function resolveTheme(pref: ThemePref): 'light' | 'dark' {
  if (pref !== 'system') return pref;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(pref: ThemePref) {
  const t = resolveTheme(pref);
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META[t]);
  try {
    localStorage.setItem(THEME_KEY, pref);
  } catch {
    /* sin almacenamiento: el tema se aplica igual en esta sesión */
  }
}

/** Aplica el tema elegido y, en modo «sistema», sigue los cambios del dispositivo. */
export function useTheme(pref: ThemePref) {
  useEffect(() => {
    applyTheme(pref);
    if (pref !== 'system' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const on = () => applyTheme('system');
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [pref]);
}
