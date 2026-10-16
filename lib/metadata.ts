import type { Metadata } from "next";

export const SITE_URL = "https://balitreesretreats.com";

type PageMeta = { title: string; description: string; path: string; og: string };

export function pageMetadata({ title, description, path, og }: PageMeta): Metadata {
  // 1200x630 JPGs made from the page photo: the size share cards expect, in a format every scraper reads.
  const image = { url: `/assets/og/${og}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Balitrees Retreats",
      title,
      description,
      url: path,
      images: [image],
    },
    twitter: { card: "summary_large_image" },
  };
}
