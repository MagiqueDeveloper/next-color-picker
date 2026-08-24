"use client";

import { useState } from "react";

import type { Translation } from "@/i18n/translations";

export default function CopyButton({
  label,
  value,
  tone,
  t,
}: {
  label: string;
  value: string;
  tone: string;
  t: Translation;
}) {
  const [justCopied, setJustCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback for non-secure contexts / older browsers.
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setJustCopied(true);
    window.setTimeout(() => setJustCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-transform active:scale-95"
      style={{ backgroundColor: `${tone}1f`, color: tone }}
      aria-label={`${t.copy} ${label}`}
    >
      {justCopied ? (
        <>
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8.5 6.5 12 13 4.5" />
          </svg>
          {t.copied}
        </>
      ) : (
        <>
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
            <path d="M10.5 5.5v-1A1.5 1.5 0 0 0 9 3h-5A1.5 1.5 0 0 0 2.5 4.5v5A1.5 1.5 0 0 0 4 11h1" />
          </svg>
          {label}
        </>
      )}
    </button>
  );
}
