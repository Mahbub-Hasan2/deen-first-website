"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

type Screen = { name: string; text: string; alt: string; image: StaticImageData };

/** The screens of the app behind the app's own round tabs. */
export function Screens({ label, list }: { label: string; list: Screen[] }) {
  const [now, setNow] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (i: number) => {
    setNow(i);
    const tab = tabs.current[i]!;
    tab.focus({ preventScroll: true });
    const row = tab.parentElement!;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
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
      <div className="screens">
        {list.map((s, i) => (
          <div key={s.name} role="tabpanel" id={`screen-${i}`} aria-labelledby={`tab-${i}`} className="screen" data-side={i === now ? undefined : i < now ? "before" : "after"} inert={i !== now}>
            <Image src={s.image} alt={s.alt} sizes="(min-width: 40rem) 21rem, 72vw" className="phone" />
            <p className="mt-7 text-soft lg:mt-0 lg:text-2xl lg:leading-relaxed">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
