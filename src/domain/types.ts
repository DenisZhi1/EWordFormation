export type TrainerType = 'gap-fill' | 'word-family' | 'sorting';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type PartOfSpeech = 'noun' | 'verb' | 'adjective' | 'adverb';

export interface GapFillTask {
  id: string;
  before: string;
  after: string;
  baseWord: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: Difficulty;
}

export interface FamilySentence {
  id: string;
  before: string;
  after: string;
  correctAnswer: string;
}

export interface WordFamilyTask {
  id: string;
  forms: string[];
  sentences: FamilySentence[];
  difficulty: Difficulty;
}

export interface SortingWord {
  id: string;
  word: string;
  partOfSpeech: PartOfSpeech;
  difficulty: Difficulty;
}

export interface StudentProfile {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  lastActiveAt: string;
  diamonds: number;
  recentTaskIds: Record<TrainerType, string[]>;
}

export interface SessionAnswer {
  itemId: string;
  answer: string;
  correctAnswer: string;
  isCorrect: boolean;
  prompt: string;
}

export interface GameSession {
  id: string;
  profileId: string;
  trainerType: TrainerType;
  startedAt: string;
  completedAt: string;
  taskIds: string[];
  answers: SessionAnswer[];
  correctCount: number;
  totalCount: number;
  percentage: number;
  diamondsAwarded: 1 | 2 | 3;
  rewardClaimed: true;
}

export interface SessionDraft {
  id: string;
  profileId: string;
  trainerType: TrainerType;
  startedAt: string;
  updatedAt: string;
  taskIds: string[];
  answers: Record<string, string>;
}

export interface AppSettings {
  soundEnabled: boolean;
  reducedMotionOverride: boolean | null;
}

export interface PersistedState {
  schemaVersion: 1;
  activeProfileId: string | null;
  settings: AppSettings;
  profiles: StudentProfile[];
  sessions: GameSession[];
  drafts: SessionDraft[];
}

export interface ProfileLevel {
  threshold: number;
  name: string;
  description: string;
}
