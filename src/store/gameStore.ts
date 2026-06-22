import { create } from 'zustand';
import { completeDraft, createDraft } from '../domain/game';
import type { GameSession, PersistedState, SessionDraft, StudentProfile, TrainerType } from '../domain/types';
import { emptyState, loadState, saveState } from '../repository/storage';

interface GameStore extends PersistedState {
  storageError: string | null;
  createProfile(name: string): string;
  selectProfile(id: string): void;
  renameProfile(id: string, name: string): void;
  deleteProfile(id: string): void;
  toggleSound(): void;
  startSession(type: TrainerType): SessionDraft | null;
  setAnswer(draftId: string, itemId: string, answer: string): void;
  finishSession(draftId: string): GameSession | null;
  clearStorageError(): void;
}

const persistable = (state: GameStore): PersistedState => ({
  schemaVersion: 1,
  activeProfileId: state.activeProfileId,
  settings: state.settings,
  profiles: state.profiles,
  sessions: state.sessions,
  drafts: state.drafts,
});

function commit(set: (fn: (state: GameStore) => Partial<GameStore>) => void, fn: (state: GameStore) => Partial<GameStore>) {
  set((state) => {
    const patch = fn(state);
    const next = { ...state, ...patch } as GameStore;
    try {
      saveState(persistable(next));
      return { ...patch, storageError: null };
    } catch {
      return { storageError: 'Не удалось сохранить данные. Проверьте доступное место в браузере.' };
    }
  });
}

const initial = typeof window === 'undefined' ? emptyState : loadState();

export const useGameStore = create<GameStore>((set, get) => ({
  ...initial,
  storageError: null,
  createProfile(name) {
    const now = new Date().toISOString();
    const profile: StudentProfile = {
      id: crypto.randomUUID(), name: name.trim(), createdAt: now, updatedAt: now, lastActiveAt: now, diamonds: 0,
      recentTaskIds: { 'gap-fill': [], 'word-family': [], sorting: [] },
    };
    commit(set, (state) => ({ profiles: [...state.profiles, profile], activeProfileId: profile.id }));
    return profile.id;
  },
  selectProfile(id) {
    commit(set, (state) => ({ activeProfileId: id, profiles: state.profiles.map((p) => p.id === id ? { ...p, lastActiveAt: new Date().toISOString() } : p) }));
  },
  renameProfile(id, name) {
    commit(set, (state) => ({ profiles: state.profiles.map((p) => p.id === id ? { ...p, name: name.trim(), updatedAt: new Date().toISOString() } : p) }));
  },
  deleteProfile(id) {
    commit(set, (state) => ({
      profiles: state.profiles.filter((p) => p.id !== id),
      sessions: state.sessions.filter((s) => s.profileId !== id),
      drafts: state.drafts.filter((d) => d.profileId !== id),
      activeProfileId: state.activeProfileId === id ? null : state.activeProfileId,
    }));
  },
  toggleSound() { commit(set, (state) => ({ settings: { ...state.settings, soundEnabled: !state.settings.soundEnabled } })); },
  startSession(type) {
    const state = get();
    const profile = state.profiles.find((p) => p.id === state.activeProfileId);
    if (!profile) return null;
    const existing = state.drafts.find((d) => d.profileId === profile.id && d.trainerType === type);
    if (existing) return existing;
    const draft = createDraft(profile.id, type, profile.recentTaskIds[type] ?? []);
    commit(set, (current) => ({ drafts: [...current.drafts, draft] }));
    return draft;
  },
  setAnswer(draftId, itemId, answer) {
    commit(set, (state) => ({ drafts: state.drafts.map((draft) => draft.id === draftId ? { ...draft, answers: { ...draft.answers, [itemId]: answer }, updatedAt: new Date().toISOString() } : draft) }));
  },
  finishSession(draftId) {
    const state = get();
    if (state.sessions.some((session) => session.id === draftId)) return state.sessions.find((session) => session.id === draftId) ?? null;
    const draft = state.drafts.find((item) => item.id === draftId);
    if (!draft) return null;
    const profile = state.profiles.find((item) => item.id === draft.profileId);
    if (!profile) return null;
    const session = completeDraft(draft);
    commit(set, (current) => ({
      sessions: [...current.sessions, session],
      drafts: current.drafts.filter((item) => item.id !== draftId),
      profiles: current.profiles.map((item) => item.id === profile.id ? {
        ...item,
        diamonds: item.diamonds + session.diamondsAwarded,
        updatedAt: new Date().toISOString(),
        recentTaskIds: { ...item.recentTaskIds, [draft.trainerType]: [...item.recentTaskIds[draft.trainerType], ...draft.taskIds].slice(-20) },
      } : item),
    }));
    return session;
  },
  clearStorageError() { set({ storageError: null }); },
}));
