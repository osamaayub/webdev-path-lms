import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { AppShell } from "@/components/app-shell";
import { SiteFooter } from "@/components/site-footer";
import { themeScript } from "@/components/theme-script";
import { site } from "@/config/site";
import { allLessons } from "@/content";
import { stepHref, stepsFor } from "@/content/steps";
import { geist } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [site.author],
  keywords: ["web development course", "learn web development", "full-stack roadmap", "HTML CSS JavaScript", "React", "Next.js", "Node.js", "free coding course"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, url: "/", locale: "en_US", images: [{ url: "/og", width: 1200, height: 630, alt: site.title }] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og"] },
};

export const viewport: Viewport = { themeColor: "#06071a", colorScheme: "dark light", width: "device-width", initialScale: 1 };

const playerPaths = allLessons.flatMap((l) => stepsFor(l).map((s) => stepHref(l, s)));

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" className={geist.variable} suppressHydrationWarning>
      <head>
        <Script id="theme" strategy="beforeInteractive">{themeScript}</Script>
      </head>
      <body className="min-h-screen bg-paper font-sans text-[16px] leading-relaxed text-ink antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-card focus:px-4 focus:py-2">
          Skip to content
        </a>
        <AppShell footer={<SiteFooter />} playerPaths={playerPaths}>{children}</AppShell>
      </body>
    </html>
  );
}
