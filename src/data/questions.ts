import type {CategoryKey, QuizQuestion} from '../types/quiz';
import {ARTS_QUESTIONS} from './questionsArts';
import {GEOGRAPHY_QUESTIONS} from './questionsGeography';
import {HISTORY_QUESTIONS} from './questionsHistory';
import {SCIENCE_QUESTIONS} from './questionsScience';
import {TECH_QUESTIONS} from './questionsTech';

export const ALL_QUESTIONS: QuizQuestion[] = [
  ...SCIENCE_QUESTIONS,
  ...HISTORY_QUESTIONS,
  ...GEOGRAPHY_QUESTIONS,
  ...ARTS_QUESTIONS,
  ...TECH_QUESTIONS,
];

export const QUESTION_MAP: Record<string, QuizQuestion> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q]),
);

export const ROUND_QUESTION_COUNT = 10;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickRoundQuestions(category: CategoryKey, exactIds?: string[]): QuizQuestion[] {
  if (exactIds && exactIds.length > 0) {
    const resolved = exactIds
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is QuizQuestion => Boolean(q));
    if (resolved.length > 0) {
      return resolved;
    }
  }

  if (category === 'all') {
    const buckets = [
      shuffleArray(SCIENCE_QUESTIONS).slice(0, 2),
      shuffleArray(HISTORY_QUESTIONS).slice(0, 2),
      shuffleArray(GEOGRAPHY_QUESTIONS).slice(0, 2),
      shuffleArray(ARTS_QUESTIONS).slice(0, 2),
      shuffleArray(TECH_QUESTIONS).slice(0, 2),
    ];
    return shuffleArray(buckets.flat());
  }

  const pool = ALL_QUESTIONS.filter((q) => q.category === category);
  return shuffleArray(pool).slice(0, ROUND_QUESTION_COUNT);
}
