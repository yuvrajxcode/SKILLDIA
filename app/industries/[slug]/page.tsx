import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndustryPage from "@/components/IndustryPage";
import {
  blueprints,
  getBlueprint,
  getBlueprintClients,
  getBlueprintBusinesses,
} from "@/lib/blueprints";

type Params = { slug: string };

export function generateStaticParams() {
  return blueprints.map((blueprint) => ({ slug: blueprint.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blueprint = getBlueprint(slug);
  if (!blueprint) return { title: "Industry not found \u2014 SKILLDIA" };
  return {
    title: `${blueprint.industryName} \u2014 Industries \u2014 SKILLDIA`,
    description: blueprint.heroIntro,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const blueprint = getBlueprint(slug);
  if (!blueprint) notFound();

  return (
    <IndustryPage
      blueprint={blueprint}
      clients={getBlueprintClients(blueprint)}
      businesses={getBlueprintBusinesses(blueprint)}
    />
  );
}
