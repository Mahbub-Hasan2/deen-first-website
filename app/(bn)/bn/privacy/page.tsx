import { PrivacyPage } from "@/components/privacy";
import { bn } from "@/content/bn";
import { privacy } from "@/content/privacy";
import { pageMetadata } from "@/lib/site";

const { title, description } = privacy.bn;
export const metadata = pageMetadata(bn, { slug: "privacy", picture: "quran", title, description });

export default function Page() {
  return <PrivacyPage t={bn} />;
}
