"use client";

import { useId, useState } from "react";
import type { Content } from "@/content/en";
import { AppTile } from "./marks";

const outer = "M3 113V48C3 28 20 15 42 4C64 15 81 28 81 48V113Z";
const inner = "M7 109V48.5C7 31 22 20 42 9.5C62 20 77 31 77 48.5V109Z";

/** The lock screen of the app, to try out: the next goal stands in the door, and light rises as the goals are done. */
export function GateDemo({ t }: { t: Content["focus"]["demo"] }) {
  const goals = t.goals;
  const [done, setDone] = useState([false, false, false]);
  const id = useId();
  const count = done.filter(Boolean).length;
  const open = count === goals.length;
  const next = goals.find((_, i) => !done[i]);

  return (
    <div className="gate-phone" data-open={open || undefined} style={{ "--lit": count / goals.length } as React.CSSProperties}>
      <p className="gate-app-name">
        <AppTile className="size-8" />
        {open ? t.opened : t.waits}
      </p>
      <p role="status" className="gate-says">
        {open ? t.open : t.closed}
      </p>

      <div className="gate" aria-hidden="true">
        <svg viewBox="0 0 84 136" className="w-full overflow-visible">
          <defs>
            <clipPath id={`${id}c`}>
              <path d={inner} />
            </clipPath>
            <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#FFF4D9" />
              <stop offset="1" stopColor="#FFB843" />
            </linearGradient>
            <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#FFCF73" stopOpacity=".7" />
              <stop offset="1" stopColor="#FFCF73" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="gate-spill" d="M4 114H80L104 136H-20Z" fill={`url(#${id}s)`} />
          <path d={inner} fill="#06291F" />
          <g clipPath={`url(#${id}c)`}>
            <rect className="gate-level" x="6" y="9" width="72" height="101" fill={`url(#${id}l)`} style={{ transform: `translateY(${101 * (1 - (0.06 + (0.94 * count) / goals.length))}px)` }} />
          </g>
          <path d={outer} fill="none" stroke="#8FD9BC" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
        <div className={`absolute inset-x-0 top-[36%] text-center transition-colors duration-500 ${count > 1 ? "text-ink" : "text-white"}`}>
          {next ? (
            <div key={next.name} className="gate-goal">
              <p className="text-2xl leading-tight font-semibold [font-stretch:90%] bn:text-[1.35rem] bn:leading-snug">{next.name}</p>
              <p className={`text-base ${count > 1 ? "" : "text-glow"}`}>{next.detail}</p>
            </div>
          ) : (
            <AppTile className="gate-app mx-auto w-[36%]" />
          )}
        </div>
      </div>

      <fieldset className="gate-goals">
        <legend>{t.hint}</legend>
        {goals.map((g, i) => (
          <label key={g.name}>
            <input type="checkbox" className="sr-only" checked={done[i]} onChange={() => setDone(done.map((d, j) => (j === i ? !d : d)))} />
            <svg viewBox="0 0 40 40" className="goal-ring size-8 shrink-0" data-done={done[i] || undefined} aria-hidden="true">
              <circle cx="20" cy="20" r="17" fill="none" stroke="#6FAE95" strokeWidth="3.5" />
              <circle className="goal-fill" cx="20" cy="20" r="17" fill="none" stroke="#8FD9BC" strokeWidth="3.5" strokeLinecap="round" pathLength="1" transform="rotate(-90 20 20)" />
              <path className="goal-tick" d="m13 20.5 4.800 4.800L27.500 15.5" fill="none" stroke="#8FD9BC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
            </svg>
            <span className="font-semibold">{g.name}</span>
            <span className="ml-auto text-haze">{g.detail}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
