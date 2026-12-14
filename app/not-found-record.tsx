"use client";

import Image from "next/image";
import { memo, type PointerEvent, useEffect, useId, useRef, useState } from "react";
import still from "./not-found-record-still.svg";
import styles from "./not-found.module.css";

// Keep both SVG layers mounted when pause changes; replacing innerHTML
// would reset the animation clock to zero instead of freezing the current angle.
const Pressing = memo(function Pressing({ svg }: { svg: string }) {
  return <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
});

type Drag = {
  id: number;
  startX: number;
  startY: number;
  plane: DOMMatrixReadOnly;
  angle: number | null;
};

// Undo the artwork's tilt before measuring the hand's angle around its spindle.
function angleAt(event: PointerEvent<HTMLButtonElement>, plane: DOMMatrixReadOnly) {
  const { x, y } = new DOMPoint(event.clientX, event.clientY).matrixTransform(plane);
  return Math.hypot(x, y) < 42 ? null : Math.atan2(y, x);
}

// Seek the grooves and label together. Wrapping the playhead also handles
// negative turns through zero and crossing the -pi/pi seam.
function scrub(button: HTMLButtonElement, turns: number) {
  const layers = Array.from(button.querySelectorAll(".jwv-spin")).flatMap((layer) => layer.getAnimations());
  const period = Number(layers[0]?.effect?.getComputedTiming().duration);
  if (!period) return;
  const time = Number(layers[0].currentTime) + turns * period;
  const position = ((time % period) + period) % period;
  for (const layer of layers) layer.currentTime = position;
}

export default function NotFoundRecord() {
  const helpId = useId();
  const [art, setArt] = useState("");
  const [paused, setPaused] = useState(false);

  const drag = useRef<Drag | null>(null);
  const moved = useRef(false);

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return;
    moved.current = false;
    const pose = event.currentTarget.querySelector<SVGGElement>(".jwv-pose");
    const plane = pose?.getScreenCTM()?.inverse();
    if (!plane) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      plane,
      angle: angleAt(event, plane),
    };
  }

  function moveDrag(event: PointerEvent<HTMLButtonElement>) {
    const hand = drag.current;
    if (!hand || hand.id !== event.pointerId) return;
    if (!moved.current) {
      if (Math.hypot(event.clientX - hand.startX, event.clientY - hand.startY) < 5) return;
      moved.current = true;
      event.currentTarget.dataset.scrubbing = "true";
    }
    const angle = angleAt(event, hand.plane);
    if (angle !== null && hand.angle !== null) {
      scrub(event.currentTarget, (angle - hand.angle) / (2 * Math.PI));
    }
    hand.angle = angle;
  }

  function endDrag(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.scrubbing;
  }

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
      else {
        drag.current = null;
        setArt("");
      }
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
          title={`${action}. Drag or use left and right arrows to scrub.`}
          aria-describedby={helpId}
          data-paused={paused}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onClick={(event) => {
            if (moved.current && event.detail !== 0) return;
            setPaused((value) => !value);
          }}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            scrub(event.currentTarget, event.key === "ArrowLeft" ? -1 / 24 : 1 / 24);
          }}
        >
          <Pressing svg={art} />
        </button>
      ) : (
        <Image alt="" src={still} unoptimized loading="eager" draggable={false} />
      )}
      <span id={helpId} hidden>
        Drag or use the left and right arrow keys to scrub the record.
      </span>
    </div>
  );
}
