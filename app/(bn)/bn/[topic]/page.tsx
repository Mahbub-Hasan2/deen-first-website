import { TopicPage } from "@/components/topic";
import { bn } from "@/content/bn";
import { topics } from "@/content/topics";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ topic: string }> };
const find = async ({ params }: Props) => {
  const { topic } = await params;
  return topics.find((t) => t.slug === topic)!;
};

/** Only the topics exist; any other address is not found. */
export const dynamicParams = false;
export const generateStaticParams = () => topics.map((t) => ({ topic: t.slug }));

export async function generateMetadata(props: Props) {
  const topic = await find(props);
  return pageMetadata(bn, { slug: topic.slug, ...topic.bn });
}

export default async function Page(props: Props) {
  return <TopicPage t={bn} topic={await find(props)} />;
}
