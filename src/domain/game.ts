import { gapFillTasks, sortingWords, wordFamilyTasks } from '../data/tasks';
import type { GameSession, PartOfSpeech, ProfileLevel, SessionAnswer, SessionDraft, TrainerType } from './types';

export const trainerLabels: Record<TrainerType, string> = {
  'gap-fill': 'Собери форму',
  'word-family': 'Семейство слов',
  sorting: 'Распредели заряд',
};

export const partLabels: Record<PartOfSpeech, string> = {
  noun: 'Nouns', verb: 'Verbs', adjective: 'Adjectives', adverb: 'Adverbs',
};

export const profileLevels: ProfileLevel[] = [
  [0, 'Контакт', 'Простая рамка и первый контакт'], [5, 'Стальной контур', 'Стальная окантовка'],
  [10, 'Серебряная цепь', 'Серебряная рамка'], [15, 'Живой провод', 'Голубой импульс'],
  [20, 'Золотой разъём', 'Золотые контакты'], [25, 'Золотая шина', 'Золотая окантовка'],
  [30, 'Контур имени', 'Светящаяся надпись'], [35, 'Заряженное имя', 'Блик на буквах'],
  [40, 'Микросхема', 'Дорожки платы'], [45, 'Энергетическое ядро', 'Пульсирующее ядро'],
  [50, 'Плазменная рамка', 'Сине-фиолетовый контур'], [55, 'Орбитальные искры', 'Декоративные частицы'],
  [60, 'Двойной контур', 'Вторая рамка'], [65, 'Кристальные контакты', 'Кристаллы в углах'],
  [70, 'Силовое поле', 'Защитное поле'], [75, 'Реактор', 'Кольцо реактора'],
  [80, 'Мастер цепей', 'Знак молнии'], [85, 'Электрическая корона', 'Корона из дорожек'],
  [90, 'Радужный импульс', 'Многоцветный заряд'], [95, 'Сверхпроводник', 'Волна света'],
  [100, 'Архитектор сети', 'Уникальная бело-золотая эмблема'],
].map(([threshold, name, description]) => ({ threshold: Number(threshold), name: String(name), description: String(description) }));

export function getProfileLevel(diamonds: number) {
  return [...profileLevels].reverse().find((level) => diamonds >= level.threshold) ?? profileLevels[0];
}

export function getNextProfileLevel(diamonds: number) {
  return profileLevels.find((level) => level.threshold > diamonds) ?? null;
}

export function calculateReward(percentage: number): 1 | 2 | 3 {
  if (percentage === 100) return 3;
  if (percentage >= 75) return 2;
  return 1;
}

export function shuffle<T>(values: T[]): T[] {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function choose<T extends { id: string }>(items: T[], count: number, recent: string[]): T[] {
  const fresh = shuffle(items.filter((item) => !recent.includes(item.id)));
  const fallback = shuffle(items.filter((item) => recent.includes(item.id)));
  return [...fresh, ...fallback].slice(0, count);
}

export function createDraft(profileId: string, trainerType: TrainerType, recent: string[]): SessionDraft {
  let taskIds: string[];
  if (trainerType === 'gap-fill') taskIds = choose(gapFillTasks, 5, recent).map((task) => task.id);
  else if (trainerType === 'word-family') taskIds = choose(wordFamilyTasks, 3, recent).map((task) => task.id);
  else {
    taskIds = (['noun', 'verb', 'adjective', 'adverb'] as PartOfSpeech[])
      .flatMap((part) => choose(sortingWords.filter((word) => word.partOfSpeech === part), 3, recent))
      .map((word) => word.id);
    taskIds = shuffle(taskIds);
  }
  const now = new Date().toISOString();
  return { id: crypto.randomUUID(), profileId, trainerType, startedAt: now, updatedAt: now, taskIds, answers: {} };
}

const normalize = (value: string) => value.trim().toLowerCase();

export function getRequiredAnswerCount(draft: SessionDraft): number {
  if (draft.trainerType === 'word-family') {
    return draft.taskIds.reduce((sum, id) => sum + (wordFamilyTasks.find((task) => task.id === id)?.sentences.length ?? 0), 0);
  }
  return draft.taskIds.length;
}

export function buildSessionAnswers(draft: SessionDraft): SessionAnswer[] {
  if (draft.trainerType === 'gap-fill') {
    return draft.taskIds.map((id) => {
      const task = gapFillTasks.find((item) => item.id === id)!;
      const answer = draft.answers[id] ?? '';
      return { itemId: id, answer, correctAnswer: task.correctAnswer, isCorrect: normalize(answer) === normalize(task.correctAnswer), prompt: `${task.before}___${task.after}` };
    });
  }
  if (draft.trainerType === 'word-family') {
    return draft.taskIds.flatMap((id) => {
      const task = wordFamilyTasks.find((item) => item.id === id)!;
      return task.sentences.map((sentence) => {
        const answer = draft.answers[sentence.id] ?? '';
        return { itemId: sentence.id, answer, correctAnswer: sentence.correctAnswer, isCorrect: normalize(answer) === normalize(sentence.correctAnswer), prompt: `${sentence.before}___${sentence.after}` };
      });
    });
  }
  return draft.taskIds.map((id) => {
    const word = sortingWords.find((item) => item.id === id)!;
    const answer = draft.answers[id] ?? '';
    return { itemId: id, answer, correctAnswer: word.partOfSpeech, isCorrect: answer === word.partOfSpeech, prompt: word.word };
  });
}

export function completeDraft(draft: SessionDraft): GameSession {
  const answers = buildSessionAnswers(draft);
  const correctCount = answers.filter((answer) => answer.isCorrect).length;
  const percentage = Math.round((correctCount / answers.length) * 100);
  return {
    id: draft.id, profileId: draft.profileId, trainerType: draft.trainerType,
    startedAt: draft.startedAt, completedAt: new Date().toISOString(), taskIds: draft.taskIds,
    answers, correctCount, totalCount: answers.length, percentage,
    diamondsAwarded: calculateReward(percentage), rewardClaimed: true,
  };
}
