import { Features } from "@/components/features";
import { GateDemo } from "@/components/gate-demo";
import { Hero, SiteHeader } from "@/components/hero";
import { GitHubMark, Wordmark } from "@/components/marks";
import { description, doc, repo, sections, siteRepo, siteUrl } from "@/lib/site";

const promises = [
  ["No price", "No ads, subscriptions or paid version. That is a rule of the project, not an offer for now."],
  ["No account", "Nothing to sign up for, no analytics and no tracking. What you read, count and pray stays on your phone."],
  ["No scores", "No points, no lost streaks, no comparing yourself with others. A missed day is not a failure."],
  ["No pretending", "The app never claims that you have read or prayed. Only you can say that, and it trusts you."],
];

const help = [
  { href: doc("docs/ADDING_A_LANGUAGE.md"), label: "Add a language", text: "The app speaks English, Bengali and Arabic. More can follow." },
  { href: doc("docs/REMAINING_EXTERNAL_REQUIREMENTS.md"), label: "Share your knowledge", text: "Religious content needs a source and a scholar’s review. This is what is still open." },
  { href: doc("CONTRIBUTING.md"), label: "Improve the app", text: "Code, design and bug reports are welcome. Start with the ground rules." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Deen First",
  description,
  url: siteUrl,
  codeRepository: repo,
  license: "https://www.gnu.org/licenses/gpl-3.0.html",
  programmingLanguage: "Kotlin",
  runtimePlatform: "Android",
  isAccessibleForFree: true,
  author: { "@type": "Person", name: "Munir Uddin Mahbub" },
};

export default function Home() {
  return (
    <div id="top" className="relative">
      <a href="#about" className="fixed top-3 left-3 z-50 -translate-y-20 bg-glow px-4 py-2 text-ink focus:translate-y-0">
        Skip to the content
      </a>
      <SiteHeader />

      <main>
        <Hero />

        <section id="about" className="wrap grid gap-x-16 gap-y-10 py-20 sm:py-32 lg:grid-cols-[1.25fr_1fr]">
          <h2 className="max-w-[19ch] text-4xl leading-[1.08] [font-stretch:82%] sm:text-6xl">
            Most of us mean to read, to pray on time, to remember. Then we pick up the phone.
          </h2>
          <div className="max-w-[34rem] space-y-5 lg:pt-3">
            <p>
              Deen First does not ask you to give up your phone. It asks for an order. You decide what your day should hold, and that comes
              first. Everything else can wait a little.
            </p>
            <p>
              It is an Android app for Muslims, made so that good tools for daily worship belong to everyone: free, open, and gentle in how
              they speak to you.
            </p>
            <p lang="bn" className="font-bangla text-2xl leading-relaxed font-semibold text-emerald">
              আপনার স্ক্রিনের আগে আপনার দ্বীন
            </p>
          </div>
        </section>

        <section aria-labelledby="focus" className="bg-deep py-24 text-white sm:py-32">
          <div className="wrap grid items-center gap-16 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <div>
              <h2 id="focus" className="display text-5xl sm:text-7xl">
                The door before the app
              </h2>
              <p className="mt-6 max-w-[32rem] text-haze">
                This is what sets Deen First apart. Choose the apps that take your time. When you open one, a door stands in front of it, and
                light rises as you finish what you set for today.
              </p>
              <p className="mt-4 max-w-[32rem] text-haze">
                You choose how firm it is, from a short pause to strict. Phone, SMS, Settings and emergency calls are never held back. It is
                there to help your own intention; it is not a guarantee.
              </p>
            </div>
            <GateDemo />
          </div>
        </section>

        <Features />

        <section aria-labelledby="promises" className="bg-sage py-24 sm:py-32">
          <div className="wrap">
            <h2 id="promises" className="display max-w-[14ch] text-5xl sm:text-7xl">
              What you will not find in it
            </h2>
            <dl className="mt-14 border-t border-ink/20 sm:mt-20">
              {promises.map(([name, text]) => (
                <div key={name} className="grid gap-x-16 gap-y-1 border-b border-ink/20 py-6 sm:grid-cols-[1fr_1.35fr] sm:items-baseline sm:py-8">
                  <dt className="text-3xl font-semibold text-emerald [font-stretch:84%] sm:text-4xl">{name}</dt>
                  <dd className="max-w-[36rem]">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 max-w-[46rem] text-soft">
              To be exact: the app works offline. When there is internet, it reads two public files to keep Hijri dates and prayer times
              correct, one from this project on GitHub and Google’s holiday calendar of your country. You can turn that off. The{" "}
              <a href={doc("PRIVACY.md")} className="link text-emerald">
                privacy policy
              </a>{" "}
              says what each of them can see.
            </p>
          </div>
        </section>

        <section id="open-source" className="wrap py-24 sm:py-36">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
            <h2 className="display text-5xl sm:text-7xl">Open to everyone, and open to read</h2>
            <div className="max-w-[38rem]">
              <p>
                Trust should not depend on our word. All the code is public under the GNU General Public License, version 3 or later: anyone
                may use it, study it, change it and share it, and what grows from it stays free as well.
              </p>
              <p className="mt-4">
                The app is still being built, in the open. The Quran text and its translations are kept exactly as published, and no religious
                content is written by AI.
              </p>
              <a
                href={repo}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-emerald px-7 py-4 font-semibold text-white transition-colors hover:bg-deep focus-visible:outline-emerald"
              >
                <GitHubMark className="size-5" />
                View the source on GitHub
              </a>
              <ul className="mt-14 divide-y divide-line border-y border-line">
                {help.map((h) => (
                  <li key={h.label} className="py-5">
                    <a href={h.href} className="link text-xl font-semibold text-emerald">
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
              <a href="#top" aria-label="Deen First, top of the page" className="inline-block text-white">
                <Wordmark />
              </a>
              <p className="mt-3 max-w-[24rem]">Helping Muslims put their Deen first, every day. Free for everyone.</p>
            </div>
            <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
              {[...sections, { href: doc("PRIVACY.md"), label: "Privacy" }, { href: repo, label: "GitHub" }].map((l) => (
                <a key={l.label} href={l.href} className="px-3 py-2 transition-colors hover:text-white">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          <p className="mt-12 text-base">
            © 2026 Munir Uddin Mahbub and contributors. Quran text from{" "}
            <a href="https://tanzil.net" className="link">
              Tanzil
            </a>
            . This page uses no cookies or trackers, and{" "}
            <a href={siteRepo} className="link">
              its source is open
            </a>{" "}
            too.
          </p>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
