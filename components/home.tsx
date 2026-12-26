import Image from "next/image";
import type { Content } from "@/content/en";
import { creators } from "@/content/creators";
import { topics, type Lang } from "@/content/topics";
import { doc, repo, siteUrl, topicPath } from "@/lib/site";
import { Day } from "./day";
import { GateDemo } from "./gate-demo";
import { Linked, SiteFooter } from "./footer";
import { Hero, SiteHeader } from "./hero";
import { GitHubMark } from "./marks";
import { Screens } from "./screens";
import { images } from "./screens/index";
import { TopicLinks } from "./topic";

/** In the order of `screens.list` in the texts. */
const order = ["today", "quran", "prayer", "amal", "progress", "focus"] as const;

const jsonLd = (t: Content) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "Deen First", url: siteUrl, inLanguage: ["en", "bn"] },
    {
      "@type": "MobileApplication",
      name: "Deen First",
      description: t.description,
      url: new URL(t.path, siteUrl).href,
      inLanguage: t.lang,
      operatingSystem: "Android 8.0 or later",
      applicationCategory: "LifestyleApplication",
      featureList: topics.map((x) => x[t.lang as Lang].name),
      isAccessibleForFree: true,
      license: "https://www.gnu.org/licenses/gpl-3.0.html",
      sameAs: repo,
      author: { "@type": "Person", name: "Munir Uddin Mahbub" },
    },
  ],
});

export function Home({ t }: { t: Content }) {
  const { invite } = creators[t.lang as Lang];
  const shown = images[t.lang as keyof typeof images];
  return (
    <div id="top" className="relative">
      <a href="#about" className="fixed top-3 left-3 z-50 -translate-y-20 bg-glow px-4 py-2 text-ink focus:translate-y-0">
        {t.nav.skip}
      </a>
      <SiteHeader t={t} />

      <main>
        <Hero t={t} screen={shown.today} alt={t.screens.list[0].alt} />

        <section id="about" className="about">
          <div className="about-words">
            <h2 className="heading">{t.about.title}</h2>
            <ul className="thoughts">
              {t.about.moments.map(([thought, then]) => (
                <li key={thought}>
                  <span>{thought}</span> <span>{then}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="answer focus">
            <div className="star-pattern" />
            <div className="answer-words">
              <p className="answer-title">{t.about.answer}</p>
              <p className="mt-4 text-haze">{t.about.text}</p>
            </div>
            <div className="answer-stage">
              <Image src={shown.quran} alt={t.screens.list[1].alt} sizes="(min-width: 100rem) 28rem, 20rem" className="phone" />
            </div>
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
          <Screens label={t.screens.title} list={t.screens.list.map((s, i) => ({ ...s, image: shown[order[i]] }))} />
        </section>

        <section aria-labelledby="topics" className="wrap pb-20 sm:pb-32">
          <h2 id="topics" className="heading mb-8 text-center sm:mb-12">
            {t.topics.title}
          </h2>
          <TopicLinks t={t} />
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

        <section aria-labelledby="creators" className="focus panel relative mb-3 overflow-clip text-center text-white sm:mb-4">
          <div className="star-pattern" />
          <div className="relative">
            <h2 id="creators" className="heading">
              {invite.title}
            </h2>
            <p className="mx-auto mt-5 max-w-[36rem] text-balance text-haze lg:text-xl lg:leading-relaxed">{invite.text}</p>
            <a href={topicPath(t.path, "share")} className="mt-9 inline-flex rounded-full bg-white px-7 py-4 font-semibold text-deep transition hover:bg-glow active:scale-[0.97] focus-visible:outline-white">
              {invite.button}
            </a>
          </div>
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

      <SiteFooter t={t} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(t)) }} />
    </div>
  );
}
