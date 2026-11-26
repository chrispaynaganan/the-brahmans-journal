import Image from "next/image";
import Link from "next/link";
import { articleHref, type Article } from "@/lib/content";
import { Chip, Cta, ReadMore } from "./ui";
import { Reveal } from "./Reveal";

const titleCls = "text-card font-semibold leading-4.75 text-black";
const excerptCls = "text-meta leading-4.75 text-body";
const dateCls = "text-meta text-date";

/** Strips the trailing "..." so Read More can sit inline, like the design. */
function Excerpt({ a, weight }: { a: Article; weight?: "bold" | "semibold" }) {
  const truncated = /\.\.\.\s*$/.test(a.excerpt);
  const text = a.excerpt.replace(/\s*\.\.\.\s*$/, "");
  return (
    <p className={excerptCls}>
      {text}
      {truncated ? " ... " : " "}
      <ReadMore href={articleHref(a)} weight={weight} />
    </p>
  );
}

function Thumb({
  a,
  aspect,
  sizes,
  priority = false,
  chip,
  className = "",
}: {
  a: Article;
  aspect: string;
  sizes: string;
  priority?: boolean;
  chip?: string;
  className?: string;
}) {
  return (
    <Link
      href={articleHref(a)}
      aria-label={a.title}
      className={`group/img relative block overflow-hidden bg-placeholder ${aspect} ${className || "w-full"}`}
    >
      <Image
        src={a.image}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-1000 ease-editorial group-hover/img:scale-105"
      />
      {chip && <Chip blur={false}>{chip}</Chip>}
    </Link>
  );
}

function Title({ a, className = "" }: { a: Article; className?: string }) {
  return (
    <h3 className={`${titleCls} ${className}`}>
      <Link href={articleHref(a)} className="link-sweep transition-colors hover:text-maroon">
        {a.title}
      </Link>
    </h3>
  );
}

/** Narrow stacked card — homepage side columns (205 × 157 image). */
export function StackCard({ a, delay = 0, readMoreWeight = "semibold" }: { a: Article; delay?: number; readMoreWeight?: "bold" | "semibold" }) {
  return (
    <Reveal delay={delay} as="article" className="flex flex-col">
      <Thumb a={a} aspect="aspect-205/157" sizes="(min-width: 1280px) 205px, (min-width: 768px) 33vw, 100vw" />
      <Title a={a} className="mt-3" />
      <div className="mt-4">
        <Excerpt a={a} weight={readMoreWeight} />
      </div>
      <time className={`mt-6 ${dateCls}`}>{a.date}</time>
    </Reveal>
  );
}

/** Grid card — 5-up rows (251 × 188) and the 2-up "Latest" grid (320 × 188). */
export function GridCard({
  a,
  delay = 0,
  wide = false,
  aspect,
  className = "",
}: {
  a: Article;
  delay?: number;
  wide?: boolean;
  aspect?: string;
  className?: string;
}) {
  return (
    <Reveal delay={delay} as="article" className={`flex flex-col ${className}`}>
      <Thumb
        a={a}
        aspect={aspect ?? (wide ? "aspect-320/188" : "aspect-251/188")}
        sizes={wide ? "(min-width: 1280px) 320px, (min-width: 640px) 50vw, 100vw" : "(min-width: 1280px) 251px, (min-width: 768px) 20vw, 260px"}
      />
      <Title a={a} className="mt-3" />
      <div className="mt-4">
        <Excerpt a={a} />
      </div>
      <time className={`mt-6 ${dateCls}`}>{a.date}</time>
    </Reveal>
  );
}

/** Text-left / thumbnail-right row (320 text + 205 × 134 image). */
export function ListRow({ a, delay = 0 }: { a: Article; delay?: number }) {
  return (
    <Reveal delay={delay} as="article" className="flex items-start gap-4 sm:gap-6">
      <div className="flex min-w-0 flex-1 flex-col xl:w-80 xl:flex-none">
        <Title a={a} />
        <p className={`mt-6.25 ${excerptCls}`}>{a.excerpt}</p>
        <time className={`mt-6.25 ${dateCls}`}>{a.date}</time>
      </div>
      <Thumb
        a={a}
        aspect="aspect-205/134"
        sizes="(min-width: 640px) 205px, 128px"
        className="w-32 shrink-0 sm:w-51.25"
      />
    </Reveal>
  );
}

/** Large lead story (779 × 464 image) with headline, date, excerpt and CTA. */
export function LeadStory({
  a,
  cta = "Read More",
  priority = false,
}: {
  a: Article;
  cta?: string;
  priority?: boolean;
}) {
  return (
    <Reveal as="article" className="flex flex-col">
      <Thumb
        a={a}
        aspect="aspect-779/464"
        sizes="(min-width: 1280px) 779px, 100vw"
        priority={priority}
        chip={a.tag}
      />
      <h2 className="mt-4.75 text-headline font-semibold text-black">
        <Link href={articleHref(a)} className="link-sweep transition-colors hover:text-maroon">
          {a.title}
        </Link>
      </h2>
      <time className={`mt-5 ${dateCls}`}>{a.date}</time>
      <p className={`mt-8.25 ${excerptCls}`}>{a.excerpt}</p>
      <div className="mt-8">
        <Cta href={articleHref(a)}>{cta}</Cta>
      </div>
    </Reveal>
  );
}
