import { z } from "zod";
import type { HistoryEntry } from "./types";
import { fromApiTile, toApiTile } from "./winProbApi";

const apiTileSchema = z.string().regex(/^(?:(?:[1-9]|r5)[mps]|[1-7]z)$/);
const decodedTile = apiTileSchema.transform(fromApiTile);
const meldSchema = z.object({
  type: z.enum(["pon", "chi", "ankan", "minkan"]),
  tiles: z.array(decodedTile).min(3).max(4),
});
const windSchema = z.enum(["east", "south", "west", "north"]);
const completedEntrySchema = z.object({
  id: z.uuid(),
  handState: z.object({
    tiles: z.array(decodedTile).max(14),
    melds: z.array(meldSchema).max(4),
  }),
  seatWind: windSchema,
  roundWind: windSchema,
  doraIndicators: z.array(decodedTile),
  riichi: z.boolean(),
  tMax: z.int().min(1).max(18),
  useRed: z.boolean(),
  useExtra: z.boolean(),
  threePlayer: z.boolean(),
  numNukidora: z.int().min(0).max(4).optional(),
  createdAt: z.iso.datetime(),
  completedAt: z.iso.datetime(),
});

const resultSchema = z.object({
  shanten: z.int(),
  searched: z.int(),
  elapsed: z.int(),
  results: z.array(
    z.object({
      tile: apiTileSchema,
      tenpaiProb: z.array(z.number()).length(19),
      goodWaitTenpaiProb: z.array(z.number()).length(19),
      winningProb: z.array(z.number()).length(19),
      expectedScore: z.array(z.number()).length(19),
    }),
  ),
});

const historySchema = z.array(
  z.discriminatedUnion("status", [
    completedEntrySchema.extend({ status: z.literal("success"), result: resultSchema }),
    completedEntrySchema.extend({ status: z.literal("error") }),
  ]),
) satisfies z.ZodType<HistoryEntry[]>;

const encodeHistoryEntry = (entry: HistoryEntry): z.input<typeof historySchema>[number] => ({
  ...entry,
  handState: {
    tiles: entry.handState.tiles.map(toApiTile),
    melds: entry.handState.melds.map((meld) => ({ ...meld, tiles: meld.tiles.map(toApiTile) })),
  },
  doraIndicators: entry.doraIndicators.map(toApiTile),
});

type Listener = () => void;
const listeners = new Set<Listener>();
const historyKey = "historyStore";

export const getSnapshot = () => window.localStorage.getItem(historyKey);

export const parseHistory = (
  snapshot: string | null,
): { success: true; data: HistoryEntry[] } | { success: false; error: unknown } => {
  let data: unknown;
  try {
    data = snapshot === null ? [] : JSON.parse(snapshot);
  } catch (error) {
    return { success: false, error };
  }
  return historySchema.safeParse(data);
};

export const subscribe = (listener: Listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const clearHistory = () => {
  window.localStorage.removeItem(historyKey);
  listeners.forEach((listener) => listener());
};

export const clearInvalidHistory = (snapshot: string | null, error: unknown) => {
  if (getSnapshot() !== snapshot) return;
  console.error("Invalid calculation history; clearing stored history.", error);
  clearHistory();
};

export const addHistoryEntry = (entry: HistoryEntry) => {
  const snapshot = getSnapshot();
  const parsed = parseHistory(snapshot);
  if (!parsed.success) clearInvalidHistory(snapshot, parsed.error);
  const history = parsed.success ? parsed.data : [];
  window.localStorage.setItem(historyKey, JSON.stringify([...history, entry].map(encodeHistoryEntry)));
  listeners.forEach((listener) => listener());
};
