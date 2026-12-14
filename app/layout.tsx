import type { Metadata, Viewport } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import SiteAnalytics from "@/components/site-analytics";
import SmoothScroll from "@/components/smooth-scroll";
import { canonicalUrl, shareOrigin, staging } from "@/lib/site-metadata";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
});

const GTM_ID = staging ? undefined : process.env.NEXT_PUBLIC_GTM_ID || "GTM-556QW4JP";
const defaultGA = "G-V6W6965G0V";
const productionGA = process.env.NEXT_PUBLIC_GA_ID || defaultGA;
const testGA = process.env.STAGING_GA_ID?.trim().toUpperCase();
const validTestGA = testGA && /^G-[A-Z0-9]+$/.test(testGA) &&
  testGA !== defaultGA && testGA !== productionGA.trim().toUpperCase();
const GA_ID = staging ? (validTestGA ? testGA : undefined) : productionGA;

export const metadata: Metadata = {
  metadataBase: new URL(shareOrigin),
  title: {
    default: "J. Worra - DJ and Producer",
    template: "%s | J. Worra"
  },
  description: "Official website for DJ and producer J. Worra. Stream latest releases, tour dates, and more.",
  keywords: ["J. Worra", "DJ", "producer", "electronic music", "house music", "techno", "music releases", "tour dates"],
  authors: [{ name: "J. Worra" }],
  creator: "J. Worra",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: canonicalUrl("/"),
    title: "J. Worra - DJ and Producer",
    description: "Official website for DJ and producer J. Worra. Stream latest releases, tour dates, and more.",
    siteName: "J. Worra",
    images: [
      {
        url: "/jworra-share-2026.jpg",
        width: 1200,
        height: 630,
        alt: "J. Worra - DJ and Producer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "J. Worra - DJ and Producer",
    description: "Official website for DJ and producer J. Worra. Stream latest releases, tour dates, and more.",
    images: ["/jworra-share-2026.jpg"],
  },
  robots: {
    index: !staging,
    follow: !staging,
    googleBot: {
      index: !staging,
      follow: !staging,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "16x16 32x32" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/favicon/apple-touch-icon.png",
    shortcut: "/favicon/favicon.ico",
  },
  manifest: "/favicon/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': canonicalUrl('/#j-worra'),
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
      'https://www.beatport.com/artist/j-worra/564016',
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

  return (
    <html lang="en" data-ga-id={GA_ID}>
      <head>
        {/* Google tag (gtag.js) */}
        {GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}></script>
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}'${staging ? ", { debug_mode: true, send_page_view: false }" : ""});`,
              }}
            />
          </>
        )}
        {/* Google Tag Manager */}
        {GTM_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(
                function(w,d,s,l,i){
                  w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
                  var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
                  j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                  f.parentNode.insertBefore(j,f);
                }
              )(window,document,'script','dataLayer','${GTM_ID}');`,
            }}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {/* Prevent Next.js router from causing 404 errors in static export */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Disable Next.js router functionality immediately
              (function() {
                // Prevent router from initializing
                var originalNext = window.next;
                Object.defineProperty(window, 'next', {
                  get: function() {
                    if (originalNext && originalNext.router) {
                      // Override router methods
                      originalNext.router.prefetch = function() {};
                      originalNext.router.push = function(url) { window.location.href = url; };
                      originalNext.router.replace = function(url) { window.location.href = url; };
                    }
                    return originalNext;
                  },
                  set: function(value) {
                    originalNext = value;
                    if (value && value.router) {
                      value.router.prefetch = function() {};
                      value.router.push = function(url) { window.location.href = url; };
                      value.router.replace = function(url) { window.location.href = url; };
                    }
                  }
                });

                // Catch and prevent router-related errors
                window.addEventListener('error', function(event) {
                  if (event.message && event.message.includes('__PAGE__.txt')) {
                    event.preventDefault();
                  }
                });

                window.addEventListener('unhandledrejection', function(event) {
                  if (event.reason && event.reason.message &&
                      event.reason.message.includes('__PAGE__.txt')) {
                    event.preventDefault();
                  }
                });
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${montserrat.variable} ${openSans.variable} antialiased`}
      >
        {/* Google Tag Manager (noscript) */}
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            ></iframe>
          </noscript>
        )}
        <SiteAnalytics />
        <SmoothScroll />
        {children}
        <div className="mobile-safari-edge mobile-safari-edge-top" aria-hidden="true" />
        <div className="mobile-safari-edge mobile-safari-edge-bottom" aria-hidden="true" />
      </body>
    </html>
  );
}
