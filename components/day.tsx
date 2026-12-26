"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/content/en";
import { doorPath, Land, Stars, wayPath } from "./marks";

/**
 * What the app does, beside its living door (design/SPEC.md, section 4). Choosing one of the five moments
 * lets the day in the door go there. Nothing moves with the scroll.
 */

/** Places of the five prayers on the way, and what the way, the light and the hills are at each of the five moments. */
const prayers = [[80, 242], [113.4, 90.5], [195, 46], [276.6, 90.5], [310, 242]];
const way = [0.017, 0.342, 0.532, 0.663, 1];
/** The prayer that comes next at each moment. The fourth is just before Iftar, so Maghrib is still ahead. */
const next = [1, 2, 3, 3, 0];
const light = [0, 0.25, 0.5, 0.75, 1];
const stars = [0.45, 0, 0, 0.25, 0.95];
const hills = [
  [[58, 74, 99], [28, 50, 71]],
  [[95, 160, 142], [31, 107, 87]],
  [[138, 122, 60], [29, 84, 64]],
  [[107, 47, 74], [51, 31, 62]],
  [[27, 85, 72], [11, 48, 41]],
];
const sunrise = 0.063;
const maghrib = 0.682;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
/** The value of `list` at the moment `f`, between two of its entries. */
const at = (list: number[], f: number) => {
  const i = Math.min(Math.floor(f), list.length - 2);
  return mix(list[i], list[i + 1], f - i);
};

export function Day({ t }: { t: Content["day"] }) {
  const [now, setNow] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  /** Where the day in the door is at this instant, between the moments. */
  const shown = useRef(0);

  useEffect(() => {
    const el = root.current!;
    const layers = el.querySelectorAll<HTMLElement>(".sky");
    const amber = el.querySelector<SVGPathElement>(".way-light")!;
    const sun = el.querySelector<SVGGElement>(".way-sun")!;
    const moon = el.querySelector<SVGGElement>(".way-moon")!;
    const length = amber.getTotalLength();

    const draw = (f: number) => {
      shown.current = f;
      const [back, front] = [0, 1].map((n) => `rgb(${[0, 1, 2].map((c) => Math.round(at(hills.map((m) => m[n][c]), f))).join()})`);
      el.style.cssText = `--back:${back};--front:${front};--share:${at(light, f)};--stars:${at(stars, f)}`;
      layers.forEach((layer, n) => n && (layer.style.opacity = `${clamp(f - n + 1)}`));
      const share = at(way, f);
      amber.style.strokeDasharray = `${share * length} ${length * 2}`;
      const point = amber.getPointAtLength(share * length);
      sun.setAttribute("transform", `translate(${point.x} ${point.y})`);
      sun.style.opacity = `${Math.min(smooth((share - sunrise) / 0.03), smooth((maghrib - share) / 0.018))}`;
      moon.style.opacity = `${smooth(f - 3)}`;
    };

    const from = shown.current;
    if (from === now || matchMedia("(prefers-reduced-motion: reduce)").matches) return draw(now);
    const time = 600 + 150 * Math.abs(now - from);
    let start = 0;
    let frame = requestAnimationFrame(function step(ms) {
      start ||= ms;
      const done = clamp((ms - start) / time);
      draw(mix(from, now, 1 - (1 - done) ** 3));
      if (done < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [now]);

  return (
    <div className="day">
      <div className="day-words">
        <h2 id="day" className="heading">
          {t.label}
        </h2>
        <p className="mt-4 max-w-[26rem] text-soft">{t.hint}</p>
      </div>
      <div ref={root} className="door-box" aria-hidden="true">
        <svg width="0" height="0" className="absolute">
          <clipPath id="door" clipPathUnits="objectBoundingBox">
            <path d={doorPath} transform={`scale(${1 / 230} ${1 / 282}) translate(-80 -46)`} />
          </clipPath>
        </svg>
        <div className="door-view">
          {["dawn", "noon", "afternoon", "dusk", "night"].map((name) => (
            <div key={name} className={`sky sky-${name}`} />
          ))}
          <div className="star-pattern" />
          <Stars className="day-stars" />
          <Land className="door-land" />
        </div>
        <svg viewBox="0 0 390 392" fill="none" className="absolute inset-0 size-full">
          <defs>
            <linearGradient id="spill" x1="0" y1="328" x2="0" y2="390" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFCF73" />
              <stop offset="1" stopColor="#FFCF73" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="spill" d="M96 330H294L346 390H44Z" fill="url(#spill)" />
          <path d={wayPath} className="stroke-tonal" strokeWidth="11" />
          <path d={wayPath} stroke="#D3DFCD" strokeWidth="3" strokeLinecap="round" />
          <path className="way-light" d={wayPath} stroke="#FFB843" strokeWidth="3" strokeLinecap="round" />
          {prayers.map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="8" fill="#fff" stroke="#0A6B4F" strokeWidth="2.5" />
          ))}
          <g className="way-moon">
            <circle cx="195" cy="92" r="20" fill="#FFF1CC" opacity=".14" />
            <circle cx="195" cy="92" r="11.5" fill="#FFF1CC" />
            <circle cx="191.5" cy="89" r="2.4" fill="#E9D9AE" opacity=".6" />
            <circle cx="199" cy="95.5" r="1.7" fill="#E9D9AE" opacity=".6" />
          </g>
          <g className="way-sun">
            <circle r="15" fill="#FFB843" opacity=".22" />
            <circle r="8" fill="#FFB843" stroke="#fff" strokeWidth="2.5" />
          </g>
        </svg>
        {t.prayers.map((p, i) => (
          <p key={p.name} className={`mark mark-${i}`}>
            <b>{p.name}</b> {p.time}
          </p>
        ))}
        {/* The points on the way can be tapped too; the list beside the door is the way in for everyone. */}
        {prayers.map(([x, y], i) => (
          <button key={x} type="button" tabIndex={-1} className="point" style={{ left: `${x / 3.9}%`, top: `${y / 3.92}%` }} onClick={() => setNow(i)} />
        ))}
        {t.moments.map((m, i) => (
          <div key={m.title} className="in-door" data-now={i === now || undefined}>
            <p className="in-door-next">{t.next}</p>
            <p className="in-door-name">{t.prayers[next[i]].name}</p>
            <p className="in-door-time">{t.prayers[next[i]].time}</p>
            <p className="in-door-left">{m.left}</p>
          </div>
        ))}
      </div>

      <ol className="moments">
        {t.moments.map((m, i) => (
          <li key={m.title} data-now={i === now || undefined} data-past={i < now || undefined}>
            <h3>
              <button type="button" aria-expanded={i === now} aria-controls={`moment-${i}`} onClick={() => setNow(i)}>
                <span className="moment-at">{m.at}</span> <span className="moment-title">{m.title}</span>
              </button>
            </h3>
            <div id={`moment-${i}`} className="moment-text">
              <div>
                {/* On small screens the button shows only the time, so its title stands here. */}
                <p className="moment-name" aria-hidden="true">
                  {m.title}
                </p>
                <p>{m.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <noscript>
        <style>{`.moments .moment-text{grid-row:auto;grid-template-rows:1fr;visibility:visible;opacity:1}`}</style>
      </noscript>
    </div>
  );
}
