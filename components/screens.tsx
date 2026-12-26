"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { doorPath } from "./marks";

const first = 2;

type Screen = { name: string; text: string; alt: string; image: StaticImageData };

/** The screens of the app in a row to swipe, under the app's own round tabs. The one in the middle stands in a lit doorway. It begins with a screen on both sides. */
export function Screens({ label, list }: { label: string; list: Screen[] }) {
  const [now, setNow] = useState(first);
  const [near, setNear] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const row = useRef<HTMLDivElement>(null);
  /** The screen a tab is moving to, so that the ones it passes are not chosen on the way. */
  const goal = useRef<number | null>(null);

  const middle = (box: HTMLElement, child: HTMLElement) =>
    box.scrollTo({ left: child.offsetLeft - (box.clientWidth - child.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  const show = (i: number) => {
    setNow(i);
    middle(tabs.current[i]!.parentElement!, tabs.current[i]!);
  };
  const choose = (i: number) => {
    const box = row.current!;
    show(i);
    tabs.current[i]!.focus({ preventScroll: true });
    goal.current = i;
    middle(box, box.children[i] as HTMLElement);
  };
  /** On phones and tablets the screens are swiped, and the tabs follow the finger. */
  const swiped = () => {
    const box = row.current!;
    const centre = box.scrollLeft + box.clientWidth / 2;
    const away = [...box.children].map((c) => Math.abs((c as HTMLElement).offsetLeft + (c as HTMLElement).offsetWidth / 2 - centre));
    const i = away.indexOf(Math.min(...away));
    if (goal.current === i) goal.current = null;
    if (goal.current === null && i !== now) show(i);
  };
  /** A tap on a screen at the side brings it to the middle. */
  const tapped = (x: number) => {
    const i = [...row.current!.children].findIndex((c) => x > c.getBoundingClientRect().left && x < c.getBoundingClientRect().right);
    if (i >= 0 && i !== now) choose(i);
  };
  useEffect(() => {
    const box = row.current!;
    const start = box.children[first] as HTMLElement;
    box.scrollLeft = start.offsetLeft - (box.clientWidth - start.offsetWidth) / 2;
  }, []);
  const keys: Record<string, number> = { ArrowRight: now + 1, ArrowLeft: now - 1, Home: 0, End: list.length - 1 };

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        className="tabs"
        onKeyDown={(e) => {
          if (!(e.key in keys)) return;
          e.preventDefault();
          choose((keys[e.key] + list.length) % list.length);
        }}
      >
        {list.map((s, i) => (
          <button key={s.name} ref={(b) => void (tabs.current[i] = b)} type="button" role="tab" id={`tab-${i}`} aria-controls={`screen-${i}`} aria-selected={i === now} tabIndex={i === now ? 0 : -1} onClick={() => choose(i)}>
            {s.name}
          </button>
        ))}
      </div>
      <div className="screens-stage">
        <svg viewBox="80 46 230 282" preserveAspectRatio="none" className="screens-door" aria-hidden="true">
          <defs>
            <linearGradient id="doorway" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#FFF9EA" />
              <stop offset="1" stopColor="#FFDC97" />
            </linearGradient>
          </defs>
          <path d={doorPath} fill="url(#doorway)" stroke="#0A6B4F" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="screens-spill" aria-hidden="true" />
        <div ref={row} className="screens" onScroll={swiped} onTouchStart={() => (goal.current = null)} onWheel={() => (goal.current = null)} onClick={(e) => tapped(e.clientX)}>
          {list.map((s, i) => (
            <div key={s.name} role="tabpanel" id={`screen-${i}`} aria-labelledby={`tab-${i}`} className="screen" tabIndex={i === now ? 0 : -1} data-side={i !== now || undefined} inert={i !== now}>
              <p className="screen-text">{s.text}</p>
              <Image src={s.image} alt={s.alt} sizes="(min-width: 100rem) 26rem, (min-width: 64rem) 19rem, 15rem" className="phone" loading={near ? "eager" : "lazy"} onLoad={() => setNear(true)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
