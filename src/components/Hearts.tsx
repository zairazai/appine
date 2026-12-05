import { MAX_HEARTS } from '../lib/state';

export function Hearts({ n }: { n: number }) {
  return (
    <span className="hearts" aria-label={`${n} de ${MAX_HEARTS} corazones`}>
      {Array.from({ length: MAX_HEARTS }, (_, i) => (
        <span key={i} className={i < n ? 'heart on' : 'heart'}>
          ♥
        </span>
      ))}
    </span>
  );
}
