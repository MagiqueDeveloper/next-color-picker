/**
 * Validates the translation files.
 *
 * Checks:
 *   1. Every locale in `config.ts` has a translations entry.
 *   2. Every locale defines exactly the same keys as the default locale.
 *   3. No translation value is empty.
 *
 * Run with: bun run check:translations
 */

import { defaultLocale, locales } from "../src/i18n/config";
import { translations } from "../src/i18n/translations";

let failed = false;

function fail(message: string) {
  console.error(`✗ ${message}`);
  failed = true;
}

// 1. Every locale in config must have a translations entry.
for (const locale of locales) {
  if (!translations[locale]) {
    fail(`Missing translations entry for locale "${locale}"`);
  }
}

// 2. Every locale must have exactly the same keys as the default locale.
const baselineKeys = Object.keys(translations[defaultLocale]).sort();
for (const locale of locales) {
  const keys = Object.keys(translations[locale]).sort();
  const missing = baselineKeys.filter((key) => !keys.includes(key));
  const extra = keys.filter((key) => !baselineKeys.includes(key));

  if (missing.length > 0) {
    fail(`"${locale}" is missing keys: ${missing.join(", ")}`);
  }
  if (extra.length > 0) {
    fail(`"${locale}" has extra keys: ${extra.join(", ")}`);
  }
}

// 3. No empty values.
for (const locale of locales) {
  for (const [key, value] of Object.entries(translations[locale])) {
    if (!value || value.trim().length === 0) {
      fail(`"${locale}.${key}" is empty`);
    }
  }
}

if (failed) {
  console.error("\nTranslation checks failed.");
  process.exit(1);
}

console.log("✓ All translation checks passed.");
