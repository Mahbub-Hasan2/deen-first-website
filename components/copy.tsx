"use client";

import { useState } from "react";

/** Copies a text, and says so on the button and to screen readers. */
export function Copy({ text, label, done, about, className }: { text: string; label: string; done: string; about?: string; className: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Browsers inside other apps, such as Facebook's, may not allow the clipboard.
      const box = document.createElement("textarea");
      box.value = text;
      document.body.append(box);
      box.select();
      const ok = document.execCommand("copy");
      box.remove();
      if (!ok) return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };
  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{copied ? done : label}</span>
      {about && <span className="sr-only">: {about}</span>}
    </button>
  );
}
