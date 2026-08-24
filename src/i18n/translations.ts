import type { Locale } from "./config";

/**
 * All user-facing strings, keyed by locale.
 *
 * Every locale must define the exact same set of keys as the default locale
 * (en). The `check:translations` script enforces this in CI.
 */
export type Translation = {
  /** Name of the app, used in the page <title>. */
  appName: string;
  /** Short description, used in the page meta description. */
  description: string;
  /** Verb used as the prefix for copy-button labels, e.g. "Copy HEX". */
  copy: string;
  /** Feedback shown after a value is copied. */
  copied: string;
  /** Label for the language switcher. */
  language: string;
  /** Message shown on the 404 page. */
  notFound: string;
  /** Link text back to the picker, shown on the 404 page. */
  backToPicker: string;
};

export const translations: Record<Locale, Translation> = {
  en: {
    appName: "Color Picker",
    description:
      "A modern color picker. Pick a color, copy it in any format, and share it with a link.",
    copy: "Copy",
    copied: "Copied",
    language: "Language",
    notFound: "That color doesn't exist.",
    backToPicker: "Back to the picker",
  },
  es: {
    appName: "Selector de color",
    description:
      "Un selector de color moderno. Elige un color, cópialo en cualquier formato y compártelo con un enlace.",
    copy: "Copiar",
    copied: "Copiado",
    language: "Idioma",
    notFound: "Ese color no existe.",
    backToPicker: "Volver al selector",
  },
  fr: {
    appName: "Sélecteur de couleur",
    description:
      "Un sélecteur de couleur moderne. Choisissez une couleur, copiez-la dans n'importe quel format et partagez-la avec un lien.",
    copy: "Copier",
    copied: "Copié",
    language: "Langue",
    notFound: "Cette couleur n'existe pas.",
    backToPicker: "Retour au sélecteur",
  },
  de: {
    appName: "Farbwähler",
    description:
      "Ein moderner Farbwähler. Wähle eine Farbe, kopiere sie in jedem Format und teile sie mit einem Link.",
    copy: "Kopieren",
    copied: "Kopiert",
    language: "Sprache",
    notFound: "Diese Farbe existiert nicht.",
    backToPicker: "Zurück zum Farbwähler",
  },
  pt: {
    appName: "Seletor de cores",
    description:
      "Um seletor de cores moderno. Escolha uma cor, copie-a em qualquer formato e compartilhe-a com um link.",
    copy: "Copiar",
    copied: "Copiado",
    language: "Idioma",
    notFound: "Essa cor não existe.",
    backToPicker: "Voltar ao seletor",
  },
  ja: {
    appName: "カラーピッカー",
    description:
      "モダンなカラーピッカー。色を選んで、任意の形式でコピーし、リンクで共有できます。",
    copy: "コピー",
    copied: "コピーしました",
    language: "言語",
    notFound: "その色は存在しません。",
    backToPicker: "ピッカーに戻る",
  },
};

/** Returns the translations for a locale. */
export function getTranslations(locale: Locale): Translation {
  return translations[locale];
}
