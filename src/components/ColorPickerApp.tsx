"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { colord } from "colord";
import { HexColorPicker } from "react-colorful";

import CopyButton from "./CopyButton";

const DEFAULT_COLOR = "#aabbcc";
const LAST_COLOR_KEY = "ncp:lastColor";
const HISTORY_KEY = "ncp:recentColors";
const MAX_HISTORY = 8;

function toneFor(hex: string) {
  return colord(hex).isDark() ? "#ffffff" : "#1a1a1a";
}

export default function ColorPickerApp() {
  const searchParams = useSearchParams();

  const [color, setColor] = useState(DEFAULT_COLOR);
  const [tone, setTone] = useState("#1a1a1a");
  const [ready, setReady] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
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

    try {
      const saved = JSON.parse(
        localStorage.getItem(HISTORY_KEY) ?? "[]"
      ) as string[];
      setRecent(Array.isArray(saved) ? saved : []);
    } catch {
      setRecent([]);
    }

    // Let the background ease from the default color to the loaded one.
    const t = window.setTimeout(() => setReady(true), 600);
    return () => window.clearTimeout(t);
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
    setRecent((prev) => {
      const deduped = prev.filter(
        (c) => c.toLowerCase() !== next.toLowerCase()
      );
      const updated = [next, ...deduped].slice(0, MAX_HISTORY);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const rgb = colord(color).toRgbString();
  const hsl = colord(color).toHslString();

  return (
    <main
      className="flex min-h-dvh w-full items-center justify-center p-4 transition-colors duration-1000"
      style={{ backgroundColor: color, color: tone }}
    >
      <div
        className={`w-full max-w-md rounded-3xl border p-6 shadow-2xl backdrop-blur-2xl transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundColor: "rgba(255,255,255,0.12)",
          borderColor: `${tone}33`,
        }}
      >
        <HexColorPicker color={color} onChange={select} />

        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="font-mono text-3xl font-semibold tracking-tight">
            {color.toUpperCase()}
          </p>
          <CopyButton label="HEX" value={color} tone={tone} />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <CopyButton label="RGB" value={rgb} tone={tone} />
          <CopyButton label="HSL" value={hsl} tone={tone} />
        </div>

        <div
          className="mt-4 flex items-center gap-2 rounded-xl border px-3 py-2"
          style={{ borderColor: `${tone}33` }}
        >
          <span className="min-w-0 flex-1 truncate font-mono text-xs opacity-80">
            {shareUrl}
          </span>
          <CopyButton label="URL" value={shareUrl} tone={tone} />
        </div>

        {recent.length > 0 && (
          <div className="mt-5">
            <p className="text-xs font-medium uppercase tracking-widest opacity-60">
              Recent
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {recent.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => select(c)}
                  aria-label={`Select ${c}`}
                  title={c}
                  className="h-8 w-8 rounded-full border transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    backgroundColor: c,
                    borderColor: `${tone}40`,
                    outlineColor: tone,
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
