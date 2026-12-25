"use client";

import { useId, useState } from "react";

const goals = [
  { name: "Quran", detail: "2 pages" },
  { name: "Istighfar", detail: "100 times" },
  { name: "Durood", detail: "33 times" },
];

const outer = "M3 113V48C3 28 20 15 42 4C64 15 81 28 81 48V113Z";
const inner = "M9 107V49C9 32 23 22 42 11C61 22 75 32 75 49V107Z";

/** The lock screen of the app in small: light rises in the door as the day's goals are done. */
export function GateDemo() {
  const [done, setDone] = useState([false, false, false]);
  const clip = useId();
  const count = done.filter(Boolean).length;
  const open = count === goals.length;

  return (
    <div className="grid items-center gap-10 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-14">
      <svg viewBox="0 0 84 116" className="mx-auto w-44 sm:w-full" aria-hidden="true">
        <defs>
          <clipPath id={clip}>
            <path d={inner} />
          </clipPath>
          <linearGradient id={`${clip}l`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#FFF6DF" />
            <stop offset="1" stopColor="#FFD98A" />
          </linearGradient>
        </defs>
        <path d={inner} fill="#8FD9BC" opacity=".09" />
        <g clipPath={`url(#${clip})`}>
          <rect
            className="door-level"
            x="9"
            y="11"
            width="66"
            height="96"
            fill={`url(#${clip}l)`}
            style={{ transform: `translateY(${96 * (1 - count / goals.length)}px)` }}
          />
        </g>
        <path d={outer} fill="none" stroke="#8FD9BC" strokeWidth="2.4" strokeLinejoin="round" />
      </svg>

      <div>
        <p role="status" className="min-h-[3.8em] sm:min-h-[3.75em] sm:content-end text-3xl leading-tight font-semibold text-balance [font-stretch:86%] sm:text-4xl">
          {open ? "Today’s goals are done. Your apps are open until midnight." : "Your own goals for today come first, then this app."}
        </p>
        <fieldset className="mt-6">
          <legend className="text-haze">Try it: tick what is done.</legend>
          <div className="mt-2 divide-y divide-white/15">
            {goals.map((g, i) => (
              <label
                key={g.name}
                className="flex cursor-pointer items-center gap-4 py-4 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-mint"
              >
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={done[i]}
                  onChange={() => setDone(done.map((d, j) => (j === i ? !d : d)))}
                />
                <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-mint text-deep transition-colors peer-checked:bg-mint">
                  <svg viewBox="0 0 16 16" className={`size-4 ${done[i] ? "" : "opacity-0"}`} aria-hidden="true">
                    <path d="m3 8.5 3.2 3.2L13 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-xl font-medium">{g.name}</span>
                <span className="ml-auto text-haze">{g.detail}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
