import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScientistPage } from "@/components/ScientistPage";
import { getScientist, scientists } from "@/data/scientists";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return scientists.map((scientist) => ({ slug: scientist.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const scientist = getScientist(slug);

  if (!scientist) {
    return { title: "Cientista não encontrada | Horizonte Lilás" };
  }

  return {
    title: `${scientist.name} | Horizonte Lilás`,
    description: scientist.shortText,
  };
}

export default async function CienciaScientistPage({ params }: PageProps) {
  const { slug } = await params;
  const scientist = getScientist(slug);

  if (!scientist) {
    notFound();
  }

  return <ScientistPage scientist={scientist} />;
}
