import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { IoMenu } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import { toggleLanguage } from "../lib/i18n";

type HeaderProps = {
  onHistoryOpen: () => void;
  onAboutOpen: () => void;
};

export function Header({ onHistoryOpen, onAboutOpen }: HeaderProps) {
  const { t, i18n } = useTranslation();
  const languageLabel = i18n.language === "ja" ? "English" : "日本語";
  const onLanguageToggle = () => void toggleLanguage();
  const menuItems = [
    { label: languageLabel, onClick: onLanguageToggle },
    { label: t("history"), onClick: onHistoryOpen },
    { label: t("about"), onClick: onAboutOpen },
  ];

  return (
    <header className="bg-bg-primary border-border-primary sticky top-0 z-20 h-14 border-b">
      <div className="mx-auto flex h-full w-full max-w-380 items-center justify-between gap-2 px-4 sm:gap-4 lg:px-8">
        <h1 className="font-display text-text-primary text-base/4 font-semibold sm:text-2xl">{t("title")}</h1>
        <Menu as="div" className="relative shrink-0">
          <MenuButton
            type="button"
            className="text-text-primary hover:bg-bg-hover border-border-primary grid size-9 place-items-center rounded border transition focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:outline-none"
          >
            <span className="sr-only">{t("menu")}</span>
            <IoMenu aria-hidden="true" className="size-5" />
          </MenuButton>
          <MenuItems
            modal={false}
            className="bg-bg-primary border-border-primary absolute top-full right-0 mt-2 w-44 rounded border p-1 shadow-xl outline-none"
          >
            {menuItems.map(({ label, onClick }) => (
              <MenuItem key={label}>
                <button
                  type="button"
                  onClick={onClick}
                  className="text-text-primary data-focus:bg-bg-hover block w-full rounded px-3 py-2 text-left text-sm font-semibold"
                >
                  {label}
                </button>
              </MenuItem>
            ))}
          </MenuItems>
        </Menu>
      </div>
    </header>
  );
}
