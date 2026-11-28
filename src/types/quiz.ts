export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export type SpecificCategoryKey =
  | 'science'
  | 'history'
  | 'geography'
  | 'arts'
  | 'tech';

export type CategoryKey = 'all' | SpecificCategoryKey;

export type RoundDuration = 30 | 45 | 60;

export type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

export interface QuestionTranslation {
  q: string;
  options: [string, string, string, string];
  fact: string;
}

export interface QuizQuestion {
  id: string;
  category: SpecificCategoryKey;
  correctIndex: number;
  translations: Record<LangCode, QuestionTranslation>;
}

export interface ChallengePayload {
  v: 1;
  c: CategoryKey;
  d: RoundDuration;
  ids: string[];
  n: string;
  a: number;
  m: number;
  t: number;
  s: number;
  k: number;
}

export interface AnsweredItem {
  questionId: string;
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  pointsEarned: number;
  speedBonus: number;
  responseSeconds: number;
}

export interface CategoryBest {
  bestPoints: number;
  bestCorrect: number;
  fastestSeconds: number | null;
  roundsPlayed: number;
}

export type DuelOutcome = 'win' | 'loss' | 'tie' | 'solo';

export interface RoundRecord {
  id: string;
  timestamp: number;
  category: CategoryKey;
  duration: RoundDuration;
  correct: number;
  wrong: number;
  total: number;
  seconds: number;
  points: number;
  bestStreak: number;
  outcome: DuelOutcome;
  opponentName?: string;
  opponentCorrect?: number;
  opponentSeconds?: number;
}

export interface StoredProfile {
  playerName: string;
  lang: LangCode;
  soundEnabled: boolean;
  bestByCategory: Partial<Record<CategoryKey, CategoryBest>>;
  maxStreakEver: number;
  history: RoundRecord[];
  notes: string;
}
