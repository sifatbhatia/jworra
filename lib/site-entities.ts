import { canonicalUrl } from "./site-metadata";

export const artistId = canonicalUrl("/#j-worra");
export const siteId = canonicalUrl("/#website");
export const bandsintownArtistUrl = "https://www.bandsintown.com/a/5248787-j.-worra";

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': artistId,
  name: 'J. Worra',
  alternateName: 'Jamie Sitter',
  description: 'DJ and producer from Chicago to Los Angeles, specializing in house and techno music',
  url: canonicalUrl('/'),
  image: canonicalUrl('/about.webp'),
  jobTitle: 'DJ and Music Producer',
  knowsAbout: ['House Music', 'Techno', 'Electronic Music Production', 'DJ Performance'],
  sameAs: [
    'https://open.spotify.com/artist/4q0N3EI67tVnAeeaXbNQIj',
    'https://music.apple.com/us/artist/j-worra/964744411',
    'https://soundcloud.com/jworra',
    'https://instagram.com/jworra',
    'https://www.beatport.com/artist/j-worra/463255',
    bandsintownArtistUrl,
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Los Angeles',
    addressRegion: 'CA',
    addressCountry: 'US',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'Management',
      email: 'jworramgmt@milkhoneyla.com',
    },
    {
      '@type': 'ContactPoint',
      contactType: 'Bookings',
      email: 'paul@thegongawaregroup.com',
    },
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": siteId,
  url: canonicalUrl("/"),
  name: "J. Worra",
  about: { "@id": artistId },
};
