import { calcPairi1, calcPairi2 } from "../../wasm/pkg/wasm";
import type { Tile } from "../lib/types";
import { useTranslation } from "react-i18next";
import { formatShanten } from "../lib/i18n";
import { TileImage } from "./TileImage";

type PairiResult1 = [number, number, number[]];
type PairiResult2 = [number, [number, number, number[]][]];

type PairiRowProps = {
  discardTileId?: number;
  waitTileCount: number;
  waitTileIds: number[];
};

type ResultAreaProps = {
  pairiArray: Uint8Array;
  tileLimits: Uint8Array;
  numMelds: number;
  fourTileSevenPairs: boolean;
  pairiMode: 1 | 2;
};

const getTileFromId = (tileId: number): Tile =>
  ({ suit: (["m", "p", "s", "z"] as const)[Math.floor(tileId / 9)], index: tileId % 9 }) as Tile;

function PairiRow({ discardTileId, waitTileCount, waitTileIds }: PairiRowProps) {
  const { t, i18n } = useTranslation();
  const columns =
    i18n.language === "en"
      ? discardTileId === undefined
        ? "grid-cols-[minmax(5rem,max-content)_minmax(0,1fr)]"
        : "grid-cols-[auto_minmax(5rem,max-content)_minmax(0,1fr)]"
      : discardTileId === undefined
        ? "grid-cols-[5rem_minmax(0,1fr)]"
        : "grid-cols-[auto_5rem_minmax(0,1fr)]";

  return (
    <div className={`grid min-w-0 ${columns} items-center gap-2 p-2`}>
      {discardTileId === undefined ? null : (
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-text-primary text-sm font-semibold">{t("discard")}</span>
          <TileImage tile={getTileFromId(discardTileId)} size="compact" />
        </div>
      )}

      <div className="text-text-primary text-sm font-semibold whitespace-nowrap">
        {t("waitCount", {
          types: t("waitTypes", { count: waitTileIds.length }),
          tiles: t("waitTiles", { count: waitTileCount }),
        })}
      </div>

      <div className="min-w-0 overflow-hidden">
        <div className="flex flex-wrap gap-x-px gap-y-1">
          {waitTileIds.map((waitTileId) => (
            <TileImage key={waitTileId} tile={getTileFromId(waitTileId)} size="compact" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ResultArea({ pairiArray, tileLimits, numMelds, fourTileSevenPairs, pairiMode }: ResultAreaProps) {
  const { t } = useTranslation();
  let result: PairiResult1 | PairiResult2;

  try {
    result =
      pairiMode === 1
        ? calcPairi1(pairiArray, tileLimits, numMelds, fourTileSevenPairs, true)
        : calcPairi2(pairiArray, tileLimits, numMelds, fourTileSevenPairs, true);
  } catch {
    return (
      <section className="text-text-primary flex self-start">
        <p className="text-sm text-rose-300">{t("error")}</p>
      </section>
    );
  }

  const rows =
    pairiMode === 1 ? (
      <PairiRow waitTileCount={result[1] as PairiResult1[1]} waitTileIds={result[2] as PairiResult1[2]} />
    ) : (result[1] as PairiResult2[1]).length > 0 ? (
      <div className="space-y-2">
        {(result[1] as PairiResult2[1]).map(([discardTileId, waitTileCount, waitTileIds]: PairiResult2[1][number]) => (
          <PairiRow
            key={discardTileId}
            discardTileId={discardTileId}
            waitTileCount={waitTileCount}
            waitTileIds={waitTileIds}
          />
        ))}
      </div>
    ) : null;

  return (
    <section className="text-text-primary flex w-full min-w-0 flex-col self-start">
      <div className="pb-3">
        <h2 className="font-display text-text-primary font-semibold">{formatShanten(t, result[0])}</h2>
      </div>

      <div className="p-2">{rows}</div>
    </section>
  );
}
