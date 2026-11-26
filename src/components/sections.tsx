import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/content";
import { articleHref } from "@/lib/content";
import { GridCard, LeadStory, ListRow } from "./cards";
import { Reveal } from "./Reveal";
import { SectionHeader, Svg, VRule } from "./ui";
import { SITE } from "@/lib/site";

/** Lead story (779) | divider | four list rows (549). Used on every section page. */
export function LeadWithList({
  lead,
  list,
  cta,
  priority = false,
}: {
  lead: Article;
  list: Article[];
  cta?: string;
  priority?: boolean;
}) {
  return (
    <section className="flex flex-col gap-12 xl:flex-row xl:gap-0">
      <div className="min-w-0 xl:flex-1">
        <LeadStory a={lead} cta={cta} priority={priority} />
      </div>
      <VRule className="ml-3 mr-2.75" />
      <div className="flex flex-col gap-10 xl:w-137.25 xl:shrink-0 xl:gap-11.5">
        {list.map((a, i) => (
          <ListRow key={a.slug} a={a} delay={i * 90} />
        ))}
      </div>
    </section>
  );
}

/** Header + five cards. Scrolls horizontally on phones, 3-up on tablets, 5-up on desktop. */
export function FiveUp({
  title,
  href,
  items,
}: {
  title: string;
  href?: string;
  items: Article[];
}) {
  return (
    <section>
      <Reveal>
        <SectionHeader title={title} href={href} />
      </Reveal>
      <div className="-mx-5 mt-9.25 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-y-12 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-5">
        {items.map((a, i) => (
          <GridCard key={a.slug} a={a} delay={i * 80} className="w-64 shrink-0 snap-start md:w-auto" />
        ))}
      </div>
    </section>
  );
}

/** Grey editorial panel (664) + "LATEST" 2-up grid (664). Sports & Opinion. */
export function EditorialWithLatest({
  editorial,
  latest,
}: {
  editorial: Article;
  latest: Article[];
}) {
  return (
    <section className="flex flex-col gap-14 xl:flex-row xl:items-start xl:gap-6">
      <Reveal as="article" className="flex flex-col gap-9 bg-panel px-4 pb-4 pt-6 xl:w-166 xl:shrink-0">
        <h2 className="text-section font-semibold text-black">{editorial.kicker}</h2>
        <div className="flex flex-col gap-4.75">
          <Link href={articleHref(editorial)} className="group/img relative block aspect-632/406 w-full overflow-hidden bg-placeholder">
            <Image
              src={editorial.image}
              alt=""
              fill
              sizes="(min-width: 1280px) 632px, 100vw"
              className="object-cover transition-transform duration-1000 ease-editorial group-hover/img:scale-105"
            />
          </Link>
          <div className="flex flex-col gap-6">
            <h3 className="text-headline font-semibold leading-8 text-black">
              <Link href={articleHref(editorial)} className="link-sweep transition-colors hover:text-maroon">
                {editorial.title}
              </Link>
            </h3>
            <time className="text-meta text-date">{editorial.date}</time>
            <div className="flex flex-col gap-6 text-body">
              {editorial.pullQuote && <p className="text-lead italic leading-6">{editorial.pullQuote}</p>}
              <div className="text-meta leading-4.75">
                {editorial.body
                  ?.filter((b) => b.type === "p")
                  .map((b, i) => (
                    <p key={i} className="trim-none">
                      {b.text}
                    </p>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="min-w-0 flex-1">
        <Reveal>
          <h2 className="text-section font-medium text-black">LATEST</h2>
        </Reveal>
        <div className="mt-7 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 xl:gap-y-15.5">
          {latest.map((a, i) => (
            <GridCard key={a.slug} a={a} wide delay={(i % 2) * 90} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Posts from @thebrahmansjournal" X embed placeholder card from the homepage. */
export function XWidget() {
  return (
    <Reveal className="flex min-h-61.75 flex-col overflow-hidden rounded-lg border border-placeholder font-x">
      <div className="flex items-center justify-center border-b border-placeholder bg-x-blue/10 p-2.5">
        <p className="text-meta font-medium leading-4.75 text-x-label">Posts from @{SITE.xHandle}</p>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-4.75 p-4">
        <div className="flex h-7 w-7.75 items-center justify-center">
          <Svg src="/img/ui/xlogo.svg" width={28.9679} height={28} />
        </div>
        <div className="flex flex-col gap-4">
          <p className="text-widget font-bold text-x-ink">Nothing to see here yet</p>
          <p className="text-meta text-x-muted">When they post, their post will show up here</p>
        </div>
        <a
          href={SITE.social.x}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start rounded-x bg-x-blue px-4 py-2.5 text-meta font-bold text-white transition-[filter,transform] duration-300 hover:brightness-110 active:scale-95"
        >
          <span className="trim-cap">View on X</span>
        </a>
      </div>
    </Reveal>
  );
}
