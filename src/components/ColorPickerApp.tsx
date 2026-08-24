"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { colord } from "colord";
import { HexColorPicker } from "react-colorful";

import CopyButton from "./CopyButton";
import LanguageSwitcher from "./LanguageSwitcher";
import type { Locale } from "@/i18n/config";
import type { Translation } from "@/i18n/translations";

const DEFAULT_COLOR = "#aabbcc";
const LAST_COLOR_KEY = "ncp:lastColor";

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

  const [color, setColor] = useState(DEFAULT_COLOR);
  const [tone, setTone] = useState("#1a1a1a");
  const [ready, setReady] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  // Initial load: URL ?color= wins, then localStorage, then default.
  useEffect(() => {
    const query = searchParams.get("color");
    const fromQuery =
      query && colord(`#${query}`).isValid() ? `#${query}` : null;
    const stored = localStorage.getItem(LAST_COLOR_KEY);
    const fromStorage =
      stored && colord(stored).isValid() ? stored : null;

    const initial = fromQuery ?? fromStorage ?? DEFAULT_COLOR;
    setColor(initial);
    setTone(toneFor(initial));

    // Let the background ease from the default color to the loaded one.
    const timer = window.setTimeout(() => setReady(true), 200);
    return () => window.clearTimeout(timer);
  }, [searchParams]);

  // Shareable URL from the live origin (no hardcoded domain).
  useEffect(() => {
    const base = `${window.location.origin}${window.location.pathname}`;
    setShareUrl(`${base}?color=${color.replace("#", "")}`);
  }, [color]);

  // Persist + contrast.
  useEffect(() => {
    if (color !== DEFAULT_COLOR) {
      localStorage.setItem(LAST_COLOR_KEY, color);
    }
    setTone(toneFor(color));
  }, [color]);

  const select = useCallback((next: string) => {
    setColor(next);
  }, []);

  const rgb = colord(color).toRgbString();
  const hsl = colord(color).toHslString();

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
          backgroundColor: "rgba(255,255,255,0.12)",
          borderColor: `${tone}33`,
        }}
      >
        <LanguageSwitcher current={locale} tone={tone} />

        <HexColorPicker color={color} onChange={select} />

        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="font-mono text-3xl font-semibold tracking-tight">
            {color.toUpperCase()}
          </p>
          <CopyButton label="HEX" value={color} tone={tone} t={t} />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <CopyButton label="RGB" value={rgb} tone={tone} t={t} />
          <CopyButton label="HSL" value={hsl} tone={tone} t={t} />
        </div>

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
    </main>
  );
}
