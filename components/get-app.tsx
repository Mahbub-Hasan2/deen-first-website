import type { Content } from "@/content/en";
import { download } from "@/content/download";
import type { Lang } from "@/content/topics";
import { apkUrl, getRelease, isInPlay, playUrl } from "@/lib/release";
import { repo, topicPath } from "@/lib/site";
import { GitHubMark } from "./marks";

export const heroButton = "mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-semibold text-deep transition hover:bg-glow active:scale-[0.97] focus-visible:outline-white";

export const DownloadMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
  </svg>
);

/** The app itself, one touch away: the Play Store once it is there, the newest APK until then, and the source before the first release. */
export async function GetApp({ t }: { t: Content }) {
  const d = download[t.lang as Lang];
  const [release, inPlay] = await Promise.all([getRelease(), isInPlay()]);
  const ready = release !== null || inPlay;
  return (
    <>
      <a href={inPlay ? playUrl : release ? apkUrl : repo} className={heroButton}>
        {ready ? <DownloadMark /> : <GitHubMark className="size-5" />}
        {inPlay ? d.store.button : release ? d.file : t.hero.button}
      </a>
      <p className="mt-3 text-base">{inPlay ? d.store.status : release ? d.status : t.hero.status}</p>
      {release && !inPlay && (
        <p>
          <a href={`${topicPath(t.path, "download")}#steps`} className="link inline-block py-2 text-base">
            {d.how}
          </a>
        </p>
      )}
    </>
  );
}
