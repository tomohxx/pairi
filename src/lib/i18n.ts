import i18next, { type TFunction } from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import resourcesToBackend from "i18next-resources-to-backend";
import { initReactI18next } from "react-i18next";

i18next.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
  document.title = i18next.t("pageTitle");
});

i18next.on("failedLoading", (lng, ns, msg) => {
  console.error(`Could not load ${lng}/${ns} translations.`, msg);
});

void i18next
  .use(resourcesToBackend((lng: string, ns: string) => import(`../locales/${lng}/${ns}.json`)))
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    supportedLngs: ["ja", "en"],
    fallbackLng: "ja",
    detection: { order: ["navigator"], caches: [] },
    interpolation: { escapeValue: false },
  });

export function toggleLanguage() {
  const lng = i18next.language === "ja" ? "en" : "ja";
  return i18next.changeLanguage(lng);
}

export function formatShanten(t: TFunction, shanten: number) {
  return shanten === -1 ? t("winningHand") : shanten === 0 ? t("tenpai") : t("shanten", { shanten });
}
