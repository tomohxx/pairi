import type { HistoryEntry } from "./types";

type Listener = () => void;
const listeners = new Set<Listener>();

export const getSnapshot = () => window.sessionStorage.getItem("historyStore");

export const subscribe = (listener: Listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const addHistoryEntry = (entry: HistoryEntry) => {
  const snapshot = getSnapshot();
  const history: HistoryEntry[] = snapshot ? JSON.parse(snapshot) : [];

  window.sessionStorage.setItem("historyStore", JSON.stringify([...history, entry]));
  listeners.forEach((listener) => listener());
};
