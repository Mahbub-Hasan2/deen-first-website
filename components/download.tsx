import type { Content } from "@/content/en";
import { download } from "@/content/download";
import type { Lang } from "@/content/topics";
import { apkUrl, getRelease, isInPlay, playUrl } from "@/lib/release";
import { repo, topicPath } from "@/lib/site";
import { Steps } from "./creators";
import { Linked, SiteFooter } from "./footer";
import { DownloadMark, heroButton } from "./get-app";
import { SiteHeader } from "./hero";
import { GitHubMark } from "./marks";
import { images } from "./screens/index";
import { PageHero } from "./topic";

/** The app as a file, until it is in the stores and after. */
export async function DownloadPage({ t }: { t: Content }) {
  const d = download[t.lang as Lang];
  const [release, inPlay] = await Promise.all([getRelease(), isInPlay()]);
  const about =
    release &&
    d.about
      .replace("{version}", release.version)
      .replace("{date}", new Date(release.date).toLocaleDateString(t.lang === "bn" ? "bn-BD" : "en-GB", { dateStyle: "long", timeZone: "UTC" }))
      .replace("{size}", (release.size / 1e6).toLocaleString(t.lang, { maximumFractionDigits: 1 }));
  return (
    <div id="top" className="relative">
      <a href="#steps" className="fixed top-3 left-3 z-50 -translate-y-20 bg-glow px-4 py-2 text-ink focus:translate-y-0">
        {t.nav.skip}
      </a>
      <SiteHeader t={t} home={false} otherHref={topicPath(t.other.href, "download")} />

      <main>
        <PageHero title={d.heading} lead={inPlay ? d.store.lead : release ? d.lead : d.soonLead} image={images[t.lang as Lang].today} alt={t.screens.list[0].alt}>
          <a href={inPlay ? playUrl : release ? apkUrl : repo} className={heroButton}>
            {inPlay || release ? <DownloadMark /> : <GitHubMark className="size-5" />}
            {inPlay ? d.store.button : release ? d.file : d.soonButton}
          </a>
          {inPlay && release && (
            <p className="mt-3">
              <a href={apkUrl} className="link inline-block py-2">
                {d.store.file}
              </a>
            </p>
          )}
          <p className="mt-3 text-base">{about ?? (inPlay ? d.store.status : d.soon)}</p>
        </PageHero>

        <section id="steps" className="wrap py-20 sm:py-32">
          <h2 className="heading max-w-[18ch]">{inPlay ? d.store.file : d.steps.title}</h2>
          <Steps lang={t.lang} steps={d.steps.list} className="mt-10 grid gap-x-12 gap-y-7 sm:mt-14 lg:grid-cols-3" />
        </section>

        <section aria-labelledby="questions" className="panel bg-tonal">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
            <h2 id="questions" className="heading">
              {d.questions.title}
            </h2>
            <div className="space-y-9">
              {d.questions.list
                .filter((x) => release || !x.fingerprint)
                .map((x) => (inPlay && x.store ? { ...d.store.question, fingerprint: false } : x))
                .map(({ q, a, fingerprint }) => (
                  <div key={q}>
                    <h3 className="text-xl font-semibold text-emerald sm:text-2xl">{q}</h3>
                    <p className="mt-2 max-w-[38rem]">
                      <Linked text={a} links={[topicPath(t.path, "privacy")]} className="text-emerald" />
                    </p>
                    {fingerprint && <p className="mt-2 max-w-[38rem] text-base [overflow-wrap:anywhere] text-soft">{release?.sha256}</p>}
                  </div>
                ))}
            </div>
          </div>
        </section>
        <div className="pb-20 sm:pb-32" />
      </main>

      <SiteFooter t={t} home={false} />
    </div>
  );
}
