"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

type Screen = { name: string; text: string; alt: string; image: StaticImageData };

/** The screens of the app behind the app's own round tabs. */
export function Screens({ label, list }: { label: string; list: Screen[] }) {
  const [now, setNow] = useState(0);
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
    if (box.scrollWidth <= box.clientWidth) return;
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
      <div ref={row} className="screens" onScroll={swiped} onTouchStart={() => (goal.current = null)} onWheel={() => (goal.current = null)}>
        {list.map((s, i) => (
          <div key={s.name} role="tabpanel" id={`screen-${i}`} aria-labelledby={`tab-${i}`} className="screen" tabIndex={i === now ? 0 : -1} data-side={i === now ? undefined : i < now ? "before" : "after"} inert={i !== now}>
            <Image src={s.image} alt={s.alt} sizes="(min-width: 64rem) 21rem, 17rem" className="phone" loading={near ? "eager" : "lazy"} onLoad={() => setNear(true)} />
            <p className="mt-6 text-center text-balance text-soft lg:text-left lg:text-pretty lg:mt-0 lg:text-2xl lg:leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
