"use client";

import { useEffect } from "react";

/** Syncs the <html lang> attribute to the active locale. */
export default function SetLang({ lang }: { lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}
