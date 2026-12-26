import { CreatorsPage } from "@/components/creators";
import { en } from "@/content/en";
import { creators } from "@/content/creators";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(en, { slug: "share", ...creators.en });

export default function Page() {
  return <CreatorsPage t={en} />;
}
