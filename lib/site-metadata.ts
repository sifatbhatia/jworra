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

const shareImages: Record<string, { path: string; alt: string }> = {
  "/": { path: "/share/home.jpg", alt: "J. Worra in a beanie and glasses beside her wordmark" },
  "/music/": { path: "/share/music.jpg", alt: "J. Worra Music, with a black-and-white vinyl collage" },
  "/tour/": { path: "/share/tour.jpg", alt: "J. Worra behind the decks facing the dance floor" },
  "/about/": { path: "/share/about.jpg", alt: "Portrait of J. Worra wearing a cap and glasses" },
  "/contact/": { path: "/share/contact.jpg", alt: "J. Worra Contact, with a coiled audio cable and jack" },
};

export function pageMetadata({ path, title, description, image, index = true }: PageMeta): Metadata {
  const artwork = image ?? (shareImages[path] ? { ...shareImages[path], width: 1200, height: 630 } : {
    path: "/jworra-share-2026.jpg",
    alt: "J. Worra, DJ and producer",
    width: 1200,
    height: 630,
  });
  const { path: imagePath, ...details } = artwork;
  const cardImage = { ...details, url: new URL(imagePath, shareOrigin).href };
  const contentType = imagePath.endsWith(".jpg") ? "image/jpeg" : "image/png";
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
      images: [{ ...cardImage, type: contentType }],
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

