'use client';

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';

// ── Types ──────────────────────────────────────────────────────
interface SavedState {
  savedIds: Set<string>;
}

type SavedAction =
  | { type: 'TOGGLE'; id: string }
  | { type: 'HYDRATE'; ids: string[] };

interface SavedContextValue {
  savedIds: Set<string>;
  isSaved: (id: string) => boolean;
  toggle: (id: string) => void;
}

// ── Constants ──────────────────────────────────────────────────
const STORAGE_KEY = 'yomoo_saved_ids';

// ── Reducer ────────────────────────────────────────────────────
function savedReducer(state: SavedState, action: SavedAction): SavedState {
  switch (action.type) {
    case 'HYDRATE':
      return { savedIds: new Set(action.ids) };
    case 'TOGGLE': {
      const next = new Set(state.savedIds);
      if (next.has(action.id)) {
        next.delete(action.id);
      } else {
        next.add(action.id);
      }
      return { savedIds: next };
    }
    default:
      return state;
  }
}

// ── Context ────────────────────────────────────────────────────
const SavedContext = createContext<SavedContextValue | null>(null);

// ── Provider ───────────────────────────────────────────────────
export function SavedProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(savedReducer, { savedIds: new Set<string>() });

  // Hydrate from localStorage on mount — delayed to avoid SSR mismatch
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const ids: string[] = JSON.parse(raw);
        dispatch({ type: 'HYDRATE', ids });
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Persist to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.savedIds]));
    } catch {
      // Ignore write errors (e.g., private browsing quota)
    }
  }, [state.savedIds]);

  const isSaved = useCallback((id: string) => state.savedIds.has(id), [state.savedIds]);
  const toggle = useCallback((id: string) => dispatch({ type: 'TOGGLE', id }), []);

  return (
    <SavedContext.Provider value={{ savedIds: state.savedIds, isSaved, toggle }}>
      {children}
    </SavedContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────────
export function useSaved(): SavedContextValue {
  const ctx = useContext(SavedContext);
  if (!ctx) {
    throw new Error('useSaved must be used within <SavedProvider>');
  }
  return ctx;
}
