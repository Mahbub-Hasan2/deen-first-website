import Image from "next/image";
import type { Content } from "@/content/en";
import { creators } from "@/content/creators";
import type { Lang } from "@/content/topics";
import { siteUrl, topicPath } from "@/lib/site";
import { Copy } from "./copy";
import { SiteFooter } from "./footer";
import { GateDemo } from "./gate-demo";
import { SiteHeader } from "./hero";
import { images } from "./screens/index";
import { PageHero, Points } from "./topic";

const posters = ["phone", "lock", "quran"];
const solid = "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-emerald px-6 py-3 font-semibold text-white transition hover:bg-deep active:scale-[0.97] focus-visible:outline-emerald";
const quiet = "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-tonal px-6 py-3 font-semibold text-emerald transition hover:bg-line active:scale-[0.97] focus-visible:outline-emerald";

/** Steps that follow one another, each with its number and, where there is more, a way there. */
function Steps({ lang, steps, className, dark = false }: { lang: string; steps: { name: string; text: string; link?: string; href?: string }[]; className: string; dark?: boolean }) {
  return (
    <ol className={className}>
      {steps.map(({ name, text, link, href }, i) => (
        <li key={name} className="flex gap-4 sm:gap-6">
          <span aria-hidden="true" className={`grid size-11 flex-none place-items-center rounded-full text-xl font-semibold ${dark ? "bg-glow text-deep" : "bg-emerald text-white"}`}>
            {(i + 1).toLocaleString(lang)}
          </span>
          <div className="pt-1.5">
            <h3 className="text-xl leading-snug font-semibold sm:text-2xl">{name}</h3>
            <p className={`mt-1 ${dark ? "text-haze" : "text-soft"}`}>{text}</p>
            {href && (
              <a href={href} className="link mt-1 inline-block py-2 font-semibold text-emerald">
                {link}
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** What a creator should feel and understand first, and then everything for a video or a post about the app. */
export function CreatorsPage({ t }: { t: Content }) {
  const c = creators[t.lang as Lang];
  const link = new URL(t.path, siteUrl).href;
  const end = t.lang === "bn" ? "-bn" : "";
  return (
    <div id="top" className="relative">
      <a href="#scene" className="fixed top-3 left-3 z-50 -translate-y-20 bg-glow px-4 py-2 text-ink focus:translate-y-0">
        {t.nav.skip}
      </a>
      <SiteHeader t={t} home={false} otherHref={topicPath(t.other.href, "share")} />

      <main>
        <PageHero title={c.heading} lead={c.lead} image={images[t.lang as Lang].focus} alt={c.alt}>
          <a href="#app" className="mt-7 inline-flex rounded-full bg-white px-7 py-3.5 font-semibold text-deep transition hover:bg-glow active:scale-[0.97] focus-visible:outline-white">
            {c.button}
          </a>
          <p className="mt-3 text-base">{c.note}</p>
        </PageHero>

        <section id="scene" className="wrap py-20 sm:py-32">
          <h2 className="heading text-center">{c.scene.title}</h2>
          <ol className="said mx-auto mt-10 max-w-[52rem] sm:mt-14">
            {c.scene.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ol>
          <p className="mx-auto mt-10 max-w-[42rem] text-center text-2xl leading-snug font-semibold text-balance text-emerald [font-stretch:92%] sm:mt-14 sm:text-4xl bn:text-[1.45rem] bn:leading-normal bn:sm:text-3xl">{c.scene.end}</p>
        </section>

        <section aria-labelledby="app" className="focus panel relative overflow-clip text-white">
          <div className="star-pattern" />
          <div className="relative isolate grid items-center gap-x-20 gap-y-12 md:grid-cols-[1.15fr_1fr] md:gap-x-10 lg:gap-x-20">
            <div>
              <h2 id="app" className="heading">
                {c.app.title}
              </h2>
              <p className="mt-6 max-w-[32rem] text-haze">{c.app.text}</p>
              <Steps lang={t.lang} steps={c.app.steps} className="mt-9 max-w-[32rem] space-y-7" dark />
            </div>
            <GateDemo t={t.focus.demo} />
          </div>
        </section>

        <section aria-labelledby="why" className="wrap py-20 sm:py-32">
          <h2 id="why" className="heading max-w-[18ch]">
            {c.why.title}
          </h2>
          <Points items={c.why.items} />
        </section>

        <section aria-labelledby="doubts" className="panel bg-tonal">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
            <h2 id="doubts" className="heading">
              {c.doubts.title}
            </h2>
            <div className="space-y-9">
              {c.doubts.list.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-xl font-semibold text-emerald sm:text-2xl">{q}</h3>
                  <p className="mt-2 max-w-[38rem]">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="start" className="wrap py-20 sm:py-32">
          <h2 className="heading">{c.start.title}</h2>
          <Steps lang={t.lang} steps={c.start.steps} className="mt-10 grid gap-x-12 gap-y-7 sm:mt-14 lg:grid-cols-3" />
        </section>

        <section aria-labelledby="ideas" className="wrap pb-20 sm:pb-32">
          <h2 id="ideas" className="heading max-w-[18ch]">
            {c.ideas.title}
          </h2>
          <Points items={c.ideas.list} />
        </section>

        <section aria-labelledby="scripts" className="panel bg-tonal">
          <h2 id="scripts" className="heading max-w-[18ch]">
            {c.scripts.title}
          </h2>
          <p className="mt-4 text-soft lg:text-xl">{c.scripts.text}</p>
          <div className="mt-10 grid items-start gap-5 sm:mt-14 lg:grid-cols-2">
            {c.scripts.list.map(({ name, text }) => (
              <article key={name} className="rounded-3xl bg-white p-6 sm:p-9">
                <h3 className="text-xl font-semibold text-emerald sm:text-2xl">{name}</h3>
                <p className="mt-4 whitespace-pre-line">{text}</p>
                <Copy text={text} label={c.copy} done={c.copied} about={name} className={`mt-7 ${solid}`} />
              </article>
            ))}
          </div>
        </section>

        <section id="kit" className="wrap py-20 sm:py-32">
          <h2 className="heading">{c.kit.title}</h2>
          <p className="mt-4 text-soft lg:text-xl">{c.kit.text}</p>
          <ul className="mt-10 grid grid-cols-3 items-end gap-x-3 gap-y-7 sm:mt-14 sm:gap-x-6 lg:grid-cols-6">
            {[1350, 1920].flatMap((height) =>
              posters.map((p, i) => {
                const kind = height === 1350 ? "post" : "story";
                const file = `/kit/deen-first-${kind}-${p}${end}.jpg`;
                return (
                  <li key={file}>
                    <a href={file} download className="group block rounded-xl focus-visible:outline-emerald">
                      <Image src={file} width={1080} height={height} alt={c.kit.posters[i]} sizes="(min-width: 64rem) 12rem, 30vw" className="h-auto w-full rounded-xl sm:rounded-2xl transition group-hover:brightness-110" />
                      <span className="mt-2.5 block text-base font-semibold text-emerald underline-offset-8 group-hover:underline">{c.kit[kind]}</span>
                    </a>
                  </li>
                );
              }),
            )}
          </ul>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <a href={`/kit/deen-first-kit${end}.zip`} download className={solid}>
              {c.kit.all}
            </a>
            <a href="/kit/deen-first-logo.png" download className={quiet}>
              {c.kit.logo}
            </a>
            <a href="/kit/deen-first-icon.png" download className={quiet}>
              {c.kit.icon}
            </a>
          </div>
          <p className="mt-4 text-base text-soft">{c.kit.allText}</p>
        </section>

        <section aria-labelledby="captions" className="wrap pb-20 sm:pb-32">
          <h2 id="captions" className="heading">
            {c.captions.title}
          </h2>
          <div className="mt-10 grid gap-x-16 sm:mt-14 lg:grid-cols-2">
            {c.captions.list.map((raw) => {
              const text = raw.replace("{link}", link);
              return (
                <div key={raw} className="border-t border-line-strong py-8">
                  <p className="max-w-[36rem] whitespace-pre-line [overflow-wrap:anywhere]">{text}</p>
                  <Copy text={text} label={c.copy} done={c.copied} about={raw.split("\n")[0]} className={`mt-6 ${quiet}`} />
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="permission" className="panel bg-tonal">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
            <h2 id="permission" className="heading">
              {c.permission.title}
            </h2>
            <div className="max-w-[38rem]">
              <div className="space-y-4">
                {c.permission.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <h3 className="mt-12 text-2xl font-semibold text-emerald">{c.permission.asksTitle}</h3>
              <ul className="mt-4 divide-y divide-line-strong border-y border-line-strong">
                {c.permission.asks.map((a) => (
                  <li key={a} className="py-4">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="send" className="wrap py-20 text-center sm:py-32">
          <h2 id="send" className="heading">
            {c.send.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[34rem] text-balance text-soft lg:text-xl">{c.send.text}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={`https://wa.me/?text=${encodeURIComponent(`${c.send.message} ${link}`)}`} className={solid}>
              WhatsApp
            </a>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`} className={solid}>
              Facebook
            </a>
            <Copy text={link} label={c.send.copy} done={c.copied} className={quiet} />
          </div>
        </section>
      </main>

      <SiteFooter t={t} home={false} />
    </div>
  );
}
