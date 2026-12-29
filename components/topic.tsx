import Image, { type StaticImageData } from "next/image";
import type { Content } from "@/content/en";
import { topics, type Lang, type Topic } from "@/content/topics";
import { brand, repo, siteUrl, topicPath } from "@/lib/site";
import { SiteFooter } from "./footer";
import { SiteHeader } from "./hero";
import { doorPath, GitHubMark, Land, Stars } from "./marks";
import { images } from "./screens/index";

/** What waits behind each door, on a canvas of 24 by 24. */
const signs: Record<string, React.ReactNode> = {
  quran: <path d="M12 6.5C10 5 6.5 4.5 3 5v13c3.5-.5 7 0 9 1.5 2-1.5 5.5-2 9-1.5V5c-3.5-.5-7 0-9 1.5ZV19.5" />,
  "app-lock": <path d="M7 11h10a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 17 20H7a1.5 1.5 0 0 1-1.5-1.5v-6A1.5 1.5 0 0 1 7 11ZM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11M12 14.5v2" />,
  "prayer-times": <path d="M3 18.5h18M7 18.5a5 5 0 0 1 10 0M12 6v3.5M4.5 10.5 6.8 12.6M19.5 10.5 17.2 12.6" />,
  "dua-adhkar": <path d="M12 20.5C7 20.5 4 17 3 10.5c-.2-1.3 1.6-1.8 2.1-.5l1.4 3.2-.9-7c-.2-1.4 1.8-1.7 2.1-.3l1.5 6.6c.4 1.7 1.3 3 2.8 3.8M12 20.5c5 0 8-3.5 9-10 .2-1.3-1.6-1.8-2.1-.5l-1.4 3.2.9-7c.2-1.4-1.8-1.7-2.1-.3l-1.5 6.6c-.4 1.7-1.3 3-2.8 3.8M12 16.3v4.2" />,
  tasbih: (
    <>
      <circle cx="12" cy="9.5" r="6.5" strokeWidth="2.7" strokeDasharray="0 3.403" />
      <path d="M12 17.5V21.5" />
    </>
  ),
  qibla: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M16 8 13.6 13.6 8 16 10.4 10.4Z" />
    </>
  ),
  ramadan: (
    <>
      <path d="M20 14.5A8.5 8.5 0 1 1 10 4a6.8 6.8 0 0 0 10 10.5Z" />
      <circle cx="17.2" cy="6.8" r="1.3" fill="#0A6B4F" stroke="none" />
    </>
  ),
};

/** Seven doors, one for each thing people look for. On phones they stand in a list. */
export function TopicLinks({ t, except }: { t: Content; except?: string }) {
  return (
    <ul className={`doors ${except ? "doors-six" : ""}`}>
      {topics
        .filter((x) => x.slug !== except)
        .map((x) => (
          <li key={x.slug}>
            <svg viewBox="74 40 242 294" aria-hidden="true">
              <path d={doorPath} className="doors-frame" />
              <g transform="translate(195 212) scale(5) translate(-12 -12)" fill="none" stroke="#0A6B4F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                {signs[x.slug]}
              </g>
            </svg>
            <div>
              <a href={topicPath(t.path, x.slug)}>{x[t.lang as Lang].name}</a>
              <p>{x[t.lang as Lang].line}</p>
            </div>
          </li>
        ))}
    </ul>
  );
}

const jsonLd = (t: Content, topic: Topic) => {
  const x = topic[t.lang as Lang];
  const home = new URL(t.path, siteUrl).href;
  const url = new URL(topicPath(t.path, topic.slug), siteUrl).href;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: x.title, description: x.description, url, inLanguage: t.lang, isPartOf: { "@type": "WebSite", name: brand.en, url: siteUrl } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: brand[t.lang as Lang], item: home },
          { "@type": "ListItem", position: 2, name: x.name, item: url },
        ],
      },
    ],
  };
};

/** The first screen of every page but the home page. */
export function PageHero({ title, lead, image, alt, children }: { title: string; lead: string; image: StaticImageData; alt: string; children: React.ReactNode }) {
  return (
    <div className="hero beside sky-dawn">
      <div className="star-pattern" />
      <Stars className="day-stars" />
      <div className="hero-words wrap text-white">
        <h1 className="display text-[clamp(2.4rem,min(10.4vw,10svh),5rem)] bn:text-[clamp(2rem,min(8.8vw,9svh),4rem)]">{title}</h1>
        <p className="mt-5 text-lg sm:mt-6 sm:text-xl lg:text-[1.35rem]">{lead}</p>
        {children}
      </div>
      <div className="hero-stage">
        <div className="hero-sun" />
        <Land className="hero-land hero-land-back" />
        <Image src={image} alt={alt} sizes="(min-width: 100rem) 28rem, 20rem" loading="eager" fetchPriority="high" className="phone hero-phone" />
        <Land className="hero-land hero-land-front" />
      </div>
    </div>
  );
}

export function Points({ items }: { items: { name: string; text: string }[] }) {
  return (
    <dl className="mt-10 grid gap-x-16 sm:mt-16 sm:grid-cols-2 sm:gap-y-6">
      {items.map(({ name, text }) => (
        <div key={name} className="border-t border-line-strong py-6 sm:pt-7 sm:pb-10">
          <dt className="text-2xl font-semibold text-emerald [font-stretch:92%] sm:text-4xl sm:leading-tight bn:text-[1.4rem] bn:sm:text-3xl">{name}</dt>
          <dd className="mt-2 max-w-[32rem] text-soft sm:mt-3 lg:text-xl lg:leading-relaxed">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** One thing the app does, for people who came looking for just that. */
export function TopicPage({ t, topic }: { t: Content; topic: Topic }) {
  const x = topic[t.lang as Lang];
  return (
    <div id="top" className="relative">
      <a href="#more" className="fixed top-3 left-3 z-50 -translate-y-20 bg-glow px-4 py-2 text-ink focus:translate-y-0">
        {t.nav.skip}
      </a>
      <SiteHeader t={t} home={false} otherHref={topicPath(t.other.href, topic.slug)} />

      <main>
        <PageHero title={x.heading} lead={x.lead} image={images[t.lang as Lang][topic.screen]} alt={x.alt}>
          <a href={repo} className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-semibold text-deep transition hover:bg-glow active:scale-[0.97] focus-visible:outline-white">
            <GitHubMark className="size-5" />
            {t.hero.button}
          </a>
          <p className="mt-3 text-base">{t.hero.status}</p>
        </PageHero>

        <section id="more" className="wrap py-20 sm:py-32">
          <h2 className="heading max-w-[18ch]">{x.itemsTitle}</h2>
          <Points items={x.items} />
        </section>

        <section aria-labelledby="questions" className="panel bg-tonal">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
            <h2 id="questions" className="heading">
              {t.topics.questions}
            </h2>
            <div className="space-y-9">
              {x.questions.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-xl font-semibold text-emerald sm:text-2xl">{q}</h3>
                  <p className="mt-2 max-w-[38rem]">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="others" className="wrap py-20 sm:py-32">
          <h2 id="others" className="heading mb-8 md:mb-14 md:text-center">
            {t.topics.more}
          </h2>
          <TopicLinks t={t} except={topic.slug} />
        </section>
      </main>

      <SiteFooter t={t} home={false} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(t, topic)) }} />
    </div>
  );
}
