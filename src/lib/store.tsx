import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { get, set } from 'idb-keyval';
import { initialState, normalizeState, type AppState } from './state';
import { awardBadges, type Badge } from './badges';

const KEY = 'ine-academy-state-v1';

export interface Toast {
  id: number;
  icon: string;
  title: string;
  text?: string;
}

interface Ctx {
  state: AppState;
  /** Aplica cambios sobre una copia del estado, otorga insignias y guarda en IndexedDB. */
  update: (fn: (draft: AppState) => void) => void;
  replace: (next: AppState) => void;
  toasts: Toast[];
  notify: (t: Omit<Toast, 'id'>) => void;
  saveError: boolean;
}

const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [saveError, setSaveError] = useState(false);
  const ref = useRef<AppState | null>(null);
  const toastId = useRef(0);

  useEffect(() => {
    get(KEY)
      .then((raw) => normalizeState(raw))
      .catch(() => {
        setSaveError(true);
        return initialState();
      })
      .then((s) => {
        ref.current = s;
        setState(s);
      });
    // Pide almacenamiento persistente para que el navegador no borre el progreso.
    navigator.storage?.persist?.().catch(() => undefined);
  }, []);

  const notify = useCallback((t: Omit<Toast, 'id'>) => {
    const id = ++toastId.current;
    setToasts((xs) => [...xs, { ...t, id }]);
    setTimeout(() => setToasts((xs) => xs.filter((x) => x.id !== id)), 3800);
  }, []);

  const persist = useCallback((s: AppState) => {
    set(KEY, s).then(
      () => setSaveError(false),
      () => setSaveError(true),
    );
  }, []);

  const update = useCallback(
    (fn: (draft: AppState) => void) => {
      if (!ref.current) return;
      const draft = structuredClone(ref.current);
      fn(draft);
      const earned: Badge[] = awardBadges(draft);
      ref.current = draft;
      setState(draft);
      persist(draft);
      earned.forEach((b) => notify({ icon: b.icon, title: `¡Insignia: ${b.name}!`, text: b.desc }));
    },
    [notify, persist],
  );

  const replace = useCallback(
    (next: AppState) => {
      ref.current = next;
      setState(next);
      persist(next);
    },
    [persist],
  );

  if (!state) return <div className="splash">Cargando tu progreso…</div>;
  return <StoreCtx.Provider value={{ state, update, replace, toasts, notify, saveError }}>{children}</StoreCtx.Provider>;
}

export function useStore(): Ctx {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('StoreProvider ausente');
  return c;
}
