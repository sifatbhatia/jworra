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
            <h1 id="dialogxe-title" className={styles.wordmark}>
              <Image src="/dialogxe-wordmark-spray.svg" alt="Dialogxe" width={1900} height={486} priority unoptimized className={styles.logoImage} />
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
