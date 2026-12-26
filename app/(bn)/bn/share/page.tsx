import { CreatorsPage } from "@/components/creators";
import { bn } from "@/content/bn";
import { creators } from "@/content/creators";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(bn, { slug: "share", ...creators.bn });

export default function Page() {
  return <CreatorsPage t={bn} />;
}
