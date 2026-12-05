import type { Question, Unit } from './types';
import { UNITS_1 } from './units1';
import { UNITS_2 } from './units2';
import { UNITS_3 } from './units3';
import { UNITS_4 } from './units4';
import { QUESTIONS_1 } from './questions1';
import { QUESTIONS_2 } from './questions2';
import { QUESTIONS_3 } from './questions3';

export const UNITS: Unit[] = [...UNITS_1, ...UNITS_2, ...UNITS_3, ...UNITS_4];
export const QUESTIONS: Question[] = [...QUESTIONS_1, ...QUESTIONS_2, ...QUESTIONS_3];

export const unitById = (id: number) => UNITS.find((u) => u.id === id);
export const questionById = new Map(QUESTIONS.map((q) => [q.id, q]));
export const questionsOfUnit = (id: number) => QUESTIONS.filter((q) => q.unit === id);
export const questionsOfTopic = (unit: number, topic: string) =>
  QUESTIONS.filter((q) => q.unit === unit && q.topic === topic);
export const lessonCount = UNITS.reduce((s, u) => s + u.lessons.length, 0);
