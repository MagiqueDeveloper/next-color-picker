"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { colord } from "colord";
import { HexColorPicker } from "react-colorful";

import CopyButton from "./CopyButton";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Locale } from "@/i18n/config";
import type { Translation } from "@/i18n/translations";

/** Default color shown before any stored or query color is loaded. */
const DEFAULT_COLOR = "#aabbcc";

/** localStorage key for the last color the user picked. */
const LAST_COLOR_KEY = "ncp:lastColor";

/**
 * Returns the text color that contrasts best with the given background:
 * white on dark colors, near-black on light colors.
 */
function toneFor(hex: string) {
  return colord(hex).isDark() ? "#ffffff" : "#1a1a1a";
}

export default function ColorPickerApp({
  t,
  locale,
}: {
  t: Translation;
  locale: Locale;
}) {
  const searchParams = useSearchParams();

  // ---- State -----------------------------------------------------------

  const [color, setColor] = useState(DEFAULT_COLOR);
  const [ready, setReady] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  // The contrast tone is purely derived from the selected color.
  const tone = toneFor(color);

  // ---- Initial load -----------------------------------------------------
  // Precedence: URL ?color= param, then localStorage, then the default.
  // Runs after hydration because it reads client-only state.
  useEffect(() => {
    const query = searchParams.get("color");
    const fromQuery =
      query && colord(`#${query}`).isValid() ? `#${query}` : null;
    const stored = localStorage.getItem(LAST_COLOR_KEY);
    const fromStorage =
      stored && colord(stored).isValid() ? stored : null;

    const initial = fromQuery ?? fromStorage ?? DEFAULT_COLOR;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client init from URL/localStorage, must run post-hydration
    setColor(initial);

    // Let the background ease from the default color to the loaded one.
    const timer = window.setTimeout(() => setReady(true), 200);
    return () => window.clearTimeout(timer);
  }, [searchParams]);

  // ---- Shareable URL ----------------------------------------------------
  // Built from the live origin so it works on any deployment, and keeps
  // the current locale path (e.g. /en/?color=ff5733).
  useEffect(() => {
    const base = `${window.location.origin}${window.location.pathname}`;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only value (window.location), computed post-hydration
    setShareUrl(`${base}?color=${color.replace("#", "")}`);
  }, [color]);

  // ---- Persistence ------------------------------------------------------
  useEffect(() => {
    if (color !== DEFAULT_COLOR) {
      localStorage.setItem(LAST_COLOR_KEY, color);
    }
  }, [color]);

  const select = useCallback((next: string) => {
    setColor(next);
  }, []);

  const rgb = colord(color).toRgbString();
  const hsl = colord(color).toHslString();

  // ---- Render -----------------------------------------------------------

  return (
    <main
      className="flex min-h-dvh w-full items-center justify-center p-4 transition-colors duration-300"
      style={{ backgroundColor: color, color: tone }}
    >
      <div
        className={`w-full max-w-md rounded-3xl border p-6 shadow-2xl backdrop-blur-2xl transition-opacity duration-300 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.12)",
          borderColor: `${tone}33`,
        }}
      >
        <HexColorPicker color={color} onChange={select} />

        {/* Selected color + HEX copy */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="font-mono text-3xl font-semibold tracking-tight">
            {color.toUpperCase()}
          </p>
          <CopyButton label="HEX" value={color} tone={tone} t={t} />
        </div>

        {/* RGB + HSL copy */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <CopyButton label="RGB" value={rgb} tone={tone} t={t} />
          <CopyButton label="HSL" value={hsl} tone={tone} t={t} />
        </div>

        {/* Shareable URL */}
        <div
          className="mt-4 flex items-center gap-2 rounded-xl border px-3 py-2"
          style={{ borderColor: `${tone}33` }}
        >
          <span className="min-w-0 flex-1 truncate font-mono text-xs opacity-80">
            {shareUrl}
          </span>
          <CopyButton label="URL" value={shareUrl} tone={tone} t={t} />
        </div>
      </div>

      <LanguageSwitcher current={locale} tone={tone} />
    </main>
  );
}
