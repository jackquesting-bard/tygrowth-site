import type { Metadata } from "next";
import { SITE_URL } from "@/lib/agent/config";

/** Title, description, canonical and link preview for one page.
    Preview images are 1200 x 630 and live in /public/og/. */
export function pageMeta({
  title,
  description,
  path,
  image,
  imageAlt,
}: {
  title: string;
  description: string;
  /** "" for the home page, otherwise starts with a slash. */
  path: string;
  image: string;
  imageAlt: string;
}): Metadata {
  const url = `https://tygrowth.com${path}`;
  // The brand is already shown as the site name, so leave it off the preview title.
  const shareTitle = title.replace(/ \| TY Growth$/, "");
  const images = [{ url: `/og/${image}`, width: 1200, height: 630, alt: imageAlt }];
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    icons: { icon: "/icons/sprout.svg" },
    openGraph: { type: "website", siteName: "TY Growth", locale: "en_US", url, title: shareTitle, description, images },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}
