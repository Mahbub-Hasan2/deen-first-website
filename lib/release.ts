import { repo } from "./site";

/** The newest published APK, as described by `release.json`, which the app's release workflow puts beside it. */
export type Release = { version: string; code: number; date: string; size: number; sha256: string };

const latest = `${repo}/releases/latest/download`;
export const apkUrl = `${latest}/duljah.apk`;

/**
 * Asked by the server, never by the visitor's browser, and again every ten minutes. So the download appears by itself
 * after the first release and follows each new one. No release yet: null.
 */
export async function getRelease(): Promise<Release | null> {
  try {
    const answer = await fetch(`${latest}/release.json`, { next: { revalidate: 600 } });
    if (answer.status === 404) return null;
    if (!answer.ok) throw new Error(`release.json: ${answer.status}`);
    const r = (await answer.json()) as Release;
    if (!/^[\d.]+$/.test(r.version) || !/^[0-9a-f]{64}$/.test(r.sha256) || !(r.size > 0) || Number.isNaN(Date.parse(r.date))) throw new Error("release.json cannot be read");
    return r;
  } catch (e) {
    // GitHub being away must not stop a build. Later an error keeps the page as it was.
    if (process.env.NEXT_PHASE === "phase-production-build") return null;
    throw e;
  }
}
