import type { Metadata } from "next";

const title = "Dialogxe | Independent Record Label by J. Worra";
const description = "Explore releases from Dialogxe, J. Worra's independent electronic music label.";
const origin = process.env.NEXT_PUBLIC_STAGING === "true"
  ? "https://jworra.siftion.com"
  : "https://jworra.com";
const shareImage = {
  url: new URL("/dialogxe-portrait.png", origin),
  width: 2358,
  height: 2947,
  alt: "J. Worra for Dialogxe",
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "https://jworra.com/dialogxe",
  },
  openGraph: {
    type: "website",
    siteName: "Dialogxe",
    url: new URL("/dialogxe/", origin),
    title,
    description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
};

export default function LabelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
