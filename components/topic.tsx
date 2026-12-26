import Image, { type StaticImageData } from "next/image";
import type { Content } from "@/content/en";
import { topics, type Lang, type Topic } from "@/content/topics";
import { repo, siteUrl, topicPath } from "@/lib/site";
import { SiteFooter } from "./footer";
import { SiteHeader } from "./hero";
import { GitHubMark, Land, Stars } from "./marks";
import { images } from "./screens/index";

export function TopicLinks({ t, except }: { t: Content; except?: string }) {
  return (
    <ul className="grid gap-x-16 sm:grid-cols-2">
      {topics
        .filter((x) => x.slug !== except)
        .map((x) => (
          <li key={x.slug} className="relative border-t border-line-strong py-5 last:odd:col-span-full sm:py-7">
            <a href={topicPath(t.path, x.slug)} className="text-2xl leading-snug font-semibold text-emerald underline-offset-8 [font-stretch:92%] after:absolute after:inset-0 hover:underline sm:text-3xl bn:text-xl bn:sm:text-2xl">
              {x[t.lang as Lang].name}
            </a>
            <p className="mt-1 text-soft">{x[t.lang as Lang].line}</p>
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
      { "@type": "WebPage", name: x.title, description: x.description, url, inLanguage: t.lang, isPartOf: { "@type": "WebSite", name: "Deen First", url: siteUrl } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Deen First", item: home },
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
          <h2 id="others" className="heading mb-8 sm:mb-12">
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
