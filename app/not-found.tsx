import Link from "next/link";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import Navbar from "@/components/navbar";
import NotFoundRecord from "./not-found-record";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <Navbar variant="solid" />
      <main className={styles.page}>
        <NotFoundRecord />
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
