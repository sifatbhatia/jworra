import { readFileSync } from "node:fs";
import { join } from "node:path";
import { FaArrowRight } from "react-icons/fa";
import Catalog from "./catalog";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import styles from "./dialogxe.module.css";

function ActionLink({ children, href, secondary = false, textLink = false }: { children: React.ReactNode; href: string; secondary?: boolean; textLink?: boolean }) {
  const external = href.startsWith("http");
  return (
    <a className={`${styles.action} ${secondary ? styles.actionSecondary : ""} ${textLink ? styles.actionTextLink : ""}`} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
      <span className={styles.actionText}>{children}</span>
      <FaArrowRight size={12} className={styles.actionArrow} aria-hidden="true" />
      <span className={styles.actionGlow} aria-hidden="true" />
    </a>
  );
}

// Both checked-in assets travel in the static export. The backdrop has no
// separate fetch or fade, and WebKit runs the spray on the page timeline.
const heroBackground = readFileSync(join(process.cwd(), "public", "dialogxe-hero-crossing.webp"), "base64");
const wordmarkSvg = readFileSync(join(process.cwd(), "public", "dialogxe-wordmark-spray.svg"), "utf8")
  .replace('role="img" aria-label="Dialogxe"', 'id="dialogxe-entrance-art" aria-hidden="true" focusable="false"')
  .replace(/<style>[\s\S]*?<\/style>/, `<style>
    @media (prefers-reduced-motion: no-preference) {
      #dialogxe-entrance-art .down, #dialogxe-entrance-art .up {
        stroke-dasharray: 620 620;
        animation: dialogxe-spray-pass .31s cubic-bezier(.32,.04,.29,1) .84s both;
      }
      #dialogxe-entrance-art .up {
        animation: dialogxe-spray-pass .32s cubic-bezier(.38,0,.24,1) 1.17s both;
      }
      #dialogxe-entrance-art .drip {
        stroke-dasharray: 110 110;
        animation: dialogxe-spray-run .44s cubic-bezier(.26,.12,.22,1) 1.325s both;
      }
      @keyframes dialogxe-spray-pass { from { stroke-dashoffset: 620; } to { stroke-dashoffset: 0; } }
      @keyframes dialogxe-spray-run { from { stroke-dashoffset: 110; } to { stroke-dashoffset: 0; } }
    }
  </style>`);

export default function DialogxePage() {
  return (
    <div className={styles.page}>
      <Navbar variant="solid" />
      <main>
        <section className={styles.hero} aria-labelledby="dialogxe-title">
          <div
            className={styles.heroMedia}
            aria-hidden="true"
            style={{ backgroundImage: `url("data:image/webp;base64,${heroBackground}")` }}
          />
          <div className={styles.heroCopy}>
            <h1 id="dialogxe-title" className={styles.wordmark}>
              <span className="sr-only">Dialogxe</span>
              <span className={styles.logoImage} dangerouslySetInnerHTML={{ __html: wordmarkSvg }} />
            </h1>
            <p className={styles.heroDescription}>Independent record label by J. Worra</p>
            <div className={styles.actions}>
              <ActionLink href="https://open.spotify.com/album/4Ktfjs4DfhzMJ1gcK6NS91">Listen to the EP</ActionLink>
              <ActionLink href="#releases" secondary>View releases</ActionLink>
            </div>
          </div>
        </section>

        <Catalog />
      </main>
      <Footer />
    </div>
  );
}
