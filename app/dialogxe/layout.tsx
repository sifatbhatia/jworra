import { pageMetadata } from "@/lib/site-metadata";
export const metadata = pageMetadata({
  path: "/dialogxe/",
  title: "Dialogxe | Independent Record Label by J. Worra",
  description: "Explore releases from Dialogxe, J. Worra's independent electronic music label.",
  image: { path: "/dialogxe-portrait.png", alt: "J. Worra for Dialogxe", width: 2358, height: 2947 },
});

export default function LabelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
