import type { InputMode } from "../lib/types";
import { useTranslation } from "react-i18next";

type InputModeProps = {
  currentInputMode: InputMode;
  threePlayer: boolean;
  hasTileSlot: boolean;
  hasDoraIndicatorSlot: boolean;
  hasMeldSlot: boolean;
  canClear: boolean;
  onInputModeChange: (inputMode: InputMode) => void;
  onClear: () => void;
};

export function InputModeArea({
  currentInputMode,
  threePlayer,
  hasTileSlot,
  hasDoraIndicatorSlot,
  hasMeldSlot,
  canClear,
  onInputModeChange,
  onClear,
}: InputModeProps) {
  const { t } = useTranslation();
  const inputModes: Array<{ id: InputMode; label: string }> = [
    { id: "hand", label: t("inputModes.hand") },
    { id: "doraIndicator", label: t("inputModes.doraIndicator") },
    { id: "pon", label: t("inputModes.pon") },
    { id: "chi", label: t("inputModes.chi") },
    { id: "ankan", label: t("inputModes.ankan") },
    { id: "minkan", label: t("inputModes.minkan") },
  ];

  return (
    <div className="flex flex-wrap gap-1">
      {inputModes.map((mode) => {
        const selected = mode.id === currentInputMode;
        const disabled =
          mode.id === "hand"
            ? !hasTileSlot
            : mode.id === "doraIndicator"
              ? !hasDoraIndicatorSlot
              : mode.id === "chi"
                ? threePlayer || !hasMeldSlot
                : !hasMeldSlot;

        return (
          <button
            key={mode.id}
            type="button"
            disabled={disabled}
            onClick={() => onInputModeChange(mode.id)}
            className={`rounded border px-1 py-1 text-sm font-semibold transition-colors sm:px-3 ${
              disabled
                ? "text-text-disabled border-border-muted cursor-not-allowed"
                : selected
                  ? "bg-bg-selected border-border-selected text-text-selected"
                  : "text-text-primary hover:text-text-primary bg-bg-button hover:bg-bg-hover border-border-primary"
            }`}
          >
            {mode.label}
          </button>
        );
      })}

      <button
        type="button"
        disabled={!canClear}
        onClick={onClear}
        className={`rounded border px-1 py-1 text-sm font-semibold transition-colors sm:px-3 ${
          canClear
            ? "text-text-primary hover:text-text-primary bg-bg-button hover:bg-bg-hover border-border-primary"
            : "text-text-disabled border-border-muted cursor-not-allowed"
        } `}
      >
        {t("clear")}
      </button>
    </div>
  );
}
