import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HealthTopicPage } from "@/components/HealthTopicPage";
import { getHealthTopic, healthTopics } from "@/data/health-topics";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return healthTopics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getHealthTopic(slug);

  if (!topic) {
    return { title: "Conteúdo não encontrado | Horizonte Lilás" };
  }

  return {
    title: `${topic.title} | Horizonte Lilás`,
    description: topic.shortDescription,
  };
}

export default async function SaudeTopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = getHealthTopic(slug);

  if (!topic) {
    notFound();
  }

  return <HealthTopicPage topic={topic} />;
}
