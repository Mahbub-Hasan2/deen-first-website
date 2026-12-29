import { DownloadPage } from "@/components/download";
import { bn } from "@/content/bn";
import { download } from "@/content/download";
import { pageMetadata } from "@/lib/site";

const { title, description } = download.bn;
export const metadata = pageMetadata(bn, { slug: "download", picture: "quran", title, description });

export default function Page() {
  return <DownloadPage t={bn} />;
}
