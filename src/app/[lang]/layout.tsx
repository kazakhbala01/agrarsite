import type { Metadata } from "next";
import { notFound } from "next/navigation";

import "../globals.css";

import { StoreFooter } from "@/components/store/layout/store-footer";
import { StoreHeader } from "@/components/store/layout/store-header";
import { WhatsappButton } from "@/components/store/common/whatsapp-button";
import { fontVariables } from "@/lib/fonts";
import { DEFAULT_LOCALE, LOCALES, SITE_NAME, SITE_URL } from "@/lib/constants";

import { getDictionary, hasLocale } from "./dictionaries";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : DEFAULT_LOCALE;
  const dictionary = await getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_NAME,
      template: `%s | ${SITE_NAME}`,
    },
    description: dictionary.seo.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ru: "/ru",
        kk: "/kk",
        en: "/en",
      },
    },
  };
}

export default async function StoreLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!hasLocale(lang)) {
    notFound();
  }

  const dictionary = await getDictionary(lang);

  return (
    <html lang={lang} className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full text-slate-950">
        <div className="relative flex min-h-screen flex-col">
          <StoreHeader lang={lang} dictionary={dictionary} />
          <main className="flex-1">{children}</main>
          <StoreFooter lang={lang} dictionary={dictionary} />
          <WhatsappButton />
        </div>
      </body>
    </html>
  );
}
