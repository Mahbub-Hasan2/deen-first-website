"use client";

import { useId, useState } from "react";
import type { Content } from "@/content/en";
import { AppTile } from "./marks";

const outer = "M3 113V48C3 28 20 15 42 4C64 15 81 28 81 48V113Z";
const inner = "M7 109V48.5C7 31 22 20 42 9.5C62 20 77 31 77 48.5V109Z";

/** The lock screen of the app: the next goal stands in the door, and light rises as the goals are done. */
export function GateDemo({ t }: { t: Content["focus"]["demo"] }) {
  const goals = t.goals;
  const [done, setDone] = useState([false, false, false]);
  const id = useId();
  const count = done.filter(Boolean).length;
  const open = count === goals.length;
  const next = goals.find((_, i) => !done[i]);

  return (
    <div className="grid grid-cols-[8.75rem_minmax(0,1fr)] items-center gap-x-6 gap-y-6 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:gap-x-14 sm:gap-y-5" data-open={open || undefined}>
      <div className="gate relative w-full sm:row-span-2" aria-hidden="true">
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
        <div className={`absolute inset-x-0 top-[27%] text-center sm:top-[34%] transition-colors duration-500 ${count > 1 ? "text-ink" : "text-white"}`}>
          {next ? (
            <div key={next.name} className="gate-goal">
              <p className="text-xl leading-tight font-semibold [font-stretch:90%] sm:text-3xl bn:text-lg bn:sm:text-2xl">{next.name}</p>
              <p className={`max-sm:text-base ${count > 1 ? "" : "text-glow"}`}>{next.detail}</p>
            </div>
          ) : (
            <AppTile className="gate-app mx-auto w-[34%] max-sm:mt-3" />
          )}
        </div>
      </div>

      <p role="status" className="text-2xl leading-tight font-semibold text-balance [font-stretch:92%] sm:min-h-[2.4em] sm:self-end sm:text-3xl sm:content-end bn:text-xl bn:leading-[1.45] bn:sm:min-h-[2.9em] bn:sm:text-[1.6rem]">
        {open ? t.open : t.closed}
      </p>
        <fieldset className="max-sm:col-span-2 sm:self-start">
          <legend className="text-haze">{t.hint}</legend>
          <div className="mt-2 divide-y divide-white/15">
            {goals.map((g, i) => (
              <label key={g.name} className="flex cursor-pointer items-center gap-4 py-4 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-mint">
                <input type="checkbox" className="peer sr-only" checked={done[i]} onChange={() => setDone(done.map((d, j) => (j === i ? !d : d)))} />
                <svg viewBox="0 0 40 40" className="goal-ring size-10 shrink-0" data-done={done[i] || undefined} aria-hidden="true">
                  <circle cx="20" cy="20" r="17" fill="none" stroke="#2D6852" strokeWidth="3.5" />
                  <circle className="goal-fill" cx="20" cy="20" r="17" fill="none" stroke="#8FD9BC" strokeWidth="3.5" strokeLinecap="round" pathLength="1" transform="rotate(-90 20 20)" />
                  <path className="goal-tick" d="m13 20.5 4.800 4.800L27.500 15.5" fill="none" stroke="#8FD9BC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
                </svg>
                <span className="text-xl font-medium">{g.name}</span>
                <span className="ml-auto text-haze">{g.detail}</span>
              </label>
            ))}
          </div>
        </fieldset>
    </div>
  );
}
