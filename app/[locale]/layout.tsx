import "./globals.css";

import { ReactNode } from "react";

import { NextIntlClientProvider } from "next-intl";
import { getTranslations, getMessages } from "next-intl/server";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/app/providers/ThemeProvider";
import { isDemoMode } from "@/lib/demo/mode";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

function resolveMetadataBase(): URL {
  const fallback = "http://localhost:3000";
  const rawUrl =
    process.env.NEXT_PUBLIC_APP_URL || process.env.NEXTAUTH_URL || fallback;

  try {
    return new URL(rawUrl);
  } catch {
    return new URL(fallback);
  }
}

export async function generateMetadata(props: Props) {
  const params = await props.params;

  const { locale } = params;

  const t = await getTranslations({ locale, namespace: "RootLayout" });

  return {
    metadataBase: resolveMetadataBase(),
    title: t("title"),
    description: t("description"),
    openGraph: {
      images: [
        {
          url: "/images/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: t("title"),
        },
      ],
    },
    twitter: {
      cardType: "summary_large_image",
      image: "/images/opengraph-image.png",
      width: 1200,
      height: 630,
      alt: t("title"),
    },
  };
}

export default async function RootLayout(props: Props) {
  const params = await props.params;

  const { locale } = params;

  const { children } = props;

  const messages = await getMessages();
  const demoMode = isDemoMode();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className="min-h-screen font-sans" suppressHydrationWarning>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            {demoMode && (
              <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs font-medium text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-amber-100">
                MekTek-CRM portfolio demo - mock data, guest access, and no external service side effects.
              </div>
            )}
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
        <Toaster />
        <SonnerToaster />
      </body>
    </html>
  );
}
