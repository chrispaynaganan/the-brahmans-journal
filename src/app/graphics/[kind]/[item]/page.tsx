import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { GraphicTile, GraphicsGrid, GraphicsTabs, YearHeader } from "@/components/graphics";
import { Reveal } from "@/components/Reveal";
import { Container, Svg } from "@/components/ui";
import { GRAPHICS, GRAPHIC_KINDS, graphicsOf, kindMeta, type Graphic, type GraphicKind } from "@/lib/content";

const NOUN: Record<GraphicKind, string> = {
  cartoons: "Editorial Cartoon",
  comics: "Comic Strip",
  "photo-journals": "Photo Journal",
};

function titleOf(g: Graphic) {
  return g.title ?? `${NOUN[g.kind]} No. ${g.index}, ${g.year}`;
}

export function generateStaticParams() {
  const years = GRAPHIC_KINDS.flatMap((k) => [2025, 2024].map((y) => ({ kind: k.kind, item: String(y) })));
  const items = GRAPHICS.map((g) => ({ kind: g.kind, item: g.id }));
  return [...years, ...items];
}

function resolve(kind: string, item: string) {
  if (!GRAPHIC_KINDS.some((k) => k.kind === kind)) notFound();
  const k = kind as GraphicKind;
  if (/^\d{4}$/.test(item)) {
    const list = graphicsOf(k, Number(item));
    if (!list.length) notFound();
    return { kind: k, year: Number(item), list } as const;
  }
  const g = GRAPHICS.find((x) => x.kind === k && x.id === item);
  if (!g) notFound();
  return { kind: k, graphic: g } as const;
}

export async function generateMetadata({ params }: PageProps<"/graphics/[kind]/[item]">): Promise<Metadata> {
  const { kind, item } = await params;
  const r = resolve(kind, item);
  if ("graphic" in r && r.graphic) return { title: titleOf(r.graphic), description: r.graphic.description };
  return { title: `${kindMeta(r.kind).label} ${item}` };
}

export default async function GraphicItemPage({ params }: PageProps<"/graphics/[kind]/[item]">) {
  const { kind, item } = await params;
  const r = resolve(kind, item);
  const k = kindMeta(r.kind);

  /* ── Year listing ── */
  if (!("graphic" in r) || !r.graphic) {
    return (
      <Container className="pt-8 md:pt-11.75">
        <h1 className="sr-only">
          {k.label} {r.year}
        </h1>
        <GraphicsTabs active={r.kind} />
        <section className="mt-12 md:mt-18.75">
          <YearHeader year={r.year!} kind={r.kind} href={k.href} linkLabel={`All ${k.singular}`} />
          <div className="mt-8 md:mt-14">
            <GraphicsGrid items={r.list!} />
          </div>
        </section>
      </Container>
    );
  }

  /* ── Single graphic (Figma "Graphics open") ── */
  const g = r.graphic;
  const sameArtist = g.artist ? GRAPHICS.filter((x) => x.kind === g.kind && x.artist === g.artist && x.id !== g.id) : [];
  // the design shows three pieces per row; fill "More from" with this year's work by the same desk
  const more = (sameArtist.length ? sameArtist : graphicsOf(g.kind, g.year).filter((x) => x.id !== g.id)).slice(0, 3);
  const others = graphicsOf(g.kind).filter((x) => x.id !== g.id && !more.includes(x)).slice(0, 3);

  return (
    <Container className="pt-8 md:pt-11.75">
      <GraphicsTabs active={g.kind} />

      <section className="mt-12 md:mt-18.75">
        <YearHeader year={g.year} kind={g.kind} />

        <Reveal className="relative mt-8 aspect-4/3 w-full overflow-hidden bg-placeholder md:mt-14 md:aspect-1352/894">
          <Image src={g.src} alt={titleOf(g)} fill priority sizes="(min-width: 1352px) 1352px, 100vw" className="animate-fade-in object-cover" />
        </Reveal>

        <Reveal className="mt-8">
          <h1 className="text-headline font-medium text-black">{titleOf(g)}</h1>
          {g.description && <p className="mt-6.5 text-body text-graphite md:text-section">{g.description}</p>}
          {(g.artist || g.date) && (
            <div className="mt-8 flex flex-wrap items-center gap-3 text-body text-graphite md:mt-11.25">
              {g.artist && <p>{g.artist}</p>}
              {g.artist && g.date && <Svg src="/img/ui/dot5.svg" width={5} height={5} />}
              {g.date && <p>{g.date}</p>}
            </div>
          )}
        </Reveal>
      </section>

      <Strip title={g.artist ? `More from ${g.artist}` : `More from ${g.year}`} items={more} className="mt-20 md:mt-36.5" />
      <Strip title={`Other ${k.label}`} items={others} className="mt-14 md:mt-15.75" />
    </Container>
  );
}

function Strip({ title, items, className = "" }: { title: string; items: Graphic[]; className?: string }) {
  if (!items.length) return null;
  return (
    <section className={className}>
      <Reveal>
        <h2 className="text-headline font-medium text-black">{title}</h2>
      </Reveal>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3 md:mt-14">
        {items.map((x, i) => (
          <Reveal key={x.id} delay={i * 90} className="relative aspect-437/323">
            <GraphicTile g={x} className="absolute inset-0" sizes="(min-width: 640px) 33vw, 100vw" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
