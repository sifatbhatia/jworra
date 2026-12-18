import SiteJsonLd from "@/components/site-json-ld";
import { canonicalUrl, pageMetadata } from "@/lib/site-metadata";
import { artistId, siteId } from "@/lib/site-entities";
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
  const url = canonicalUrl("/dialogxe/");

  return (
    <>
      <SiteJsonLd value={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": url + "#page",
        url,
        name: "Dialogxe",
        isPartOf: { "@id": siteId },
        mainEntity: {
          "@type": "Organization",
          "@id": url + "#label",
          name: "Dialogxe",
          description: "Independent electronic record label by J. Worra.",
          url,
          founder: { "@id": artistId },
        },
      }} />
      {children}
    </>
  );
}
