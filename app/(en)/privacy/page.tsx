import { PrivacyPage } from "@/components/privacy";
import { en } from "@/content/en";
import { privacy } from "@/content/privacy";
import { pageMetadata } from "@/lib/site";

const { title, description } = privacy.en;
export const metadata = pageMetadata(en, { slug: "privacy", picture: "quran", title, description });

export default function Page() {
  return <PrivacyPage t={en} />;
}
