import { Fragment } from "react";
import type { Content } from "@/content/en";
import { creators } from "@/content/creators";
import { topics, type Lang } from "@/content/topics";
import { doc, repo, sections, siteRepo, topicPath } from "@/lib/site";
import { Land, Stars, Wordmark } from "./marks";

/** Turns each [part in brackets] into a link, in the order of `links`. */
export function Linked({ text, links, className }: { text: string; links: string[]; className?: string }) {
  return text.split(/[[\]]/).map((part, i) =>
    i % 2 ? (
      <a key={i} href={links[(i - 1) / 2]} className={`link ${className ?? ""}`}>
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** The day ends as it began, under the same sky. */
export function SiteFooter({ t, home = true }: { t: Content; home?: boolean }) {
  return (
  <footer className="night-end relative overflow-clip text-white">
    <div className="relative pt-28 pb-[clamp(14rem,24vw,24rem)] sm:pt-40">
      <Stars className="absolute inset-0 size-full opacity-90" />
      <Land fade className="night-land" />
      <div className="wrap relative text-center">
        <p className="display mx-auto max-w-[11ch] text-[clamp(3rem,8vw,6.5rem)] sm:max-w-[16ch] bn:max-w-[13ch] bn:text-[clamp(2.3rem,6vw,4.8rem)] bn:sm:max-w-[9em]">{t.slogan}</p>
        <p className="mx-auto mt-6 max-w-[26rem] text-xl text-balance text-glow sm:text-2xl">{t.footer.wish}</p>
      </div>
    </div>
    <div className="night-ground">
      <div className="wrap pb-12">
      <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-6 pt-4">
        <a href={home ? "#top" : t.path} aria-label={t.nav.top} className="-m-2 p-2">
          <Wordmark light />
        </a>
        <nav aria-label={t.nav.footer} className="-mx-3 flex flex-wrap">
          {[...sections(t, home), { href: doc(t.promises.privacyPath), label: t.nav.privacy }, { href: topicPath(t.path, "share"), label: creators[t.lang as Lang].name }, { href: repo, label: "GitHub" }].map((l) => (
            <a key={l.label} href={l.href} className="px-3 py-2.5 underline-offset-8 hover:underline">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <nav aria-label={t.topics.title} className="-mx-3 mt-4 flex flex-wrap text-base text-haze">
        {topics.map((x) => (
          <a key={x.slug} href={topicPath(t.path, x.slug)} className="px-3 py-2 underline-offset-8 hover:underline">
            {x[t.lang as Lang].name}
          </a>
        ))}
      </nav>
      <p className="mt-6 max-w-[46rem] text-base text-haze">
        {t.footer.text} <Linked text={t.footer.note} links={["https://tanzil.net", siteRepo]} />
      </p>
      </div>
    </div>
  </footer>
  );
}
