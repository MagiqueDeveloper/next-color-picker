"use client";

import { localeCodes, locales, type Locale } from "@/i18n/config";

/**
 * Segmented language switcher. Navigates to the same page in the new
 * locale, preserving query params (e.g. ?color=...). Uses window.location
 * so it works regardless of the GitHub Pages base path.
 */
export default function LanguageSwitcher({
  current,
  tone,
}: {
  current: Locale;
  tone: string;
}) {
  const switchTo = (locale: Locale) => {
    if (locale === current) return;
    const { origin, pathname, search } = window.location;
    const trimmed = pathname.replace(/\/+$/, "");
    const segments = trimmed.split("/");
    segments[segments.length - 1] = locale;
    window.location.href = `${origin}${segments.join("/")}${search}`;
  };

  return (
    <div
      className="mb-5 flex justify-center gap-1"
      role="group"
      aria-label="Language"
    >
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => switchTo(locale)}
            aria-current={active ? "true" : undefined}
            title={localeCodes[locale]}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
              active ? "" : "opacity-50 hover:opacity-80"
            }`}
            style={{
              backgroundColor: active ? `${tone}26` : "transparent",
              color: tone,
            }}
          >
            {localeCodes[locale]}
          </button>
        );
      })}
    </div>
  );
}
