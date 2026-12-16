"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { flushSync } from "react-dom";

export type ReelItem = { amount: number; label: string; image: number };
export type ReelText = {
  carousel: string;
  group: string;
  keys: string;
  previous: string;
  next: string;
  show: string;
  amountLabel: string;
};

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const SLIDE: KeyframeAnimationOptions = { duration: 310, easing: "cubic-bezier(.22,.7,.25,1)", fill: "forwards" };
/** A swipe must travel this far, mostly sideways, to count. */
const SWIPE_PX = 32;
/** Cards exposed to assistive tech: the three the desktop layout shows. */
const SHOWN = 3;

/**
 * Past-settlement carousel, circular: 3 cards on desktop, 2 on tablet, 1 on
 * mobile (CSS --per). Every card stays mounted, so photos load once. The belt
 * lists the cards in circular order starting one before `current`, and CSS
 * parks that first card out of view to the left. A one-card move animates
 * the belt by one card, then, in the same frame, reorders the cards and
 * drops the animation, so nothing jumps. Jumps (dots) and reduced motion
 * swap instantly. Needs at least SHOWN + 1 items.
 */
export function SettlementReel({ items, t }: { items: ReelItem[]; t: ReelText }) {
  const count = items.length;
  const [current, setCurrent] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const belt = useRef<HTMLUListElement>(null);
  const animation = useRef<Animation | null>(null);
  const grip = useRef<{ x: number; y: number; id: number } | null>(null);

  // Leaving mid-slide: stop without touching state.
  useEffect(
    () => () => {
      const running = animation.current;
      if (!running) return;
      running.onfinish = null;
      running.cancel();
    },
    [],
  );

  const show = (index: number) => {
    setCurrent(index);
    setAnnouncement(`${items[index].label}, ${money.format(items[index].amount)}`);
  };

  const slide = (delta: number) => {
    const el = belt.current;
    if (!el || animation.current || delta === 0) return;
    const target = (((current + delta) % count) + count) % count;
    if (Math.abs(delta) !== 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show(target);
      return;
    }
    const [first, second] = el.children;
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const rest = new DOMMatrixReadOnly(getComputedStyle(el).transform).m41;
    const running = el.animate(
      [{ transform: `translateX(${rest}px)` }, { transform: `translateX(${rest - delta * step}px)` }],
      SLIDE,
    );
    animation.current = running;
    running.onfinish = () => {
      flushSync(() => show(target)); // new order is in the DOM before the next paint…
      running.cancel(); // …and the belt is back at its resting offset.
      animation.current = null;
    };
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    slide(e.key === "ArrowRight" ? 1 : -1);
  };
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    grip.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = grip.current;
    if (!start || start.id !== e.pointerId) return;
    grip.current = null;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.25) slide(dx < 0 ? 1 : -1);
  };

  const order = items.map((_, i) => (current - 1 + i + count) % count);

  return (
    <>
      <div className="reel" role="group" aria-roledescription={t.carousel} aria-label={t.group} onKeyDown={onKeyDown}>
        <div
          className="window"
          tabIndex={0}
          aria-label={t.keys}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (grip.current = null)}
        >
          <ul className="belt" ref={belt}>
            {order.map((index, slot) => {
              const item = items[index];
              return (
                <li key={index} className="win" aria-hidden={slot < 1 || slot > SHOWN || undefined}>
                  <div className="duo">
                    {(["a", "b"] as const).map((side) => (
                      <Image
                        key={side}
                        src={`/lp-v2/pairs/${item.image}${side}.webp`}
                        alt=""
                        width={352}
                        height={352}
                        sizes="(max-width: 760px) 45vw, 18vw"
                        // Off-screen cards slide in on demand: have them ready.
                        loading="eager"
                        fetchPriority="low"
                        draggable={false}
                      />
                    ))}
                  </div>
                  <div className="winText">
                    <b>{t.amountLabel}</b>
                    <strong>{money.format(item.amount)}</strong>
                    <div className="category">{item.label}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <button type="button" className="cycle previous" aria-label={t.previous} onClick={() => slide(-1)}>
          <Chevron direction="left" />
        </button>
        <button type="button" className="cycle next" aria-label={t.next} onClick={() => slide(1)}>
          <Chevron direction="right" />
        </button>
      </div>
      <div className="pager">
        <div className="ticks">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${t.show} ${item.label}, ${money.format(item.amount)}`}
              aria-pressed={current === i}
              onClick={() => slide(i - current)}
            />
          ))}
        </div>
        <span className="tally">
          {current + 1} / {count}
        </span>
      </div>
      <div className="audible" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      width="25"
      height="25"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={direction === "right" ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7"} />
    </svg>
  );
}
