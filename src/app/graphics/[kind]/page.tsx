import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { GraphicsKindPage } from "@/components/graphics";
import { Container } from "@/components/ui";
import { GRAPHIC_KINDS, kindMeta, type GraphicKind } from "@/lib/content";

export function generateStaticParams() {
  return GRAPHIC_KINDS.filter((k) => k.kind !== "cartoons").map((k) => ({ kind: k.kind }));
}

function parse(kind: string): GraphicKind {
  if (!GRAPHIC_KINDS.some((k) => k.kind === kind)) notFound();
  return kind as GraphicKind;
}

export async function generateMetadata({ params }: PageProps<"/graphics/[kind]">): Promise<Metadata> {
  const { kind } = await params;
  const k = GRAPHIC_KINDS.find((x) => x.kind === kind);
  return { title: k ? `Graphics — ${k.label}` : "Graphics" };
}

export default async function GraphicsKind({ params }: PageProps<"/graphics/[kind]">) {
  const kind = parse((await params).kind);
  if (kind === "cartoons") redirect(kindMeta("cartoons").href);
  return (
    <Container>
      <GraphicsKindPage kind={kind} />
    </Container>
  );
}
