import { useEffect, useMemo, useSyncExternalStore } from "react";
import { addHistoryEntry, clearInvalidHistory, getSnapshot, parseHistory, subscribe } from "../lib/historyStore";

export function useHistory() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot);
  const parsed = useMemo(() => parseHistory(snapshot), [snapshot]);

  useEffect(() => {
    if (!parsed.success) clearInvalidHistory(snapshot, parsed.error);
  }, [parsed, snapshot]);

  return [parsed.success ? parsed.data : [], addHistoryEntry] as const;
}
