import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlueprintPage from "@/components/BlueprintPage";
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
  if (!blueprint) return { title: "Blueprint not found \u2014 SKILLDIA" };
  return {
    title: `${blueprint.blueprintName} \u2014 SKILLDIA`,
    description: blueprint.blueprintIntro,
  };
}

export default async function BlueprintDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const blueprint = getBlueprint(slug);
  if (!blueprint) notFound();

  return (
    <BlueprintPage
      blueprint={blueprint}
      clients={getBlueprintClients(blueprint)}
      businesses={getBlueprintBusinesses(blueprint)}
    />
  );
}
