export const locales = ["en", "es", "fr", "de", "pt", "ja"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  pt: "Português",
  ja: "日本語",
};

export const localeCodes: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  fr: "FR",
  de: "DE",
  pt: "PT",
  ja: "JA",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
