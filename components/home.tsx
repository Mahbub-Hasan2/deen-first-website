import { Fragment } from "react";
import type { Content } from "@/content/en";
import { doc, repo, sections, siteRepo, siteUrl } from "@/lib/site";
import { Features } from "./features";
import { GateDemo } from "./gate-demo";
import { Hero, SiteHeader } from "./hero";
import { GitHubMark, Wordmark } from "./marks";

/** Turns each [part in brackets] into a link, in the order of `links`. */
function Linked({ text, links, className }: { text: string; links: string[]; className?: string }) {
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

const jsonLd = (t: Content) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Deen First",
  description: t.description,
  url: new URL(t.path, siteUrl).href,
  codeRepository: repo,
  license: "https://www.gnu.org/licenses/gpl-3.0.html",
  programmingLanguage: "Kotlin",
  runtimePlatform: "Android",
  isAccessibleForFree: true,
  author: { "@type": "Person", name: "Munir Uddin Mahbub" },
});

export function Home({ t }: { t: Content }) {
  return (
    <div id="top" className="relative">
      <a href="#about" className="fixed top-3 left-3 z-50 -translate-y-20 bg-glow px-4 py-2 text-ink focus:translate-y-0">
        {t.nav.skip}
      </a>
      <SiteHeader t={t} />

      <main>
        <Hero t={t} />

        <section id="about" className="wrap grid gap-x-16 gap-y-10 py-20 sm:py-32 lg:grid-cols-[1.25fr_1fr]">
          <h2 className="max-w-[19ch] text-4xl leading-[1.08] [font-stretch:82%] sm:text-6xl bn:max-w-[21ch] bn:text-[2rem] bn:leading-[1.35] bn:sm:text-5xl bn:sm:leading-[1.35]">
            {t.about.title}
          </h2>
          <div className="max-w-[34rem] space-y-5 lg:pt-3">
            {t.about.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {t.about.slogan && (
              <p lang="bn" className="text-2xl leading-relaxed font-semibold text-emerald">
                {t.about.slogan}
              </p>
            )}
          </div>
        </section>

        <section aria-labelledby="focus" className="bg-deep py-24 text-white sm:py-32">
          <div className="wrap grid items-center gap-16 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <div>
              <h2 id="focus" className="display text-5xl sm:text-7xl bn:text-[2.6rem] bn:sm:text-[3.75rem]">
                {t.focus.title}
              </h2>
              <div className="mt-6 max-w-[32rem] space-y-4 text-haze">
                {t.focus.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <GateDemo t={t.focus.demo} />
          </div>
        </section>

        <Features t={t} />

        <section aria-labelledby="promises" className="bg-sage py-24 sm:py-32">
          <div className="wrap">
            <h2 id="promises" className="display max-w-[14ch] text-5xl sm:text-7xl bn:text-[2.6rem] bn:sm:text-[3.75rem]">
              {t.promises.title}
            </h2>
            <dl className="mt-14 border-t border-ink/20 sm:mt-20">
              {t.promises.list.map(({ name, text }) => (
                <div key={name} className="grid gap-x-16 gap-y-1 border-b border-ink/20 py-6 sm:grid-cols-[1fr_1.35fr] sm:items-baseline sm:py-8">
                  <dt className="text-3xl font-semibold text-emerald [font-stretch:84%] sm:text-4xl">{name}</dt>
                  <dd className="max-w-[36rem]">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 max-w-[46rem] text-soft">
              <Linked text={t.promises.internet} links={[doc(t.promises.privacyPath)]} className="text-emerald" />
            </p>
          </div>
        </section>

        <section id="open-source" className="wrap py-24 sm:py-36">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
            <h2 className="display text-5xl sm:text-7xl bn:text-[2.6rem] bn:sm:text-[3.75rem]">{t.source.title}</h2>
            <div className="max-w-[38rem]">
              <div className="space-y-4">
                {t.source.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <a
                href={repo}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-emerald px-7 py-4 font-semibold text-white transition-colors hover:bg-deep focus-visible:outline-emerald"
              >
                <GitHubMark className="size-5" />
                {t.source.button}
              </a>
              <ul className="mt-14 divide-y divide-line border-y border-line">
                {t.source.help.map((h) => (
                  <li key={h.path} className="py-5">
                    <a href={doc(h.path)} className="link text-xl font-semibold text-emerald">
                      {h.label}
                    </a>
                    <p className="mt-1 text-soft">{h.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-night py-14 text-haze">
        <div className="wrap">
          <div className="flex flex-wrap items-start justify-between gap-x-16 gap-y-8">
            <div>
              <a href="#top" aria-label={t.nav.top} className="inline-block text-white">
                <Wordmark />
              </a>
              <p className="mt-3 max-w-[24rem]">{t.footer.text}</p>
            </div>
            <nav aria-label={t.nav.footer} className="-mx-3 flex flex-wrap">
              {[...sections(t), { href: doc(t.promises.privacyPath), label: t.nav.privacy }, { href: repo, label: "GitHub" }].map((l) => (
                <a key={l.label} href={l.href} className="px-3 py-2 transition-colors hover:text-white">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <p className="mt-12 text-base">
            <Linked text={t.footer.note} links={["https://tanzil.net", siteRepo]} />
          </p>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(t)) }} />
    </div>
  );
}
