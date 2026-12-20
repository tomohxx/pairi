import { IoInformationCircleOutline } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import { toggleLanguage } from "../lib/i18n";

type HeaderProps = {
  onHistoryOpen: () => void;
  onAboutOpen: () => void;
};

export function Header({ onHistoryOpen, onAboutOpen }: HeaderProps) {
  const { t, i18n } = useTranslation();
  return (
    <header className="bg-bg-primary border-border-primary sticky top-0 z-20 h-14 border-b">
      <div className="mx-auto flex h-full w-full max-w-380 items-center justify-between gap-2 px-4 sm:gap-4 lg:px-8">
        <h1 className="font-display text-text-primary text-base/4 font-semibold sm:text-2xl">{t("title")}</h1>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => void toggleLanguage()}
            className="text-text-primary hover:text-text-primary hover:bg-bg-hover border-border-primary rounded border px-2 py-1.5 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:outline-none sm:px-3"
          >
            {i18n.language === "ja" ? "English" : "日本語"}
          </button>
          <button
            type="button"
            onClick={onHistoryOpen}
            className="text-text-primary hover:text-text-primary hover:bg-bg-hover border-border-primary rounded border px-3 py-1.5 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:outline-none"
          >
            {t("history")}
          </button>
          <button
            type="button"
            onClick={onAboutOpen}
            className="text-text-primary hover:text-text-primary hover:bg-bg-hover border-border-primary grid size-9 place-items-center rounded border transition focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:outline-none"
          >
            <IoInformationCircleOutline aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
