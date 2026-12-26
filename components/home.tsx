import { Fragment } from "react";
import type { Content } from "@/content/en";
import { doc, repo, sections, siteRepo, siteUrl } from "@/lib/site";
import { Day } from "./day";
import { GateDemo } from "./gate-demo";
import { Hero, SiteHeader } from "./hero";
import { GitHubMark, Land, Stars, Wordmark } from "./marks";
import { Screens } from "./screens";
import amalBn from "./screens/amal-bn.png";
import amal from "./screens/amal.png";
import focusBn from "./screens/focus-bn.png";
import focus from "./screens/focus.png";
import prayerBn from "./screens/prayer-bn.png";
import prayer from "./screens/prayer.png";
import progressBn from "./screens/progress-bn.png";
import progress from "./screens/progress.png";
import quranBn from "./screens/quran-bn.png";
import quran from "./screens/quran.png";
import todayBn from "./screens/today-bn.png";
import today from "./screens/today.png";

/** In the order of `screens.list` in the texts. */
const images = { en: [today, quran, prayer, amal, progress, focus], bn: [todayBn, quranBn, prayerBn, amalBn, progressBn, focusBn] };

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
        <Hero t={t} screen={images[t.lang as keyof typeof images][0]} alt={t.screens.list[0].alt} />

        <section id="about" className="wrap py-20 sm:py-32">
          <h2 className="heading text-center">{t.about.title}</h2>
          <ul className="said mx-auto mt-10 max-w-[52rem] sm:mt-14">
            {t.about.moments.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <div className="mx-auto mt-10 max-w-[42rem] text-center sm:mt-14">
            <p className="text-3xl leading-tight font-semibold text-balance text-emerald [font-stretch:92%] sm:text-[2.75rem] bn:text-[1.7rem] bn:leading-snug bn:sm:text-4xl">{t.about.answer}</p>
            <p className="mt-5 text-balance text-soft lg:text-xl lg:leading-relaxed">{t.about.text}</p>
          </div>
        </section>

        <section id="features" aria-labelledby="day" className="panel bg-tonal">
          <h2 id="day" className="heading mb-8 max-w-[18ch] lg:mb-12">
            {t.day.label}
          </h2>
          <Day t={t.day} />
        </section>

        <section aria-labelledby="focus" className="focus panel relative mt-3 overflow-clip text-white sm:mt-4">
          <div className="star-pattern" />
          <div className="relative grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.45fr]">
            <div>
              <h2 id="focus" className="heading">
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

        <section aria-labelledby="screens" className="overflow-clip py-20 sm:py-32">
          <h2 id="screens" className="heading wrap mb-8 text-center sm:mb-10">
            {t.screens.title}
          </h2>
          <Screens label={t.screens.title} list={t.screens.list.map((s, i) => ({ ...s, image: images[t.lang as keyof typeof images][i] }))} />
        </section>

        <section aria-labelledby="promises" className="wrap pb-20 sm:pb-36">
          <h2 id="promises" className="heading max-w-[16ch]">
            {t.promises.title}
          </h2>
          <dl className="mt-10 grid gap-x-16 sm:mt-16 sm:grid-cols-2 sm:gap-y-6">
            {t.promises.list.map(({ name, text }) => (
              <div key={name} className="border-t border-line-strong py-6 sm:pt-7 sm:pb-10">
                <dt className="text-3xl font-semibold text-emerald [font-stretch:92%] sm:text-[2.75rem] sm:leading-tight bn:text-2xl bn:sm:text-4xl">{name}</dt>
                <dd className="mt-1 max-w-[30rem] text-soft sm:mt-3 lg:text-xl lg:leading-relaxed">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-[46rem] text-soft">
            <Linked text={t.promises.internet} links={[doc(t.promises.privacyPath)]} className="text-emerald" />
          </p>
        </section>

        <section id="open-source" className="panel mb-3 bg-tonal sm:mb-4">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
            <h2 className="heading">{t.source.title}</h2>
            <div className="max-w-[38rem]">
              <div className="space-y-4">
                {t.source.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <a href={repo} className="mt-8 inline-flex items-center gap-3 rounded-full bg-emerald px-7 py-4 font-semibold text-white transition hover:bg-deep active:scale-[0.97] focus-visible:outline-emerald">
                <GitHubMark className="size-5" />
                {t.source.button}
              </a>
              <ul className="mt-14 divide-y divide-line-strong border-y border-line-strong">
                {t.source.help.map((h) => (
                  <li key={h.path} className="relative py-5">
                    <a href={doc(h.path)} className="link text-xl font-semibold text-emerald after:absolute after:inset-0">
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

      {/* The day ends as it began, under the same sky. */}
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
            <a href="#top" aria-label={t.nav.top} className="-m-2 p-2">
              <Wordmark light />
            </a>
            <nav aria-label={t.nav.footer} className="-mx-3 flex flex-wrap">
              {[...sections(t), { href: doc(t.promises.privacyPath), label: t.nav.privacy }, { href: repo, label: "GitHub" }].map((l) => (
                <a key={l.label} href={l.href} className="px-3 py-2.5 underline-offset-8 hover:underline">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <p className="mt-6 max-w-[46rem] text-base text-haze">
            {t.footer.text} <Linked text={t.footer.note} links={["https://tanzil.net", siteRepo]} />
          </p>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(t)) }} />
    </div>
  );
}
