import type { Metadata } from "next";
import { site } from "./site";

type PageSeo = {
  title: string;
  description: string;
  /** Path of the page, used as the canonical URL and the Open Graph URL. */
  path: string;
  /** Keep the page out of search results (personal or account pages). */
  noindex?: boolean;
  type?: "website" | "article";
  /** Share image route (see src/app/og). Defaults to the site-wide image. */
  image?: string;
};

/**
 * Metadata for one page: title, description, canonical URL, Open Graph and Twitter card.
 * Every page sets its own Open Graph title and URL, so shared links never show the home page's.
 */
export function pageMetadata({ title, description, path, noindex, type = "website", image = "/og" }: PageSeo): Metadata {
  const shareTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: site.name, locale: "en_US", title: shareTitle, description, url: path, images: [{ url: image, width: 1200, height: 630, alt: shareTitle }] },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Absolute URL for structured data. */
export const absoluteUrl = (path: string) => new URL(path, site.url).toString();

/** BreadcrumbList structured data from [name, path] pairs, starting after Home. */
export function breadcrumbs(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}
