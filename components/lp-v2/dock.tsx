"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Height of the mobile sticky header, and the band the dock occupies. */
const HEADER_PX = 65;
const DOCK_PX = 80;

/**
 * Mobile CTA bar (CSS shows it under 760px only). Appears once the hero
 * buttons (`startId`) have scrolled under the header, and hides again when the
 * closing CTA (`endId`) reaches the bottom band, so the two never double up.
 */
export function Dock({ startId, endId, children }: { startId: string; endId: string; children: ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const start = document.getElementById(startId);
    const end = document.getElementById(endId);
    if (!start || !end) return;
    let pastStart = false;
    let beforeEnd = true;
    const startIO = new IntersectionObserver(
      ([e]) => {
        pastStart = !e.isIntersecting && e.boundingClientRect.top < (e.rootBounds?.top ?? 0);
        setShow(pastStart && beforeEnd);
      },
      { rootMargin: `-${HEADER_PX}px 0px 0px 0px` },
    );
    const endIO = new IntersectionObserver(
      ([e]) => {
        beforeEnd = !e.isIntersecting && e.boundingClientRect.top >= (e.rootBounds?.bottom ?? 0);
        setShow(pastStart && beforeEnd);
      },
      { rootMargin: `0px 0px -${DOCK_PX}px 0px` },
    );
    startIO.observe(start);
    endIO.observe(end);
    return () => {
      startIO.disconnect();
      endIO.disconnect();
    };
  }, [startId, endId]);

  return <div className={show ? "dock show" : "dock"}>{children}</div>;
}
