/** Origen del contenido: guía oficial (PDF), complemento verificado o dato pendiente. */
export type Origin = 'pdf' | 'comp' | 'pendiente';

export type Block =
  | { t: 'p'; text: string }
  | { t: 'def'; term: string; text: string }
  | { t: 'list'; title?: string; items: string[]; ordered?: boolean }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { t: 'important'; text: string }
  | { t: 'example'; title?: string; text: string }
  | { t: 'compare'; a: { title: string; items: string[] }; b: { title: string; items: string[] } }
  | { t: 'comp'; text: string; sources: string[] }
  | { t: 'pending'; text: string };

export interface Lesson {
  id: string;
  title: string;
  /** Páginas de la guía (si aplica). */
  pages?: string;
  blocks: Block[];
}

export interface Flashcard {
  q: string;
  a: string;
}

export interface Unit {
  id: number;
  title: string;
  short: string;
  icon: string;
  color: string;
  intro: {
    learn: string;
    objectives: string[];
    concepts: string[];
    importance: string;
  };
  lessons: Lesson[];
  flashcards: Flashcard[];
  review: { summary: string[]; errors: string[] };
}

interface QBase {
  id: string;
  unit: number;
  /** Tema (se usa para detectar temas débiles). */
  topic: string;
  /** 1 básico (conceptos), 2 intermedio (comprensión), 3 avanzado (aplicación). */
  level: 1 | 2 | 3;
  origin: Origin;
  explain: string;
}

export type Question =
  | (QBase & { type: 'mc'; prompt: string; options: string[]; answer: number })
  | (QBase & { type: 'case'; scenario: string; prompt: string; options: string[]; answer: number })
  | (QBase & { type: 'tf'; prompt: string; answer: boolean })
  | (QBase & { type: 'multi'; prompt: string; options: string[]; answers: number[] })
  | (QBase & { type: 'fill'; prompt: string; options: string[]; answer: number })
  | (QBase & { type: 'match'; prompt: string; pairs: [string, string][] })
  | (QBase & { type: 'order'; prompt: string; items: string[] });

export interface Source {
  id: string;
  title: string;
  institution: string;
  date: string;
  url: string;
  note?: string;
}
