"use client";

import Image from "next/image";
import { memo, useEffect, useState } from "react";
import still from "./not-found-record-still.svg";
import styles from "./not-found.module.css";

// Keep both SVG layers mounted when pause changes; replacing innerHTML
// would reset the animation clock to zero instead of freezing the current angle.
const Pressing = memo(function Pressing({ svg }: { svg: string }) {
  return <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
});

export default function NotFoundRecord() {
  const [art, setArt] = useState("");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const controller = new AbortController();
    let pressing: Promise<string> | undefined;

    function load() {
      // Reuse only the build-hashed, local still. Mounting it here keeps its
      // two moving layers on the document timeline, inside the fixed tilt.
      pressing ??= fetch(still.src, {
        mode: "same-origin",
        redirect: "error",
        cache: "force-cache",
        signal: controller.signal,
      })
        .then((response) =>
          response.ok && response.headers.get("content-type")?.startsWith("image/svg+xml")
            ? response.text()
            : "",
        )
        .catch(() => "");
      void pressing.then((svg) => {
        if (!controller.signal.aborted && motion.matches) setArt(svg);
      });
    }

    function onChange() {
      if (motion.matches) load();
      else setArt("");
    }

    if (motion.matches) load();
    motion.addEventListener("change", onChange);
    return () => {
      controller.abort();
      motion.removeEventListener("change", onChange);
    };
  }, []);

  const action = paused ? "Resume record" : "Pause record";
  return (
    <div className={styles.record}>
      {art ? (
        <button
          type="button"
          aria-label={action}
          title={action}
          data-paused={paused}
          onClick={() => setPaused((value) => !value)}
        >
          <Pressing svg={art} />
        </button>
      ) : (
        <Image alt="" src={still} unoptimized loading="eager" draggable={false} />
      )}
    </div>
  );
}
