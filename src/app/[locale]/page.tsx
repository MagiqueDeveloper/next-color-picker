import { Suspense } from "react";
import { notFound } from "next/navigation";

import ColorPickerApp from "@/components/ColorPickerApp";
import LoadingScreen from "@/components/LoadingScreen";
import { isLocale } from "@/i18n/config";
import { getTranslations } from "@/i18n/translations";

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getTranslations(locale);

  return (
    <Suspense fallback={<LoadingScreen />}>
      <ColorPickerApp t={t} locale={locale} />
    </Suspense>
  );
}
