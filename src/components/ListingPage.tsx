import Link from "next/link";
import { GridCard } from "./cards";
import { Reveal } from "./Reveal";
import { Container, Rule, Svg } from "./ui";
import { SECTION_META, type Article, type SectionKey } from "@/lib/content";

/** "View All" destination — every story in a section group. */
export function ListingPage({ section, title, items }: { section: SectionKey; title: string; items: Article[] }) {
  const meta = SECTION_META[section];
  return (
    <Container className="pt-8 md:pt-10.25">
      <Link href={meta.href} className="group inline-flex items-center gap-3 text-body text-black transition-colors hover:text-maroon">
        <Svg src="/img/ui/back.svg" width={21} height={17} className="transition-transform duration-300 group-hover:-translate-x-1" />
        <span className="trim-cap">{meta.returnLabel}</span>
      </Link>
      <Reveal className="mt-11 flex items-end justify-between gap-6">
        <h1 className="text-section font-semibold text-black">
          {meta.label.toUpperCase()} · {title}
        </h1>
        <p className="text-meta text-date">{items.length} stories</p>
      </Reveal>
      <Rule className="mt-6" />
      <div className="mt-9.25 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {items.map((a, i) => (
          <GridCard key={a.slug} a={a} delay={(i % 5) * 80} />
        ))}
      </div>
    </Container>
  );
}
