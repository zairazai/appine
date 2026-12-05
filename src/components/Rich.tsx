import { richParts } from '../lib/util';

/** Texto con **negritas** sin usar HTML crudo. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {richParts(text).map((p, i) => (p.b ? <strong key={i}>{p.s}</strong> : <span key={i}>{p.s}</span>))}
    </>
  );
}
