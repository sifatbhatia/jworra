import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import Navbar from "@/components/navbar";
import record from "./not-found-record.svg";
import still from "./not-found-record-still.svg";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <Navbar variant="solid" />
      <main className={styles.page}>
        {/* Choose in the document: embedded SVGs can miss the motion preference. */}
        <picture className={styles.record}>
          <source media="(prefers-reduced-motion: no-preference)" srcSet={record.src} />
          <Image alt="" src={still} unoptimized loading="eager" draggable={false} />
        </picture>
        <div className={styles.caption}>
          <h1>
            <span className="sr-only">404: Page not found. </span>
            Off the <span className={styles.accent}>Record</span>
          </h1>
          <p>
            That route isn&apos;t in the crate. Jump straight to releases, tour dates, and label dispatches.
          </p>
          <div className={styles.actions}>
            <Link href="/" className={styles.home}>
              Back Home <FaArrowRight size={11} aria-hidden="true" />
            </Link>
            <Link href="/music" className={styles.music}>
              <FaPlay size={9} aria-hidden="true" /> Stream Music
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
