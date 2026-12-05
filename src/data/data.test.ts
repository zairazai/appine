import { describe, expect, it } from 'vitest';
import { QUESTIONS, UNITS } from './index';
import { SOURCES } from './sources';

describe('contenido del curso', () => {
  it('tiene 13 unidades con ids consecutivos', () => {
    expect(UNITS.map((u) => u.id)).toEqual(Array.from({ length: 13 }, (_, i) => i + 1));
  });

  it('cada unidad tiene intro, lecciones, flashcards y repaso', () => {
    for (const u of UNITS) {
      expect(u.lessons.length, `unidad ${u.id}`).toBeGreaterThan(0);
      expect(u.flashcards.length, `unidad ${u.id}`).toBeGreaterThanOrEqual(8);
      expect(u.review.summary.length).toBeGreaterThan(0);
      expect(u.review.errors.length).toBeGreaterThan(0);
      expect(u.intro.objectives.length).toBeGreaterThan(0);
    }
  });

  it('las fuentes citadas existen', () => {
    const ids = new Set(SOURCES.map((s) => s.id));
    for (const u of UNITS)
      for (const l of u.lessons)
        for (const b of l.blocks) if (b.t === 'comp') for (const s of b.sources) expect(ids.has(s), s).toBe(true);
  });
});

describe('banco de preguntas', () => {
  it('ids únicos', () => {
    const ids = QUESTIONS.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('al menos 12 preguntas por unidad y de los tres niveles en total', () => {
    for (const u of UNITS) expect(QUESTIONS.filter((q) => q.unit === u.id).length, `unidad ${u.id}`).toBeGreaterThanOrEqual(12);
    for (const l of [1, 2, 3]) expect(QUESTIONS.some((q) => q.level === l)).toBe(true);
  });

  it('cada tema corresponde a una lección de su unidad', () => {
    for (const q of QUESTIONS) {
      const u = UNITS.find((x) => x.id === q.unit)!;
      expect(u.lessons.map((l) => l.title), `${q.id}: ${q.topic}`).toContain(q.topic);
    }
  });

  it('estructura válida por tipo', () => {
    for (const q of QUESTIONS) {
      expect(q.explain.length, q.id).toBeGreaterThan(5);
      switch (q.type) {
        case 'mc':
        case 'case':
        case 'fill':
          expect(q.options.length, q.id).toBeGreaterThanOrEqual(3);
          expect(new Set(q.options).size, q.id).toBe(q.options.length);
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(q.options.length);
          if (q.type === 'fill') expect(q.prompt, q.id).toContain('___');
          break;
        case 'multi':
          expect(q.answers.length, q.id).toBeGreaterThan(0);
          expect(q.answers.length, q.id).toBeLessThan(q.options.length);
          expect(new Set(q.options).size, q.id).toBe(q.options.length);
          break;
        case 'match':
          expect(q.pairs.length, q.id).toBeGreaterThanOrEqual(2);
          expect(new Set(q.pairs.map((p) => p[0])).size, q.id).toBe(q.pairs.length);
          break;
        case 'order':
          expect(q.items.length, q.id).toBeGreaterThanOrEqual(3);
          expect(new Set(q.items).size, q.id).toBe(q.items.length);
          break;
        case 'tf':
          expect(typeof q.answer).toBe('boolean');
      }
    }
  });
});
