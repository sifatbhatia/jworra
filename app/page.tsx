import SiteJsonLd from "@/components/site-json-ld";
import { websiteSchema } from "@/lib/site-entities";
import { pageMetadata } from "@/lib/site-metadata";
import Hero from "@/components/hero";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { getArtistAlbums } from "@/lib/spotify";

export const metadata = pageMetadata({
  path: "/",
  title: "J. Worra | House Music DJ & Producer",
  description: "Official J. Worra site. Explore the Chicago-born DJ and producer's music, upcoming tour dates, and independent record label Dialogxe.",
});

export default async function Home() {
  const [latestRelease] = await getArtistAlbums();

  return (
    <>
      <SiteJsonLd value={websiteSchema} />
      <Navbar variant="transparent" />
      <Hero latestTrack={latestRelease ? {
        name: latestRelease.name,
        spotifyUrl: latestRelease.external_urls.spotify,
      } : null} />
      <Footer />
    </>
  );
}
