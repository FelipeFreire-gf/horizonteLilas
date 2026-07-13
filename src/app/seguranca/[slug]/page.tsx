import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SecurityTopicPage } from "@/components/SecurityTopicPage";
import { getSecurityTopic, securityTopics } from "@/data/security-topics";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return securityTopics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getSecurityTopic(slug);

  if (!topic) {
    return { title: "Conteúdo não encontrado | Horizonte Lilás" };
  }

  return {
    title: `${topic.title} | Horizonte Lilás`,
    description: topic.shortDescription,
  };
}

export default async function SegurancaTopicPage({ params }: PageProps) {
  const { slug } = await params;
  const topic = getSecurityTopic(slug);

  if (!topic) {
    notFound();
  }

  return <SecurityTopicPage topic={topic} />;
}
