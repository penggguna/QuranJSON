import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ServiceWorkerRegistrar } from "@/components/service-worker";
import { asset, siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const arabicFont = localFont({
  src: "./fonts/amiri-quran-arabic.woff2",
  variable: "--font-amiri",
  display: "swap",
});

const displayFont = localFont({
  src: "./fonts/fraunces-latin.woff2",
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Holy Quran - Read the Quran with translations, tafsir and audio",
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "Quran",
    "QuranJSON",
    "Quran API",
    "tafsir",
    "Kemenag",
    "recitation",
    "Indonesian translation",
    "English translation",
    "open data",
  ],
  authors: [{ name: "GlobalTechInfo", url: "https://github.com/GlobalTechInfo" }],
  creator: "GlobalTechInfo",
  category: "reference",
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  robots: { index: true, follow: true },
  icons: { icon: asset("/icon.svg"), apple: asset("/icon-512.png") },
  openGraph: {
    title: "Holy Quran - The Quran as open data",
    description: siteDescription,
    type: "website",
    siteName,
    url: "/",
    locale: "en_US",
    images: [
      {
        url: asset("/og.png"),
        width: 1200,
        height: 630,
        alt: "Holy Quran - The Quran as open data",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Holy Quran - The Quran as open data",
    description: siteDescription,
    images: [asset("/og.png")],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b1210" },
    { media: "(prefers-color-scheme: light)", color: "#f7f2e7" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${arabicFont.variable} ${displayFont.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("holy-quran:theme")==="light")document.documentElement.classList.add("light")}catch(e){}',
          }}
        />
        {children}
        <ServiceWorkerRegistrar />
      </body>
    </html>
  );
}
