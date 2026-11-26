import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { FiveUp, LeadWithList } from "@/components/sections";
import { Container, Rule } from "@/components/ui";
import { articleHref, bySection } from "@/lib/content";

export const metadata: Metadata = { title: "Features" };

export default function FeaturesPage() {
  const all = bySection("features");
  const interview = all.find((a) => a.pullQuote)!;
  const [lead, ...rest] = all.filter((a) => !a.group && a !== interview);
  const internal = all.filter((a) => a.group === "internal");
  const paragraphs = interview.body?.filter((b) => b.type === "p") ?? [];

  return (
    <Container className="pt-8 md:pt-13">
      <h1 className="sr-only">Features</h1>

      {/* ── Exclusive interview ───────────────────────────── */}
      <section>
        <Reveal>
          <Link href={articleHref(interview)} className="group relative block aspect-4/3 w-full overflow-hidden bg-placeholder md:aspect-1352/759">
            <Image
              src={interview.image}
              alt=""
              fill
              priority
              sizes="(min-width: 1352px) 1352px, 100vw"
              className="object-cover object-top transition-transform duration-1000 ease-editorial group-hover:scale-103"
            />
            <span className="absolute left-6.25 top-6.75 flex items-center justify-center bg-white p-3 text-nav text-black">
              <span className="trim-cap">{interview.tag}</span>
            </span>
          </Link>
        </Reveal>

        <div className="mt-10.5 flex flex-col gap-8 lg:flex-row lg:gap-6">
          <Reveal className="lg:w-108.75 lg:shrink-0">
            <h2 className="text-headline font-semibold leading-8.5 text-black">
              <Link href={articleHref(interview)} className="link-sweep transition-colors hover:text-maroon">
                {interview.title}
              </Link>
            </h2>
          </Reveal>

          <Reveal delay={120} className="min-w-0 flex-1">
            <div className="flex items-center gap-4.75">
              <span aria-hidden className="h-10 w-0.5 shrink-0 rounded-full bg-maroon" />
              <blockquote className="text-section italic leading-4.75 text-body">{interview.pullQuote}</blockquote>
            </div>
            <div className="mt-7.25 grid grid-cols-1 gap-6 text-meta leading-4.75 text-body md:grid-cols-2">
              {paragraphs.map((p, i) => (
                <p key={i}>{p.text}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Rule className="mt-14 xl:mt-12.25" />

      <div className="mt-9.5">
        <LeadWithList lead={lead} list={rest} />
      </div>

      <Rule className="mt-14 xl:mt-12.25" />

      <div className="mt-9">
        <FiveUp title="INTERNAL" href="/features/internal" items={internal} />
      </div>
    </Container>
  );
}
