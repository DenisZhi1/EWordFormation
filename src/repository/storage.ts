import type { PersistedState } from '../domain/types';

export const STORAGE_KEY = 'wordFormation:v1';

export const emptyState: PersistedState = {
  schemaVersion: 1,
  activeProfileId: null,
  settings: { soundEnabled: true, reducedMotionOverride: null },
  profiles: [], sessions: [], drafts: [],
};

export function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (parsed.schemaVersion !== 1 || !Array.isArray(parsed.profiles) || !Array.isArray(parsed.sessions)) return emptyState;
    return {
      ...emptyState,
      ...parsed,
      settings: { ...emptyState.settings, ...parsed.settings },
      drafts: Array.isArray(parsed.drafts) ? parsed.drafts : [],
    };
  } catch {
    return emptyState;
  }
}

export function saveState(state: PersistedState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
