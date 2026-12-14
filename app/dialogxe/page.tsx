import Image from "next/image";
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

export default function DialogxePage() {
  return (
    <div className={styles.page}>
      <Navbar variant="solid" />
      <main>
        <section className={styles.hero} aria-labelledby="dialogxe-title">
          <div className={styles.heroMedia} aria-hidden="true" />
          <div className={styles.heroCopy}>
            <svg className={styles.logoFilter} width="0" height="0" aria-hidden="true" focusable="false">
              <filter id="dialogxe-dark-ink" colorInterpolationFilters="sRGB">
                <feColorMatrix type="matrix" values="0 0 0 0 .98  -.88 .88 0 0 .94  -.90 .90 0 0 .90  0 0 0 1 0" />
              </filter>
            </svg>
            <h1 id="dialogxe-title" className={`${styles.wordmark} ${styles.reveal} ${styles.delayOne}`}>
              <Image src="/dialogxe-logo-transparent.png" alt="Dialogxe" width={1900} height={486} priority className={styles.logoImage} />
            </h1>
            <p className={`${styles.heroDescription} ${styles.reveal} ${styles.delayTwo}`}>Independent record label by J. Worra</p>
            <div className={`${styles.actions} ${styles.reveal} ${styles.delayFour}`}>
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
