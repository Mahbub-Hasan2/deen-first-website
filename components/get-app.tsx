import type { Content } from "@/content/en";
import { download } from "@/content/download";
import type { Lang } from "@/content/topics";
import { getRelease, isInPlay } from "@/lib/release";
import { repo, topicPath } from "@/lib/site";
import { GitHubMark } from "./marks";

export const heroButton = "mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-semibold text-deep transition hover:bg-glow active:scale-[0.97] focus-visible:outline-white";

export const DownloadMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
  </svg>
);

/** The way to the app: to its download once there is a release or a page in the Play Store, and to its source until then. */
export async function GetApp({ t }: { t: Content }) {
  const d = download[t.lang as Lang];
  const [release, inPlay] = await Promise.all([getRelease(), isInPlay()]);
  const ready = release !== null || inPlay;
  return (
    <>
      <a href={ready ? topicPath(t.path, "download") : repo} className={heroButton}>
        {ready ? <DownloadMark /> : <GitHubMark className="size-5" />}
        {ready ? d.button : t.hero.button}
      </a>
      <p className="mt-3 text-base">{inPlay ? d.store.status : ready ? d.status : t.hero.status}</p>
    </>
  );
}
