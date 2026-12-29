import { Fragment } from "react";
import type { Content } from "@/content/en";
import { privacy } from "@/content/privacy";
import type { Lang } from "@/content/topics";
import { topicPath } from "@/lib/site";
import { SiteFooter } from "./footer";
import { SiteHeader } from "./hero";
import { Stars } from "./marks";

/** The little Markdown the policy is written in. */
function Rich({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|\*.+?\*|\[.+?\]\(.+?\))/).map((part, i) => {
    const link = /^\[(.+)\]\((.+)\)$/.exec(part);
    if (link)
      return (
        <a key={i} href={link[2]} className="link text-emerald">
          {link[1]}
        </a>
      );
    if (part.startsWith("**"))
      return (
        <strong key={i} className="font-semibold text-emerald">
          {part.slice(2, -2)}
        </strong>
      );
    if (part.startsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function PrivacyPage({ t }: { t: Content }) {
  const p = privacy[t.lang as Lang];
  return (
    <div id="top" className="relative">
      <a href="#policy" className="fixed top-3 left-3 z-50 -translate-y-20 bg-glow px-4 py-2 text-ink focus:translate-y-0">
        {t.nav.skip}
      </a>
      <SiteHeader t={t} home={false} otherHref={topicPath(t.other.href, "privacy")} />

      <main>
        <div className="sky-dawn relative overflow-clip text-white">
          <Stars className="day-stars" />
          <div className="wrap relative pt-32 pb-16 sm:pt-44 sm:pb-24">
            <h1 className="display text-[clamp(2.4rem,10.4vw,5rem)] bn:text-[clamp(2rem,8.8vw,4rem)]">{p.heading}</h1>
            <p className="mt-5 max-w-[42rem] text-lg sm:text-xl">{p.lead}</p>
          </div>
        </div>
        <section id="policy" className="wrap py-16 sm:py-24">
          <ul className="max-w-[46rem] space-y-6">
            {p.list.map(({ text, more }) => (
              <li key={text}>
                <Rich text={text} />
                {more && (
                  <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-emerald">
                    {more.map((m) => (
                      <li key={m}>
                        <Rich text={m} />
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-10 max-w-[46rem] space-y-4 border-t border-line-strong pt-8">
            {[p.website, p.full, p.contact].filter(Boolean).map((x) => (
              <p key={x}>
                <Rich text={x} />
              </p>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter t={t} home={false} />
    </div>
  );
}
