import Image from "next/image";
import type { Content } from "@/content/en";
import { creators } from "@/content/creators";
import { topics, type Lang } from "@/content/topics";
import { brand, doc, repo, siteUrl, topicPath } from "@/lib/site";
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
    { "@type": "WebSite", name: brand.en, alternateName: Object.values(brand).slice(1), url: siteUrl, inLanguage: ["en", "bn"] },
    {
      "@type": "MobileApplication",
      name: brand[t.lang as Lang],
      alternateName: Object.values(brand).filter((name) => name !== brand[t.lang as Lang]),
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

        <section id="features" aria-labelledby="day" className="panel day-panel bg-tonal">
          <Day t={t.day} />
        </section>

        <section aria-labelledby="focus" className="focus panel relative mt-3 overflow-clip text-white sm:mt-4">
          <div className="star-pattern" />
          <div className="relative isolate grid items-center gap-x-20 gap-y-12 md:grid-cols-[1.15fr_1fr] md:gap-x-10 lg:gap-x-20">
            <div>
              <h2 id="focus" className="heading">
                {t.focus.title}
              </h2>
              <p className="mt-6 max-w-[34rem] text-haze lg:mt-8">{t.focus.text[0]}</p>
              <p className="mt-6 max-w-[34rem] border-t border-white/20 pt-6 text-haze">{t.focus.text[1]}</p>
            </div>
            <GateDemo t={t.focus.demo} />
          </div>
        </section>

        <section aria-labelledby="screens" className="overflow-clip pt-20 pb-14 sm:pt-28 sm:pb-20">
          <h2 id="screens" className="heading wrap mb-7 text-center sm:mb-9">
            {t.screens.title}
          </h2>
          <Screens label={t.screens.title} list={t.screens.list.map((s, i) => ({ ...s, image: shown[order[i]] }))} />
        </section>

        <section aria-labelledby="topics" className="wrap pb-20 sm:pb-28">
          <h2 id="topics" className="heading mb-8 text-center md:mb-14">
            {t.topics.title}
          </h2>
          <TopicLinks t={t} />
        </section>

        <section aria-labelledby="promises" className="panel promises mb-3 sm:mb-4">
          <h2 id="promises" className="heading">
            {t.promises.title}
          </h2>
          <dl>
            {t.promises.list.map(({ name, text }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <p>
            <Linked text={t.promises.internet} links={[topicPath(t.path, "privacy")]} className="text-emerald" />
          </p>
        </section>

        <section aria-labelledby="creators" className="focus panel invite mb-3 text-white sm:mb-4">
          <div className="star-pattern" />
          <div className="relative">
            <h2 id="creators" className="heading">
              {invite.title}
            </h2>
            <p className="mx-auto mt-5 max-w-[34rem] text-balance text-haze lg:mx-0 lg:text-xl lg:leading-relaxed lg:text-pretty">{invite.text}</p>
            <a href={topicPath(t.path, "share")} className="mt-8 inline-flex rounded-full bg-white px-7 py-4 font-semibold text-deep transition hover:bg-glow active:scale-[0.97] focus-visible:outline-white">
              {invite.button}
            </a>
          </div>
          <div className="posts" aria-hidden="true">
            {["quran", "lock", "phone"].map((p) => (
              <Image key={p} src={`/kit/duljah-post-${p}${t.lang === "bn" ? "-bn" : ""}.jpg`} alt="" width={1080} height={1350} sizes="(min-width: 64rem) 20rem, 14rem" />
            ))}
          </div>
        </section>

        <section id="open-source" className="panel source mb-3 bg-tonal sm:mb-4">
          <div>
            <h2 className="heading">{t.source.title}</h2>
            <div className="mt-6 max-w-[36rem] space-y-4 sm:mt-8">
              {t.source.text.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <a href={repo} className="mt-8 inline-flex items-center gap-3 rounded-full bg-emerald px-7 py-4 font-semibold text-white transition hover:bg-deep active:scale-[0.97] focus-visible:outline-emerald">
              <GitHubMark className="size-5" />
              {t.source.button}
            </a>
          </div>
          <ul>
            {t.source.help.map((h) => (
              <li key={h.path}>
                <a href={doc(h.path)} className="link text-xl font-semibold text-emerald after:absolute after:inset-0 lg:text-2xl">
                  {h.label}
                </a>
                <p className="mt-2 text-soft">{h.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter t={t} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(t)) }} />
    </div>
  );
}
