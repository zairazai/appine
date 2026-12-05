import { dayKey } from './util';

/**
 * Repetición espaciada tipo Leitner.
 * Caja 0 = repasar hoy; cada acierto sube una caja y aleja el siguiente repaso;
 * un error regresa la tarjeta a la caja 0.
 */
export const INTERVALS = [0, 1, 2, 4, 7, 15, 30];

export interface SrsItem {
  box: number;
  due: string;
}

export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

export function nextReview(item: SrsItem | undefined, ok: boolean, today = dayKey()): SrsItem {
  const box = ok ? Math.min((item?.box ?? 0) + 1, INTERVALS.length - 1) : 0;
  return { box, due: addDays(today, INTERVALS[box]) };
}

export function isDue(item: SrsItem | undefined, today = dayKey()): boolean {
  return !!item && item.due <= today;
}
