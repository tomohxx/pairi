import { useTranslation } from "react-i18next";

type WinProbButtonProps = {
  disabled: boolean;
  onClick: () => void;
};

export function WinProbButton({ disabled, onClick }: WinProbButtonProps) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="border-border-primary bg-accent-button text-text-on-accent enabled:hover:bg-accent-hover focus-visible:ring-offset-bg-primary disabled:border-border-muted disabled:bg-bg-button disabled:text-text-disabled rounded border px-4 py-2 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed light:shadow-sm"
    >
      {t("calculate")}
    </button>
  );
}
