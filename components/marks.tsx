/** Shapes of the app: the door from design/SPEC.md and the icon from docs/brand. Artwork: CC BY-NC-SA 4.0. */

import { brand } from "@/lib/site";

/** The living door and the way of the day around it, on the app's canvas of 390 by 392 units. */
export const wayPath = "M80 242V150.8C80 98.4 130.6 77.4 195 46C259.4 77.4 310 98.4 310 150.8V242";
export const doorPath = "M96 328C87 328 80 321 80 312V150.8C80 98.4 130.6 77.4 195 46C259.4 77.4 310 98.4 310 150.8V312C310 321 303 328 294 328Z";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 text-xl font-semibold whitespace-nowrap [font-stretch:92%]">
      {/* A D whose first stroke is lit. */}
      <svg viewBox="32.5 31 43 46" className="h-7 w-auto" aria-hidden="true">
        <path fill={light ? "#FFC24D" : "#FFB52E"} d="M32.5 31H43.5V77H32.5Z" />
        <path fill={light ? "#fff" : "#0A6B4F"} d="M48 31H52.5A23 23 0 0 1 52.5 77H48V66H52.5A12 12 0 0 0 52.5 42H48Z" />
      </svg>
      <span>{brand.en}</span>
    </span>
  );
}

/** The hills at the foot of the door, 234 units wide, with the path that takes on light. */
export function Land({ className, fade = false }: { className?: string; fade?: boolean }) {
  return (
    <svg viewBox="78 270 234 60" className={className} preserveAspectRatio="none" aria-hidden="true">
      {fade && (
        <linearGradient id="path-fades" x1="0" y1="306" x2="0" y2="330" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFD98A" />
          <stop offset="1" stopColor="#FFD98A" stopOpacity="0" />
        </linearGradient>
      )}
      <path className="hill" fill="var(--back)" d="M78 296C112 280 150 288 196 297S276 281 312 290V332H78Z" />
      <g className="hill hill-near">
        <path fill="var(--front)" d="M78 312C124 296 168 304 214 309S284 298 312 303V332H78Z" />
        <path className="land-path" fill={fade ? "url(#path-fades)" : "#FFD98A"} d="M207 306.5C214 312 184 315 178 321C176 324 172 328 168 332H232C226 328 212 325 210 321C209 316 220 312 211 306.7Z" />
      </g>
    </svg>
  );
}

const starDots = [
  [70, 50, 2], [86, 34, 1.5], [152, 38, 2.2], [170, 58, 1.5], [38, 76, 2], [24, 114, 1.5], [202, 86, 2.2], [212, 126, 1.5], [16, 154, 2],
  [218, 168, 2], [58, 98, 1.4], [128, 22, 1.6], [106, 70, 1.4], [186, 24, 1.6], [48, 20, 1.6], [12, 40, 1.6], [224, 46, 1.8], [140, 104, 1.3], [92, 128, 1.3], [178, 142, 1.4],
];

/** Dots keep their size on the screen, however large the sky is. */
export function Stars({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 234 282" className={className} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {starDots.map(([x, y, r]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y}h.01`} stroke="#FFF6DF" style={{ strokeWidth: `calc(${r * 1.5}px * var(--thick, 1))` }} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

/** The sign of an app that waits; no real app is named. */
export function AppTile({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="13" fill="#0A6B4F" />
      <path d="M19 15.5v17a1 1 0 0 0 1.5.9l13.6-8.5a1 1 0 0 0 0-1.7L20.5 14.7a1 1 0 0 0-1.5.8Z" fill="#fff" />
    </svg>
  );
}

export function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}
