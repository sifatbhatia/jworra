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
      <svg className={styles.actionInk} aria-hidden="true" focusable="false" fill="none" opacity="0">
        <rect width="100%" height="100%" rx="1.7rem" pathLength="100" />
      </svg>
      <FaArrowRight size={12} className={styles.actionArrow} aria-hidden="true" />
      <span className={styles.actionGlow} aria-hidden="true" />
    </a>
  );
}

// A checked-in vector, read only during static export. Keep it inline so mobile
// WebKit runs the CSS entrance on the document timeline, not the image timeline.
const wordmarkSvg = readFileSync(join(process.cwd(), "public", "dialogxe-wordmark-spray.svg"), "utf8")
  .replace('role="img" aria-label="Dialogxe"', 'id="dialogxe-entrance-art" aria-hidden="true" focusable="false"')
  .replace(".down,.up,.drip{", "#dialogxe-entrance-art .down,#dialogxe-entrance-art .up,#dialogxe-entrance-art .drip{")
  .replace(".up{", "#dialogxe-entrance-art .up{")
  .replace(".drip{stroke-dasharray:110", "#dialogxe-entrance-art .drip{stroke-dasharray:110")
  .replace("animation:pass", "animation:dialogxe-spray-pass")
  .replace("animation:run", "animation:dialogxe-spray-run")
  .replace("@keyframes pass", "@keyframes dialogxe-spray-pass")
  .replace("@keyframes run", "@keyframes dialogxe-spray-run")
  .replace("dialogxe-spray-pass .31s", "dialogxe-spray-pass .43s")
  .replace(".26s both", ".8s both")
  .replace("animation-delay:.59s;animation-duration:.32s", "animation-delay:1.43s;animation-duration:.48s")
  .replace("dialogxe-spray-run .44s", "dialogxe-spray-run .54s")
  .replace(".745s both", "1.74s both");

export default function DialogxePage() {
  return (
    <div className={styles.page}>
      <Navbar variant="solid" />
      <main>
        <section className={styles.hero} aria-labelledby="dialogxe-title">
          <div className={styles.heroMedia} aria-hidden="true" />
          <div className={styles.heroCopy}>
            <h1 id="dialogxe-title" className={styles.wordmark} aria-label="Dialogxe">
              <span className={styles.logoImage} dangerouslySetInnerHTML={{ __html: wordmarkSvg }} />
            </h1>
            <p className={styles.heroDescription}>
              <span>Independent</span>{" "}<span>record label</span>{" "}<span>by J. Worra</span>
            </p>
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
