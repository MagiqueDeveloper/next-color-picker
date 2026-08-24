"use client";

import { useEffect } from "react";

import { defaultLocale } from "@/i18n/config";

/**
 * Redirects the bare origin to the default locale, preserving any query
 * params (e.g. ?color=...) so old share links keep working.
 */
export default function RootRedirect() {
  useEffect(() => {
    const { origin, pathname, search } = window.location;
    const base = pathname.replace(/\/+$/, "");
    window.location.replace(`${origin}${base}/${defaultLocale}${search}`);
  }, []);

  return null;
}
