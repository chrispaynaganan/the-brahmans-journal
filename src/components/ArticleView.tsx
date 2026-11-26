import Image from "next/image";
import Link from "next/link";
import { GridCard } from "./cards";
import { Reveal } from "./Reveal";
import { ShareBar } from "./ShareBar";
import { Container, Svg } from "./ui";
import { SECTION_META, articleHref, bySection, excerptToBody, type Article, type Block } from "@/lib/content";

function BodyBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col">
      {blocks.map((b, i) => {
        const prev = blocks[i - 1];
        const gap = i === 0 ? "" : b.type === "h" ? "mt-10 md:mt-12" : prev?.type === "h" ? "mt-6" : b.type === "figure" ? "mt-14" : "mt-8";
        switch (b.type) {
          case "h":
            return (
              <h2 key={i} className={`${gap} text-lead font-medium text-black`}>
                {b.text}
              </h2>
            );
          case "quote":
            return (
              <div key={i} className={`${gap} flex items-center gap-5.25`}>
                <span aria-hidden className="w-0.5 self-stretch rounded-full bg-maroon md:h-21.5 md:self-auto" />
                <blockquote className="flex-1 text-section italic leading-7.5 text-muted trim-none">{b.text}</blockquote>
              </div>
            );
          case "figure":
            return (
              <figure key={i} className={gap}>
                <div className="relative aspect-779/437 w-full overflow-hidden bg-placeholder">
                  <Image src={b.src} alt={b.caption} fill sizes="(min-width: 1280px) 779px, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-5.75 text-meta italic text-muted">{b.caption}</figcaption>
              </figure>
            );
          default:
            return (
              <p key={i} className={`${gap} text-body text-black`}>
                {b.text}
              </p>
            );
        }
      })}
    </div>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-3">
      <dt className="text-nav text-muted">{label}</dt>
      <dd className="text-body font-medium text-black">{value}</dd>
    </div>
  );
}

export function ArticleView({ a }: { a: Article }) {
  const meta = SECTION_META[a.section];
  const siblings = bySection(a.section);
  const idx = siblings.findIndex((x) => x.slug === a.slug);
  const prev = siblings.find((x) => x.slug === a.prevSlug) ?? siblings[(idx - 1 + siblings.length) % siblings.length];
  const next = siblings.find((x) => x.slug === a.nextSlug) ?? siblings[(idx + 1) % siblings.length];
  const related = siblings
    .filter((x) => x.slug !== a.slug && x.slug !== prev.slug && x.slug !== next.slug)
    .sort((x, y) => Number(y.group === a.group) - Number(x.group === a.group))
    .slice(0, 3);

  const body = a.body ?? excerptToBody(a.excerpt);
  const lead = body[0]?.type === "p" ? body[0] : undefined;
  const rest: Block[] = lead ? body.slice(1) : body;
  const topic = a.topic ?? (a.kicker ? a.kicker : meta.label.toUpperCase());
  const byLabel = `${a.section === "news" ? "News" : meta.label} by:`;

  return (
    <Container className="pt-8 md:pt-10.25">
      <Link href={meta.href} className="group inline-flex items-center gap-3 text-body text-black transition-colors hover:text-maroon">
        <Svg src="/img/ui/back.svg" width={21} height={17} className="transition-transform duration-300 group-hover:-translate-x-1" />
        <span className="trim-cap">{meta.returnLabel}</span>
      </Link>

      {/* hero */}
      <Reveal as="figure" className="mt-8 md:mt-11">
        <div className="relative aspect-4/3 w-full overflow-hidden bg-placeholder md:aspect-1352/759">
          <Image src={a.image} alt="" fill priority sizes="(min-width: 1352px) 1352px, 100vw" className="animate-fade-in object-cover" />
        </div>
        {a.caption && <figcaption className="mt-3.75 text-meta italic text-muted">{a.caption}</figcaption>}
      </Reveal>

      <div className="mt-10 flex flex-col gap-10 md:mt-19 xl:flex-row xl:gap-0">
        {/* sidebar meta */}
        <Reveal as="dl" className="flex flex-wrap gap-x-10 gap-y-6.5 xl:w-39.25 xl:shrink-0 xl:flex-col xl:self-start">
          <MetaItem label="Date Posted:" value={a.date.includes(",") ? a.date : `${a.date}, 2025`} />
          {a.author && <MetaItem label={byLabel} value={a.author} />}
          {a.photographer && <MetaItem label="Photographed by:" value={a.photographer} />}
        </Reveal>

        {/* main column */}
        <article className="min-w-0 xl:ml-46.75 xl:w-194.75">
          <Reveal className="flex flex-wrap items-center justify-between gap-4 pt-1.75">
            <ShareBar title={a.title} />
            {a.tags && (
              <ul className="flex flex-wrap gap-4 xl:-mt-1.75">
                {a.tags.map((t) => (
                  <li key={t}>
                    <Link
                      href={`/search?q=${encodeURIComponent(t)}`}
                      className="flex items-center justify-center rounded-xl border border-black px-3 py-2.5 text-nav font-medium text-ink transition-colors duration-300 hover:bg-maroon hover:border-maroon hover:text-white"
                    >
                      <span className="trim-cap">{t}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-8.75 text-nav font-medium text-maroon">{topic}</p>
            <h1 className="mt-5 text-3xl font-semibold leading-10 text-black md:text-article md:leading-12.25 xl:w-191.25">{a.title}</h1>
            {a.pullQuote && a.section !== "features" && <p className="mt-6 text-lead italic leading-6 text-body">{a.pullQuote}</p>}
            {lead && <p className="mt-8.75 text-body text-black">{lead.text}</p>}
          </Reveal>

          {rest.length > 0 && (
            <Reveal className="mt-14">
              {a.section === "features" && a.pullQuote ? (
                <BodyBlocks blocks={[{ type: "quote", text: a.pullQuote }, ...rest]} />
              ) : (
                <BodyBlocks blocks={rest} />
              )}
            </Reveal>
          )}

          {/* previous / next */}
          <nav aria-label="More stories" className="mt-20 md:mt-27.5">
            <div className="flex justify-between text-nav text-black">
              <span className="flex items-center gap-3">
                <Svg src="/img/ui/prev.svg" width={18} height={15} />
                <span className="trim-cap">Previous</span>
              </span>
              <span className="flex items-center gap-3">
                <span className="trim-cap">Next</span>
                <Svg src="/img/ui/next.svg" width={18} height={15} />
              </span>
            </div>
            <div className="mt-5.75 flex justify-between gap-6">
              <Link href={articleHref(prev)} className="group flex min-w-0 flex-1 items-center gap-6">
                <span className="relative size-16 shrink-0 overflow-hidden bg-placeholder md:size-22.75">
                  <Image src={prev.image} alt="" fill sizes="91px" className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-110" />
                </span>
                <span className="text-card font-semibold leading-4.75 text-black transition-colors group-hover:text-maroon md:w-51.25">{prev.title}</span>
              </Link>
              <Link href={articleHref(next)} className="group flex min-w-0 flex-1 items-center justify-end gap-6 text-right">
                <span className="text-card font-semibold leading-4.75 text-black transition-colors group-hover:text-maroon md:w-51.25">{next.title}</span>
                <span className="relative size-16 shrink-0 overflow-hidden bg-placeholder md:size-22.75">
                  <Image src={next.image} alt="" fill sizes="91px" className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-110" />
                </span>
              </Link>
            </div>
          </nav>

          {/* related */}
          <section className="mt-12.25">
            <h2 className="text-lead font-semibold leading-4.75 text-black">Related {meta.label === "News" ? "News" : "Stories"}</h2>
            <div className="mt-6.25 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-3">
              {related.map((r, i) => (
                <GridCard key={r.slug} a={r} delay={i * 90} aspect="aspect-244/188" />
              ))}
            </div>
          </section>
        </article>
      </div>
    </Container>
  );
}
