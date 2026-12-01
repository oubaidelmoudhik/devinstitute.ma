export const i18nConfig = {
  locales: ["fr", "en"] as const,
  defaultLocale: "fr" as const,
  localeLabels: {
    en: "English",
    fr: "Français",
  },
  direction: {
    en: "ltr" as const,
    fr: "ltr" as const,
  },
};

export type Locale = (typeof i18nConfig.locales)[number];
