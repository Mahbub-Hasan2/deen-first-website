import type { Content } from "@/content/en";
import { repo, sections } from "@/lib/site";
import { GitHubMark, Land, Stars, Wordmark } from "./marks";

export function SiteHeader({ t }: { t: Content }) {
  return (
    <header className="wrap absolute inset-x-0 top-0 z-20 flex items-center justify-between py-4 text-white sm:py-6">
      <a href="#top" aria-label={t.nav.top} className="-m-2 p-2 max-sm:[&_span>span]:hidden">
        <Wordmark light />
      </a>
      <nav aria-label={t.nav.main} className="flex items-center text-base max-[22rem]:text-sm">
        {sections(t).map((s) => (
          <a key={s.href} href={s.href} className="px-2 py-3 whitespace-nowrap underline-offset-8 hover:underline max-[22rem]:px-1 sm:px-4">
            {s.label}
          </a>
        ))}
        {/* A plain link: each language is a document of its own, with its own lang and font. */}
        <a
          href={t.other.href}
          lang={t.other.lang}
          hrefLang={t.other.lang}
          className="ml-1 inline-flex min-h-11 items-center rounded-full border border-white/45 px-3.5 whitespace-nowrap max-[22rem]:px-2.5 transition-colors hover:bg-white hover:text-ink sm:ml-3"
        >
          {t.other.label}
        </a>
      </nav>
    </header>
  );
}

export function Hero({ t }: { t: Content }) {
  return (
    <div className="hero sky-dawn">
      <div aria-hidden="true">
        <div className="star-pattern" />
        <Stars className="day-stars" />
        <div className="day-sun" />
        <Land className="hero-land" />
      </div>
      <div className="hero-words wrap text-center text-white">
      <h1 className="display mx-auto max-w-[11ch] text-[clamp(3.3rem,min(14vw,15svh),8rem)] sm:max-w-[16ch] bn:max-w-[13ch] bn:text-[clamp(2.5rem,min(10.5vw,12.5svh),6.4rem)] bn:sm:max-w-[9em]">
        {t.hero.title}
      </h1>
      <p className="mx-auto mt-5 max-w-[31rem] text-lg text-balance sm:mt-7 sm:text-xl">{t.hero.text}</p>
      <a href={repo} className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-semibold text-deep transition hover:bg-glow active:scale-[0.97] focus-visible:outline-white sm:mt-9">
        <GitHubMark className="size-5" />
        {t.hero.button}
      </a>
      <p className="mx-auto mt-3 max-w-[22rem] text-base text-balance sm:max-w-none">{t.hero.status}</p>
      </div>
    </div>
  );
}
