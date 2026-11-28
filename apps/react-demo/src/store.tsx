import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
  type ReactNode,
} from 'react';
import { get, set } from 'idb-keyval';
import { isBoard, reducer, seed, type Action, type Board } from './board';

export const STORAGE_KEY = 'pf-kanban-board';
type Persist = 'loading' | 'saved' | 'unavailable';

const Ctx = createContext<{
  board: Board;
  dispatch: (a: Action) => void;
  lastAction: Action | null;
  persist: Persist;
} | null>(null);

export function BoardProvider({ children }: { children: ReactNode }) {
  const [board, rawDispatch] = useReducer(reducer, undefined, seed);
  const [lastAction, setLastAction] = useState<Action | null>(null);
  const [persist, setPersist] = useState<Persist>('loading');

  const dispatch = useCallback((a: Action) => {
    setLastAction(a);
    rawDispatch(a);
  }, []);

  useEffect(() => {
    get(STORAGE_KEY)
      .then((saved) => {
        if (isBoard(saved)) rawDispatch({ type: 'load', board: saved });
        setPersist('saved');
      })
      .catch(() => setPersist('unavailable')); // private mode / blocked storage: memory only
  }, []);

  useEffect(() => {
    if (persist !== 'saved') return;
    set(STORAGE_KEY, board).catch(() => setPersist('unavailable'));
  }, [board, persist]);

  return <Ctx.Provider value={{ board, dispatch, lastAction, persist }}>{children}</Ctx.Provider>;
}

export function useBoard() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useBoard must be used inside <BoardProvider>');
  return ctx;
}
