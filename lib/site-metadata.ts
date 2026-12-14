import type { Metadata } from "next";

export const canonicalOrigin = process.env.NEXT_PUBLIC_CANONICAL_SITE_URL || "https://www.jworra.com";
export const staging = process.env.NEXT_PUBLIC_STAGING === "true";
export const shareOrigin = staging ? "https://jworra.siftion.com" : canonicalOrigin;

export function canonicalUrl(path: string) {
  return new URL(path, canonicalOrigin).href;
}

interface PageMeta {
  path: string;
  title: string;
  description: string;
  image?: { path: string; alt: string; width?: number; height?: number };
  index?: boolean;
}

export function pageMetadata({ path, title, description, image, index = true }: PageMeta): Metadata {
  const artwork = image ?? {
    path: "/jworra-share-2026.jpg",
    alt: "J. Worra, DJ and producer",
    width: 1200,
    height: 630,
  };
  const { path: imagePath, ...details } = artwork;
  const cardImage = { ...details, url: new URL(imagePath, shareOrigin).href };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalUrl(path) },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: path === "/dialogxe/" ? "Dialogxe" : "J. Worra",
      url: new URL(path, shareOrigin).href,
      title,
      description,
      images: [cardImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [cardImage],
    },
    ...(index ? {} : { robots: { index: false, follow: !staging } }),
  };
}

