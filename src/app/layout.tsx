import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/site";
import "./globals.css";

const besley = localFont({
  src: [
    { path: "../fonts/besley-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "../fonts/besley-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-besley",
  display: "swap",
});

const birthstone = localFont({
  src: "../fonts/birthstone-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-birthstone",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — Inquisitive Words, Empowered Voice`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    type: "website",
    images: ["/img/home/hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#7b2626",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${besley.variable} ${birthstone.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-70 bg-maroon px-4 py-2 text-meta text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
