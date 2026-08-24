import Link from "next/link";

import { defaultLocale } from "@/i18n/config";
import { getTranslations } from "@/i18n/translations";

export default function NotFound() {
  const t = getTranslations(defaultLocale);
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-[#aabbcc] p-6 text-center">
      <p className="font-mono text-6xl font-bold text-white drop-shadow">
        404
      </p>
      <p className="text-white/90">{t.notFound}</p>
      <Link
        href={`/${defaultLocale}`}
        className="rounded-full bg-white/20 px-5 py-2 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/30"
      >
        {t.backToPicker}
      </Link>
    </main>
  );
}
