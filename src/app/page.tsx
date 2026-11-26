import Image from "next/image";
import Link from "next/link";
import { StackCard } from "@/components/cards";
import { Reveal } from "@/components/Reveal";
import { FiveUp, LeadWithList, XWidget } from "@/components/sections";
import { Chip, Container, Cta, Rule, SectionHeader, Svg, VRule } from "@/components/ui";
import { articleHref, get } from "@/lib/content";

export default function HomePage() {
  const hero = get("news", "lipa-city-launches-new-tech-hub");
  const left = [get("news", "annual-coffee-festival-draws-local-tourists"), get("news", "lnhs-debate-team-wins-regional-championship")];
  const right = get("news", "road-widening-project-near-p-torres-street-begins");
  const internal = [
    "ub-lipa-opens-new-student-wellness-center",
    "college-of-engineering-hosts-robotics-expo-2025",
    "ub-lipa-library-extends-hours-for-midterm-week",
    "ub-chorale-triumphs-in-national-competition",
    "ub-plants-500-trees-in-lipa-grounds",
  ].map((s) => get("news", s));
  const externalLead = get("news", "sm-lipa-expands-with-new-transport-hub");
  const external = [
    "lipa-cathedral-begins-renovation-of-historic-facade",
    "batangas-distributes-free-school-supplies",
    "lipa-police-launch-anti-scam-information-drive",
    "farmers-market-in-lipa-showcases-organic-produce",
  ].map((s) => get("news", s));

  return (
    <Container className="pt-8 md:pt-10.5">
      <h1 className="sr-only">The Brahmans’ Journal — News</h1>

      {/* ── Top story band ───────────────────────────── */}
      <section className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 xl:flex xl:gap-0">
        <div className="contents xl:flex xl:w-51.25 xl:shrink-0 xl:flex-col xl:gap-9">
          {left.map((a, i) => (
            <StackCard key={a.slug} a={a} delay={200 + i * 120} readMoreWeight={i === 0 ? "semibold" : "bold"} />
          ))}
        </div>

        <VRule className="ml-3 mr-2.75" />

        {/* hero */}
        <article className="order-first col-span-full flex flex-col items-center xl:order-none xl:min-w-0 xl:flex-1">
          <Reveal className="flex w-full flex-col items-center gap-6.25">
            <Link href={articleHref(hero)} className="group flex w-full flex-col gap-7">
              <div className="relative aspect-894/427 w-full overflow-hidden bg-placeholder">
                <Image
                  src={hero.image}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1280px) 894px, 100vw"
                  className="object-cover transition-transform duration-1000 ease-editorial group-hover:scale-103"
                />
                {hero.tag && <Chip blur>{hero.tag}</Chip>}
              </div>
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex items-center gap-2 text-meta text-muted">
                  <time>{hero.date}</time>
                  <Svg src="/img/ui/dot4.svg" width={4} height={4} />
                  <p>{hero.kicker}</p>
                </div>
                <h2 className="max-w-4xl text-2xl font-semibold leading-8 text-black transition-colors duration-300 group-hover:text-maroon md:text-display md:leading-10">
                  {hero.title}
                </h2>
              </div>
            </Link>
            <p className="text-center text-meta text-body">{hero.excerpt}</p>
          </Reveal>
          <Reveal delay={150} className="mt-5.5">
            <Cta href={articleHref(hero)} />
          </Reveal>
        </article>

        <VRule className="ml-3 mr-2.75" />

        <div className="contents xl:flex xl:w-51.25 xl:shrink-0 xl:flex-col xl:gap-9.25">
          <StackCard a={right} delay={320} />
          <XWidget />
        </div>
      </section>

      <Rule className="mt-14 xl:mt-11.5" />

      {/* ── Internal ───────────────────────────── */}
      <div className="mt-9">
        <FiveUp title="INTERNAL" href="/news/internal" items={internal} />
      </div>

      <Rule className="mt-12.25" />

      {/* ── External ───────────────────────────── */}
      <section className="mt-9">
        <Reveal>
          <SectionHeader title="EXTERNAL" href="/news/external" />
        </Reveal>
        <div className="mt-9.25">
          <LeadWithList lead={externalLead} list={external} />
        </div>
      </section>
    </Container>
  );
}
