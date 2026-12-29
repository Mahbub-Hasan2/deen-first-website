import { DownloadPage } from "@/components/download";
import { en } from "@/content/en";
import { download } from "@/content/download";
import { pageMetadata } from "@/lib/site";

const { title, description } = download.en;
export const metadata = pageMetadata(en, { slug: "download", picture: "quran", title, description });

export default function Page() {
  return <DownloadPage t={en} />;
}
