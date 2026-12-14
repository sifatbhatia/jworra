import Hero from "@/components/hero";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { getArtistAlbums } from "@/lib/spotify";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "J. Worra - DJ and Producer",
  description: "Official website for DJ and producer J. Worra. Chicago native now in LA, fusing classic house with modern tech. Stream latest releases, tour dates, and more.",
  alternates: {
    canonical: "https://jworra.com",
  },
  openGraph: {
    title: "J. Worra - DJ and Producer",
    description: "Official website for DJ and producer J. Worra. Chicago native now in LA, fusing classic house with modern tech.",
    images: [{ url: "/jworra-share-2026.jpg", width: 1200, height: 630, alt: "J. Worra, DJ and producer" }],
  },
};

export default async function Home() {
  const [latestRelease] = await getArtistAlbums();

  return (
    <>
      <Navbar variant="transparent" />
      <Hero latestTrack={latestRelease ? {
        name: latestRelease.name,
        spotifyUrl: latestRelease.external_urls.spotify,
      } : null} />
      <Footer />
    </>
  );
}
