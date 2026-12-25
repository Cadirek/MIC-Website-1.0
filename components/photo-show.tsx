"use client";

import { useEffect, useRef, useState } from "react";
import { useSay } from "./lang";
import { Photo, type PhotoName } from "./media";

export type ShowPhoto = {
  name: PhotoName;
  alt: string;
  /** Which part stays visible when the photo is cropped, e.g. "50% 62%". */
  position?: string;
};

/** How long each photo stays, in seconds. */
const STAY = 5;

/** How far a finger has to move sideways to change the photo, in pixels. */
const SWIPE = 45;

/**
 * The photos of a position, in the space of one. They change by themselves, and wait while the mouse or keyboard is on
 * them. A single photo stands still. The look is in styles/pages.css, under .jphoto.
 */
export function PhotoShow({ photos }: { photos: ShowPhoto[] }) {
  const t = useSay();
  const finger = useRef({ x: 0, y: 0 });
  const [current, setCurrent] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const count = photos.length;

  useEffect(() => {
    if (count < 2 || waiting) return;
    const timer = setTimeout(() => setCurrent((current + 1) % count), STAY * 1000);
    return () => clearTimeout(timer);
  }, [count, current, waiting]);

  if (count === 1)
    return (
      <div className="jphoto">
        <Photo {...photos[0]} />
      </div>
    );
  return (
    <div
      className="jphoto"
      role="region"
      aria-roledescription={t("สไลด์โชว์", "carousel")}
      aria-label={t("รูปของตำแหน่งนี้", "Photos of this position")}
      onPointerEnter={({ pointerType }) => setWaiting(pointerType === "mouse")}
      onPointerLeave={() => setWaiting(false)}
      onFocus={({ target }) => setWaiting(target.matches(":focus-visible"))}
      onBlur={() => setWaiting(false)}
      onTouchStart={({ touches }) => {
        finger.current = { x: touches[0].clientX, y: touches[0].clientY };
      }}
      onTouchEnd={({ changedTouches }) => {
        const x = changedTouches[0].clientX - finger.current.x;
        const y = changedTouches[0].clientY - finger.current.y;
        if (Math.abs(x) > SWIPE && Math.abs(x) > Math.abs(y)) setCurrent((current + (x < 0 ? 1 : -1) + count) % count);
      }}
    >
      {photos.map((photo, i) => (
        <div className={i === current ? "jshot now" : "jshot"} aria-hidden={i !== current} key={photo.name}>
          <Photo {...photo} eager={i > 0} />
        </div>
      ))}
      <div className="jdots">
        {photos.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-label={t(`ดูรูปที่ ${i + 1} จาก ${count}`, `Show photo ${i + 1} of ${count}`)}
            aria-current={i === current ? "true" : undefined}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
}
