import { Fragment } from "react";
import type { Content } from "@/content/en";
import { repo, sections } from "@/lib/site";
import { GitHubMark, OpenDoor, Wordmark } from "./marks";

export function SiteHeader({ t }: { t: Content }) {
  return (
    <header className="wrap absolute inset-x-0 top-0 z-20 flex items-center justify-between py-5 sm:py-7 text-white">
      <a href="#top" aria-label={t.nav.top} className="-m-1 p-1 max-sm:[&_span]:gap-0 max-sm:[&_span]:text-[0px]">
        <Wordmark />
      </a>
      <nav aria-label={t.nav.main} className="flex items-center gap-1 text-base sm:gap-3">
        {sections(t).map((s) => (
          <a key={s.href} href={s.href} className="px-1.5 py-3 whitespace-nowrap text-haze transition-colors hover:text-white sm:px-3">
            {s.label}
          </a>
        ))}
        {/* A plain link: each language is a document of its own, with its own lang and font. */}
        <a href={t.other.href} lang={t.other.lang} hrefLang={t.other.lang} className="px-1.5 py-3 whitespace-nowrap text-white underline-offset-4 hover:underline sm:px-3">
          {t.other.label}
        </a>
        <a href={repo} aria-label={t.nav.github} className="-mr-2 p-3 text-haze transition-colors hover:text-white max-sm:hidden">
          <GitHubMark className="size-6" />
        </a>
      </nav>
    </header>
  );
}

export function Hero({ t }: { t: Content }) {
  return (
    <div className="hero bg-night text-white">
      <div className="wrap relative z-10 pt-[calc(6rem+clamp(1rem,6svh,5rem))]">
        <div className="lg:max-w-[50vw]">
          <h1 className="display text-[clamp(3.6rem,17vw,7.5rem)] max-lg:text-center lg:text-[min(10.2vw,19svh)] bn:text-[clamp(2.9rem,13.5vw,6rem)] bn:lg:text-[min(7.6vw,14svh)]">
            {t.hero.title.map((line, i) => (
              <Fragment key={line}>
                {i > 0 && <br className="max-lg:hidden" />} {line}
              </Fragment>
            ))}
          </h1>
          <p className="mt-7 max-w-[27rem] text-lg text-haze max-lg:mx-auto max-lg:text-center sm:text-xl">
            {t.hero.text}
          </p>
        </div>
      </div>

      <div className="hero-light" aria-hidden="true" />
      <OpenDoor moving className="hero-door" />
    </div>
  );
}
