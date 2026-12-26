import Image, { type StaticImageData } from "next/image";
import type { Content } from "@/content/en";
import { repo, sections } from "@/lib/site";
import { GitHubMark, Land, Stars, Wordmark } from "./marks";

export function SiteHeader({ t, home = true, otherHref = t.other.href }: { t: Content; home?: boolean; otherHref?: string }) {
  return (
    <header className="bar">
      <a href={home ? "#top" : t.path} aria-label={t.nav.top} className="rounded-full p-2 max-sm:[&_span>span]:hidden">
        <Wordmark light />
      </a>
      <nav aria-label={t.nav.main} className="flex items-center text-base max-[25rem]:text-sm">
        {sections(t, home).map((s) => (
          <a key={s.href} href={s.href} className="px-2 py-3 whitespace-nowrap underline-offset-8 hover:underline max-[25rem]:px-1 sm:px-4">
            {s.label}
          </a>
        ))}
        {/* A plain link: each language is a document of its own, with its own lang and font. */}
        <a
          href={otherHref}
          lang={t.other.lang}
          hrefLang={t.other.lang}
          className="ml-1 inline-flex min-h-11 items-center rounded-full bg-white/15 px-4 whitespace-nowrap max-[25rem]:px-2.5 transition-colors hover:bg-white hover:text-ink sm:ml-3"
        >
          {t.other.label}
        </a>
      </nav>
    </header>
  );
}

/** The app rises behind the hills where the sun does. */
export function Hero({ t, screen, alt }: { t: Content; screen: StaticImageData; alt: string }) {
  return (
    <div className="hero beside sky-dawn">
      <div className="star-pattern" />
      <Stars className="day-stars" />
      <div className="hero-words wrap text-white">
        <h1 className="display whole-lines whitespace-pre-line text-[clamp(2.1rem,min(10.8vw,11.5svh),7rem)] bn:text-[clamp(2rem,min(10.4vw,11.5svh),6.2rem)] bn:sm:text-[clamp(2rem,min(10vw,11.5svh),6.2rem)] lg:text-[min(5.6vw,5.25rem)] bn:lg:text-[min(5.6vw,5.25rem)]">
          {t.hero.title}
        </h1>
        <p className="mt-5 text-lg sm:mt-6 sm:text-xl lg:text-[1.35rem]">{t.hero.text}</p>
        <a href={repo} className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-semibold text-deep transition hover:bg-glow active:scale-[0.97] focus-visible:outline-white">
          <GitHubMark className="size-5" />
          {t.hero.button}
        </a>
        <p className="mt-3 text-base">{t.hero.status}</p>
      </div>
      <div className="hero-stage">
        <div className="hero-sun" />
        <Land className="hero-land hero-land-back" />
        <Image src={screen} alt={alt} sizes="(min-width: 100rem) 28rem, 20rem" loading="eager" fetchPriority="high" className="phone hero-phone" />
        <Land className="hero-land hero-land-front" />
      </div>
    </div>
  );
}
