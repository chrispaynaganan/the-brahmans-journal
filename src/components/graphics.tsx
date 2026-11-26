import Image from "next/image";
import Link from "next/link";
import { GRAPHIC_KINDS, GRAPHIC_YEARS, graphicHref, graphicsOf, kindMeta, type Graphic, type GraphicKind } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Svg } from "./ui";

/** Sub-navigation shared by Graphics and About Us (Figma: 20px, 31px gap). */
export function SubTabs({ items }: { items: { label: string; href: string; active: boolean }[] }) {
  return (
    <nav aria-label="Sub sections" className="flex flex-wrap items-center gap-x-7.75 gap-y-3 text-section">
      {items.map((t) =>
        t.active ? (
          <span key={t.href} aria-current="page" className="font-medium text-black">
            <span className="trim-cap inline-block">{t.label}</span>
          </span>
        ) : (
          <Link key={t.href} href={t.href} className="text-muted transition-colors duration-300 hover:text-black">
            <span className="trim-cap link-sweep inline-block">{t.label}</span>
          </Link>
        ),
      )}
    </nav>
  );
}

export function GraphicsTabs({ active }: { active: GraphicKind }) {
  return (
    <SubTabs items={GRAPHIC_KINDS.map((k) => ({ label: k.label, href: k.href, active: k.kind === active }))} />
  );
}

export function YearHeader({
  year,
  kind,
  href,
  linkLabel,
}: {
  year: number;
  kind: GraphicKind;
  href?: string;
  linkLabel?: string;
}) {
  const k = kindMeta(kind);
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <h2 className="text-year-sm font-medium text-ink-soft md:text-year">{year}</h2>
      <Link
        href={href ?? `/graphics/${kind}/${year}`}
        className="text-body font-medium text-black transition-colors hover:text-maroon md:text-section"
      >
        <span className="trim-cap inline-block underline decoration-1 underline-offset-4">{linkLabel ?? `See all ${year} ${k.singular}`}</span>
      </Link>
    </Reveal>
  );
}

// Tile placement from the Figma 12 × 8 grid (gap 20, height 894).
const PLACEMENT = [
  "col-span-2 aspect-4/3 md:aspect-auto md:col-start-1 md:col-span-4 md:row-start-1 md:row-span-5",
  "aspect-square md:aspect-auto md:col-start-5 md:col-span-4 md:row-start-1 md:row-span-3",
  "aspect-square md:aspect-auto md:col-start-5 md:col-span-4 md:row-start-4 md:row-span-5",
  "aspect-square md:aspect-auto md:col-start-9 md:col-span-4 md:row-start-1 md:row-span-3",
  "aspect-square md:aspect-auto md:col-start-1 md:col-span-4 md:row-start-6 md:row-span-3",
  "aspect-square md:aspect-auto md:col-start-9 md:col-span-4 md:row-start-4 md:row-span-3",
  "col-span-2 aspect-2/1 md:aspect-auto md:col-start-9 md:col-span-4 md:row-start-7 md:row-span-2",
];

export function GraphicTile({ g, className = "", sizes }: { g: Graphic; className?: string; sizes: string }) {
  return (
    <Link
      href={graphicHref(g)}
      aria-label={g.title ?? `${kindMeta(g.kind).label} ${g.year}, no. ${g.index}`}
      className={`group block overflow-hidden bg-placeholder ${className}`}
    >
      <Image
        src={g.src}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-1000 ease-editorial group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-linear-to-t from-black/55 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="absolute bottom-4 left-4 flex translate-y-2 items-center gap-2.5 text-meta font-medium text-white opacity-0 transition-[opacity,transform] duration-500 ease-editorial group-hover:translate-y-0 group-hover:opacity-100">
        <span className="trim-cap">View</span>
        <Svg src="/img/ui/arrow.svg" width={15} height={12} />
      </span>
    </Link>
  );
}

export function GraphicsGrid({ items }: { items: Graphic[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:h-223.5 md:grid-cols-12 md:grid-rows-8 md:gap-5">
      {items.slice(0, 7).map((g, i) => (
        <Reveal key={g.id} delay={(i % 4) * 90} className={`relative ${PLACEMENT[i]}`}>
          <GraphicTile g={g} className="absolute inset-0" sizes="(min-width: 768px) 33vw, 50vw" />
        </Reveal>
      ))}
    </div>
  );
}

export function GraphicsKindPage({ kind }: { kind: GraphicKind }) {
  const k = kindMeta(kind);
  return (
    <div className="pt-8 md:pt-11.75">
      <h1 className="sr-only">Graphics — {k.label}</h1>
      <GraphicsTabs active={kind} />
      {GRAPHIC_YEARS.map((year, i) => (
        <section key={year} className={i === 0 ? "mt-12 md:mt-18.75" : "mt-16 md:mt-28.5"}>
          <YearHeader year={year} kind={kind} />
          <div className="mt-8 md:mt-14">
            <GraphicsGrid items={graphicsOf(kind, year)} />
          </div>
        </section>
      ))}
      <Reveal className="mt-12.25 flex justify-center">
        <Link
          href="/archive"
          className="p-2.5 text-lead font-medium text-black transition-colors hover:text-maroon"
        >
          <span className="trim-cap inline-block underline decoration-1 underline-offset-4">View More</span>
        </Link>
      </Reveal>
    </div>
  );
}
