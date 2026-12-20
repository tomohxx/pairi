import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
  Popover,
  PopoverButton,
  PopoverPanel,
  Switch,
} from "@headlessui/react";
import { HiChevronUpDown, HiQuestionMarkCircle } from "react-icons/hi2";
import type { WindType } from "../lib/types";
import { useTranslation } from "react-i18next";

const turns = Array.from({ length: 18 }, (_, value) => value + 1);

type CalculationOptionsProps = {
  useRed: boolean;
  threePlayer: boolean;
  fourTileSevenPairs: boolean;
  useExtra: boolean;
  riichi: boolean;
  seatWind: WindType;
  roundWind: WindType;
  tMax: number;
  numNukidora: number;
  maxNumNukidora: number;
  onRedDoraChange: (enabled: boolean) => void;
  onThreePlayerChange: (enabled: boolean) => void;
  onFourTileSevenPairsChange: (enabled: boolean) => void;
  onUseExtraChange: (enabled: boolean) => void;
  onRiichiChange: (enabled: boolean) => void;
  onSeatWindChange: (windType: WindType) => void;
  onRoundWindChange: (windType: WindType) => void;
  onTMaxChange: (tMax: number) => void;
  onNumNukidoraChange: (count: number) => void;
};

export function CalculationOptions({
  useRed,
  threePlayer,
  fourTileSevenPairs,
  useExtra,
  riichi,
  seatWind,
  roundWind,
  tMax,
  numNukidora,
  maxNumNukidora,
  onRedDoraChange,
  onThreePlayerChange,
  onFourTileSevenPairsChange,
  onUseExtraChange,
  onRiichiChange,
  onSeatWindChange,
  onRoundWindChange,
  onTMaxChange,
  onNumNukidoraChange,
}: CalculationOptionsProps) {
  const { t } = useTranslation();
  return (
    <div className="text-text-primary flex min-w-0 flex-col">
      <div className="shrink-0 pb-3">
        <h2 className="font-display text-text-primary font-semibold">{t("settings")}</h2>
      </div>

      <div className="grid grid-cols-2 gap-1">
        <ToggleButton label={t("redDora")} enabled={useRed} onChange={onRedDoraChange} />
        <ToggleButton label={t("threePlayer")} enabled={threePlayer} onChange={onThreePlayerChange} />
        <ToggleButton
          label={t("fourTileSevenPairs")}
          enabled={fourTileSevenPairs}
          onChange={onFourTileSevenPairsChange}
          helpText={t("fourTileSevenPairsHelp")}
        />
        <ToggleButton
          label={t("useExtra")}
          enabled={useExtra}
          onChange={onUseExtraChange}
          helpText={t("useExtraHelp")}
        />
        <ToggleButton label={t("riichi")} enabled={riichi} onChange={onRiichiChange} helpText={t("riichiHelp")} />
      </div>
      <WindButtonGroup label={t("seatWind")} value={seatWind} onChange={onSeatWindChange} />
      <WindButtonGroup label={t("roundWind")} value={roundWind} onChange={onRoundWindChange} />
      <TurnListbox value={tMax} onChange={onTMaxChange} />
      {threePlayer ? (
        <NukidoraListbox value={numNukidora} maxValue={maxNumNukidora} onChange={onNumNukidoraChange} />
      ) : null}
    </div>
  );
}

type ToggleButtonProps = {
  label: string;
  enabled: boolean;
  helpText?: string;
  onChange: (enabled: boolean) => void;
};

export function ToggleButton({ label, enabled, helpText, onChange }: ToggleButtonProps) {
  return (
    <div className="text-text-primary flex min-w-0 items-center justify-between gap-2 px-1 py-1 text-sm font-semibold sm:px-3">
      <div className="flex min-w-0 items-center gap-1">
        <span>{label}</span>
        {helpText ? <HelpPopover>{helpText}</HelpPopover> : null}
      </div>
      <Switch
        checked={enabled}
        onChange={onChange}
        className="group bg-bg-switch-off relative h-5 w-9 shrink-0 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none data-checked:bg-accent"
      >
        <span className="absolute top-0.5 left-0.5 size-4 rounded-full bg-zinc-100 transition-transform group-data-checked:translate-x-4" />
      </Switch>
    </div>
  );
}

type WindButtonGroupProps = {
  label: string;
  value: WindType;
  onChange: (windType: WindType) => void;
};

function WindButtonGroup({ label, value, onChange }: WindButtonGroupProps) {
  const { t } = useTranslation();
  const winds: { label: string; value: WindType }[] = [
    { label: t("windShort.east"), value: "east" },
    { label: t("windShort.south"), value: "south" },
    { label: t("windShort.west"), value: "west" },
    { label: t("windShort.north"), value: "north" },
  ];

  return (
    <div className="grid grid-cols-2 gap-1 px-1 py-1 sm:px-3">
      <span className="text-sm font-semibold">{label}</span>
      <div className="border-border-primary grid w-full grid-cols-4 overflow-hidden rounded border light:shadow-sm">
        {winds.map((wind) => (
          <label
            key={wind.value}
            className="text-text-primary hover:text-text-primary bg-bg-button hover:bg-bg-hover border-border-primary relative flex h-6 cursor-pointer items-center justify-center border-r text-sm font-semibold transition-colors last:border-r-0 has-checked:bg-accent has-checked:text-zinc-950 has-checked:hover:bg-accent has-checked:hover:text-zinc-950 has-focus-visible:z-10 has-focus-visible:ring-2 has-focus-visible:ring-accent"
          >
            <input
              type="radio"
              name={label}
              value={wind.value}
              checked={value === wind.value}
              onChange={() => onChange(wind.value)}
              className="sr-only"
            />
            {wind.label}
          </label>
        ))}
      </div>
    </div>
  );
}

type TurnListboxProps = {
  value: number;
  onChange: (value: number) => void;
};

function TurnListbox({ value, onChange }: TurnListboxProps) {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-2 items-center gap-1 px-1 py-1 sm:px-3">
      <div className="flex items-center gap-1">
        <span className="text-sm font-semibold">{t("finalTurn")}</span>
        <HelpPopover>{t("finalTurnHelp")}</HelpPopover>
      </div>
      <Listbox value={value} onChange={onChange}>
        <div className="relative">
          <ListboxButton className="text-text-primary hover:text-text-primary bg-bg-button hover:bg-bg-hover border-border-primary relative flex h-7 w-full items-center justify-center rounded border px-2 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none light:shadow-sm">
            <span>{t("turn", { turn: value })}</span>
            <HiChevronUpDown aria-hidden="true" className="text-text-muted absolute right-2 size-4" />
          </ListboxButton>
          <ListboxOptions className="bg-bg-button border-border-primary absolute right-0 z-20 mt-1 max-h-52 w-full overflow-y-auto rounded border py-1 shadow-xl focus:outline-none">
            {turns.map((turn) => (
              <ListboxOption
                key={turn}
                value={turn}
                className="text-text-primary hover:text-text-primary hover:bg-bg-hover cursor-pointer px-2 py-1 text-center text-sm font-semibold transition-colors focus:bg-accent focus:text-zinc-950 focus:hover:bg-accent focus:hover:text-zinc-950 data-selected:bg-accent data-selected:text-zinc-950 data-selected:hover:bg-accent data-selected:hover:text-zinc-950"
              >
                {t("turn", { turn })}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </div>
      </Listbox>
    </div>
  );
}

type NukidoraListboxProps = {
  value: number;
  maxValue: number;
  onChange: (value: number) => void;
};

function NukidoraListbox({ value, maxValue, onChange }: NukidoraListboxProps) {
  const { t } = useTranslation();
  const nukidoraCounts = Array.from({ length: maxValue + 1 }, (_, count) => count);

  return (
    <div className="grid grid-cols-2 items-center gap-1 px-1 py-1 sm:px-3">
      <span className="text-sm font-semibold">{t("nukidora")}</span>
      <Listbox value={value} onChange={onChange}>
        <div className="relative">
          <ListboxButton className="text-text-primary hover:text-text-primary bg-bg-button hover:bg-bg-hover border-border-primary relative flex h-7 w-full items-center justify-center rounded border px-2 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none light:shadow-sm">
            <span>{value}</span>
            <HiChevronUpDown aria-hidden="true" className="text-text-muted absolute right-2 size-4" />
          </ListboxButton>
          <ListboxOptions className="bg-bg-button border-border-primary absolute right-0 z-20 mt-1 max-h-52 w-full overflow-y-auto rounded border py-1 shadow-xl focus:outline-none">
            {nukidoraCounts.map((count) => (
              <ListboxOption
                key={count}
                value={count}
                className="text-text-primary hover:text-text-primary hover:bg-bg-hover cursor-pointer px-2 py-1 text-center text-sm font-semibold transition-colors focus:bg-accent focus:text-zinc-950 focus:hover:bg-accent focus:hover:text-zinc-950 data-selected:bg-accent data-selected:text-zinc-950 data-selected:hover:bg-accent data-selected:hover:text-zinc-950"
              >
                {count}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </div>
      </Listbox>
    </div>
  );
}

type HelpPopoverProps = {
  children: string;
};

function HelpPopover({ children }: HelpPopoverProps) {
  return (
    <Popover className="shrink-0">
      <PopoverButton className="text-text-muted hover:text-text-primary bg-bg-button hover:bg-bg-hover grid size-5 place-items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none">
        <HiQuestionMarkCircle aria-hidden="true" className="size-4" />
      </PopoverButton>
      <PopoverPanel
        anchor="bottom start"
        className="bg-bg-primary border-border-primary z-30 mt-1 w-64 max-w-[calc(100vw-2rem)] rounded border p-3 text-sm leading-6 font-normal shadow-xl"
      >
        {children}
      </PopoverPanel>
    </Popover>
  );
}
