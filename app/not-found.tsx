import Image from "next/image";
import Link from "next/link";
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
            Off the record
          </h1>
          <Link href="/">Back home</Link>
        </div>
      </main>
    </>
  );
}
