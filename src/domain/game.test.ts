import { describe, expect, it } from 'vitest';
import { gapFillTasks, sortingWords, wordFamilyTasks } from '../data/tasks';
import { calculateReward, getNextProfileLevel, getProfileLevel, profileLevels, shuffle } from './game';

describe('система наград', () => {
  it.each([[0, 1], [74, 1], [75, 2], [99, 2], [100, 3]])('за %i%% выдаёт %i', (percentage, reward) => {
    expect(calculateReward(percentage)).toBe(reward);
  });
});

describe('развитие профиля', () => {
  it('переключает ступень точно на пороге', () => {
    expect(getProfileLevel(0).name).toBe('Контакт');
    expect(getProfileLevel(4).name).toBe('Контакт');
    expect(getProfileLevel(5).name).toBe('Стальной контур');
    expect(getProfileLevel(99).name).toBe('Сверхпроводник');
    expect(getProfileLevel(100).name).toBe('Архитектор сети');
    expect(getNextProfileLevel(100)).toBeNull();
  });

  it('содержит начальную ступень и 20 улучшений', () => {
    expect(profileLevels).toHaveLength(21);
    expect(profileLevels.map((level) => level.threshold)).toEqual(Array.from({ length: 21 }, (_, index) => index * 5));
  });
});

describe('библиотека заданий', () => {
  it('имеет запланированный минимальный объём', () => {
    expect(gapFillTasks.length).toBeGreaterThanOrEqual(50);
    expect(wordFamilyTasks.length).toBeGreaterThanOrEqual(20);
    expect(sortingWords.length).toBeGreaterThanOrEqual(80);
  });

  it('содержит только уникальные идентификаторы', () => {
    const ids = [...gapFillTasks, ...wordFamilyTasks, ...sortingWords].map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('включает правильный ответ в варианты заполнения', () => {
    for (const task of gapFillTasks) {
      expect(task.options).toContain(task.correctAnswer);
      expect(new Set(task.options).size).toBe(task.options.length);
    }
  });

  it('даёт по четыре уникальные формы и три предложения', () => {
    for (const task of wordFamilyTasks) {
      expect(task.forms).toHaveLength(4);
      expect(new Set(task.forms).size).toBe(4);
      expect(task.sentences).toHaveLength(3);
      task.sentences.forEach((sentence) => expect(task.forms).toContain(sentence.correctAnswer));
    }
  });

  it('содержит 20 слов каждой части речи', () => {
    for (const part of ['noun', 'verb', 'adjective', 'adverb']) {
      expect(sortingWords.filter((word) => word.partOfSpeech === part)).toHaveLength(20);
    }
  });
});

describe('перемешивание', () => {
  it('не изменяет исходный массив и сохраняет элементы', () => {
    const source = [1, 2, 3, 4];
    expect(shuffle(source).sort()).toEqual(source);
    expect(source).toEqual([1, 2, 3, 4]);
  });
});
