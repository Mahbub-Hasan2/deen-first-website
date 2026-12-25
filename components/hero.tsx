import { repo, sections } from "@/lib/site";
import { GitHubMark, OpenDoor, Wordmark } from "./marks";

export function SiteHeader() {
  return (
    <header className="wrap absolute inset-x-0 top-0 z-20 flex items-center justify-between py-5 sm:py-7 text-white">
      <a href="#top" aria-label="Deen First, top of the page" className="-m-1 p-1 max-sm:[&_span]:gap-0 max-sm:[&_span]:text-[0px]">
        <Wordmark />
      </a>
      <nav aria-label="Main" className="flex items-center gap-1 text-base sm:gap-3">
        {sections.map((s) => (
          <a key={s.href} href={s.href} className="px-1.5 py-3 whitespace-nowrap text-haze transition-colors hover:text-white sm:px-3">
            {s.label}
          </a>
        ))}
        <a href={repo} aria-label="Deen First on GitHub" className="-mr-2 p-3 text-haze transition-colors hover:text-white">
          <GitHubMark className="size-6" />
        </a>
      </nav>
    </header>
  );
}

export function Hero() {
  return (
    <div className="hero bg-night text-white">

      <div className="wrap relative z-10 pt-[calc(6rem+clamp(1rem,6svh,5rem))]">
        <div className="lg:max-w-[50vw]">
          <h1 className="display text-[clamp(3.6rem,17vw,7.5rem)] max-lg:text-center lg:text-[min(10.2vw,19svh)]">
            Your Deen <br className="max-lg:hidden" />
            before your <br className="max-lg:hidden" />
            screen.
          </h1>
          <p className="mt-7 max-w-[27rem] text-lg text-haze max-lg:mx-auto max-lg:text-center sm:text-xl">
            Deen First puts the Quran and Amal you set for the day ahead of the apps that pull you away.
          </p>
        </div>
      </div>

      <div className="hero-light" aria-hidden="true" />
      <OpenDoor moving className="hero-door" />
    </div>
  );
}
