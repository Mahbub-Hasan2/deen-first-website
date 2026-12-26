"use client";

import { useEffect, useRef } from "react";
import type { Content } from "@/content/en";
import { Land, Stars, wayPath } from "./marks";

/**
 * The page opens under a wide sky. Scrolling closes it to the living door of the app (design/SPEC.md, section 4),
 * and from there a day passes in it, from Fajr to Isha. Only this file moves anything with the scroll.
 */

/** Places of the five prayers on the way, and what the way, the light and the hills are at each of the five moments. */
const prayers = [[80, 242], [113.4, 90.5], [195, 46], [276.6, 90.5], [310, 242]];
const way = [0.017, 0.342, 0.532, 0.764, 1];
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

/** Where the words stand beside the door and not below it: on wide screens, and on a phone held sideways. As in globals.css. */
const beside = "(min-width: 64rem), (min-width: 40rem) and (max-height: 32rem)";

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

export function Day({ t, children }: { t: Content["day"]; children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current!;
    const get = <T extends Element = HTMLElement>(name: string) => el.querySelector<T>(name)!;
    const stage = get(".stage");
    const view = get(".window");
    const sky = get(".skies");
    const layers = [...sky.children] as HTMLElement[];
    const starry = get<SVGElement>(".day-stars");
    const land = get<SVGElement>(".day-land");
    const box = get(".door-box");
    const amber = get<SVGPathElement>(".way-light");
    const sun = get<SVGGElement>(".way-sun");
    const words = get(".hero");
    const texts = get(".moments");
    const items = [...texts.children] as HTMLElement[];
    const rising = get(".day-sun");
    const moon = get<SVGElement>(".way-moon");
    const length = amber.getTotalLength();
    const calm = matchMedia("(prefers-reduced-motion: reduce)");

    let w = 0, h = 0, u = 1, ox = 0, oy = 0, clear = 0, shown = NaN, active = -2, frame = 0, last = 0;

    const measure = () => {
      w = stage.clientWidth;
      h = stage.clientHeight;
      // The sky fills the screen also when a phone's browser hides its bars; the door and the words stay in what is always seen.
      const seen = el.offsetHeight / 5.9;
      const wide = matchMedia(beside).matches;
      u = wide ? Math.min((w * 0.46) / 390, (seen * 0.88) / 392) : Math.min((w * 0.98) / 390, (seen * 0.52) / 370);
      ox = w * (wide ? 0.71 : 0.5) - 195 * u;
      const free = seen - 392 * u - Math.max(...items.map((n) => n.offsetHeight));
      oy = wide ? seen / 2 - 206 * u : Math.max(seen * 0.02, free * 0.42);
      texts.style.top = wide ? "" : `${oy + 392 * u}px`;
      // On a low screen the sun stays further down, so that it is never behind the words.
      clear = words.offsetTop + words.offsetHeight + 88;
      box.style.cssText = `--u:${u}px;left:${ox}px;top:${oy}px`;
      shown = NaN;
      ask();
    };

    const draw = (y: number) => {
      if (!w || !h) return;
      let z = clamp((y / h - 0.12) / 0.78);
      let q = clamp((y / h - 0.95) / 0.85, 0, 4);
      if (calm.matches) {
        z = z < 0.5 ? 0 : 1;
        q = Math.round(q);
      }
      const e = z * z * (3 - 2 * z);
      const i = Math.floor(q);
      const f = i + smooth((q - i - 0.22) / 0.56);

      // The door: first so large that the whole screen is inside it, at last in its place.
      const huge = 1.2 * Math.max(w / (230 * u), h / (150 * u));
      const s = u * Math.pow(huge, 1 - e);
      const cx = mix(w / 2, ox + 195 * u, e);
      const cy = mix(h / 2, oy + 231 * u, e);
      const p = (x: number, yy: number) => `${(cx + (x - 195) * s).toFixed(1)} ${(cy + (yy - 231) * s).toFixed(1)}`;
      view.style.clipPath = z === 0 ? "none" : `path("M${p(96, 328)}C${p(87, 328)} ${p(80, 321)} ${p(80, 312)}L${p(80, 150.8)}C${p(80, 98.4)} ${p(130.6, 77.4)} ${p(195, 46)}C${p(259.4, 77.4)} ${p(310, 98.4)} ${p(310, 150.8)}L${p(310, 312)}C${p(310, 321)} ${p(303, 328)} ${p(294, 328)}Z")`;

      // What is seen of the scene fills the part of the door that is on the screen.
      const l = Math.max(0, cx - 115 * s), r = Math.min(w, cx + 115 * s);
      const top = Math.max(0, cy - 185 * s), bottom = Math.min(h, cy + 97 * s);
      sky.style.transform = `translate(${l}px,${top}px) scale(${(r - l) / w},${(bottom - top) / h})`;
      const shrink = Math.max((r - l) / w, (bottom - top) / h);
      starry.style.cssText = `transform:translate(${(l + r - w * shrink) / 2}px,${top}px) scale(${shrink});--thick:${1 / shrink};opacity:${at(stars, f)}`;
      const landHeight = mix(h * 0.27, 60 * s, smooth(e * 1.4 - 0.4));
      const [back, front] = [0, 1].map((n) => `rgb(${[0, 1, 2].map((c) => Math.round(at(hills.map((m) => m[n][c]), f))).join()})`);
      land.style.cssText = `transform:translate(${l - 1}px,${bottom - landHeight + 1}px) scale(${(r - l + 2) / w},${landHeight / h});--back:${back};--front:${front};--share:${at(light, f)}`;
      layers.forEach((layer, n) => n && (layer.style.opacity = `${clamp(f - n + 1)}`));

      rising.style.cssText = `transform:translate(${(l + r) / 2}px,${Math.max(bottom - landHeight * mix(0.66, 0.5, e), mix(clear, 0, e))}px);opacity:${1 - smooth(e * 1.6)}`;
      words.style.opacity = `${1 - smooth((y / h - 0.1) / 0.24)}`;

      // Around the door.
      box.style.opacity = `${smooth((e - 0.9) / 0.1)}`;
      box.style.setProperty("--share", `${at(light, f)}`);
      const share = at(way, f);
      amber.style.strokeDasharray = `${share * length} ${length * 2}`;
      const point = amber.getPointAtLength(share * length);
      sun.setAttribute("transform", `translate(${point.x} ${point.y})`);
      sun.style.opacity = `${Math.min(smooth((share - sunrise) / 0.03), smooth((maghrib - share) / 0.03))}`;
      moon.style.opacity = `${smooth(f - 3)}`;

      const now = e < 0.86 ? -1 : Math.round(f);
      if (now !== active) {
        active = now;
        el.querySelectorAll<HTMLElement>("[data-at]").forEach((n) => n.toggleAttribute("data-now", Number(n.dataset.at) === now));
      }
    };

    // The scene follows the scroll a little softly, and rests when it has arrived.
    const step = (time: number) => {
      frame = 0;
      const goal = clamp(-el.getBoundingClientRect().top, 0, el.offsetHeight);
      const soft = Number.isNaN(shown) || calm.matches ? 1 : 1 - Math.exp(-Math.min(time - last, 50) / 85);
      last = time;
      const next = Number.isNaN(shown) ? goal : mix(shown, goal, soft);
      const done = Math.abs(goal - next) < 0.4;
      const value = done ? goal : next;
      if (value !== shown) draw(value);
      shown = value;
      if (!done) frame = requestAnimationFrame(step);
    };
    const ask = () => {
      if (frame) return;
      last = performance.now() - 16;
      frame = requestAnimationFrame(step);
    };

    measure();
    const size = new ResizeObserver(measure);
    size.observe(stage);
    addEventListener("scroll", ask, { passive: true });
    return () => {
      size.disconnect();
      removeEventListener("scroll", ask);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={root} className="day" aria-label={t.label}>
      <div className="stage">
        <div className="window" aria-hidden="true">
          <div className="skies">
            {["dawn", "noon", "afternoon", "dusk", "night"].map((name) => (
              <div key={name} className={`sky sky-${name}`} />
            ))}
          </div>
          <div className="star-pattern" />
          <Stars className="day-stars" />
          <div className="day-sun" />
          <Land className="day-land" />
        </div>

        <div className="door-box" aria-hidden="true">
          <svg viewBox="0 0 390 392" fill="none" className="absolute inset-0 size-full">
            <defs>
              <linearGradient id="spill" x1="0" y1="328" x2="0" y2="390" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFCF73" />
                <stop offset="1" stopColor="#FFCF73" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path className="spill" d="M96 330H294L346 390H44Z" fill="url(#spill)" />
            <path d={wayPath} stroke="#fff" strokeWidth="11" />
            <path d={wayPath} stroke="#E1EADC" strokeWidth="3" strokeLinecap="round" />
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
          {t.moments.map((m, i) => (
            <div key={m.title} className="in-door" data-at={i}>
              <p className="in-door-next">{t.next}</p>
              <p className="in-door-name">{t.prayers[(i + 1) % 5].name}</p>
              <p className="in-door-time">{t.prayers[(i + 1) % 5].time}</p>
              <p className="in-door-left">{m.left}</p>
            </div>
          ))}
        </div>

        <ol className="moments">
          {t.moments.map((m, i) => (
            <li key={m.title} data-at={i}>
              <h2 className="heading">{m.title}</h2>
              <p className="mt-4 max-w-[31rem] text-soft lg:mt-6 lg:text-xl lg:leading-relaxed">{m.text}</p>
            </li>
          ))}
        </ol>

        {/* On arrival the page is a door in a white wall, and it opens. */}
        <svg className="arrival" viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path fill="#fff" fillRule="evenodd" d="M-3000 -3000H3000V3000H-3000ZM-99 97C-108 97 -115 90 -115 81V-80.2C-115 -132.6 -64.4 -153.6 0 -185C64.4 -153.6 115 -132.6 115 -80.2V81C115 90 108 97 99 97Z" />
        </svg>
      </div>

      {children}
      <div id="features" className="absolute top-[95svh]" />
      <noscript>
        <style>{`.day{height:auto;padding-top:calc(100svh + 2rem)}.stage{position:static;height:auto;overflow:visible}.window{height:100svh}.door-box,.arrival{display:none}.moments{position:static;width:auto;max-width:40rem;margin:0 auto;padding:0 1.25rem}.moments li{opacity:1;position:static;translate:none;transform:none;margin:4rem 0}`}</style>
      </noscript>
    </section>
  );
}
