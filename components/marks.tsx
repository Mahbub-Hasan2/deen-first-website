/** The door of the app, drawn on a 108-unit grid. Artwork: CC BY-NC-SA 4.0. */
export function OpenDoor({ className, moving = false }: { className?: string; moving?: boolean }) {
  return (
    <svg viewBox="21 19 66 56" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="door-light" gradientUnits="userSpaceOnUse" cx="54" cy="68" r="44">
          <stop stopColor="#fff" />
          <stop offset=".45" stopColor="#FFE88F" />
          <stop offset="1" stopColor="#FFAE1F" />
        </radialGradient>
      </defs>
      <path fill="url(#door-light)" d="M36.5 75V48C36.5 34.8 43.5 31.68 54 24C64.5 31.68 71.5 34.8 71.5 48V75Z" />
      <path fill="#06332A" d="M56.1 39.2A10.26 10.26 0 1 0 62.9 54.54A8.64 8.64 0 1 1 56.1 39.2Z" />
      <path className={moving ? "leaf-left" : undefined} fill="#22C08C" d="M34.9 75V48C34.5 35 29.5 26 25 19.5V85Z" />
      <path className={moving ? "leaf-right" : undefined} fill="#22C08C" d="M73.1 75V48C73.5 35 78.5 26 83 19.5V85Z" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5 text-xl font-semibold whitespace-nowrap [font-stretch:88%]">
      {/* The mark of the app icon: a D whose first stroke is lit. Artwork: CC BY-NC-SA 4.0. */}
      <svg viewBox="32.5 31 43 46" className="h-7 w-auto" aria-hidden="true">
        <path fill="#FFC24D" d="M32.5 31H43.5V77H32.5Z" />
        <path fill="#fff" d="M48 31H52.5A23 23 0 0 1 52.5 77H48V66H52.5A12 12 0 0 0 52.5 42H48Z" />
      </svg>
      Deen First
    </span>
  );
}

export function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden="true">
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}
