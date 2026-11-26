/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** 1352px content column with 80px gutters at the 1512 design width. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="px-5 md:px-10">
      <div className={`mx-auto w-full max-w-338 ${className}`}>{children}</div>
    </div>
  );
}

/** Figma SVG assets are rendered at their intrinsic size. */
export function Svg({
  src,
  width,
  height,
  className = "",
  alt = "",
}: {
  src: string;
  width: number;
  height: number;
  className?: string;
  alt?: string;
}) {
  return <img src={src} width={width} height={height} alt={alt} className={`block max-w-none ${className}`} draggable={false} />;
}

export function Rule({ className = "" }: { className?: string }) {
  return <hr className={`border-0 border-t border-rule ${className}`} />;
}

export function VRule({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`hidden w-px shrink-0 self-stretch bg-rule xl:block ${className}`} />;
}

/** Primary CTA — Enabled / Hovered / Pressed states from the Figma component. */
export function Cta({
  href,
  children = "Read More",
  className = "",
}: {
  href: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group/cta inline-flex items-center gap-2.5 bg-maroon px-4 py-2.5 text-meta font-medium text-white transition-colors duration-300 hover:bg-maroon-hover active:bg-maroon-pressed active:text-pressed-ink ${className}`}
    >
      <span className="trim-cap">{children}</span>
      <Svg
        src="/img/ui/arrow.svg"
        width={15}
        height={12}
        className="transition-transform duration-500 ease-editorial group-hover/cta:translate-x-1"
      />
    </Link>
  );
}

export function SectionHeader({
  title,
  href,
  linkLabel = "View All",
  weight = "semibold",
  className = "",
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  weight?: "semibold" | "medium";
  className?: string;
}) {
  return (
    <div className={`flex items-end justify-between gap-6 ${className}`}>
      <h2 className={`text-section text-black ${weight === "semibold" ? "font-semibold" : "font-medium"}`}>{title}</h2>
      {href && (
        <Link href={href} className="text-section font-medium text-black underline decoration-1 underline-offset-4 transition-colors hover:text-maroon">
          <span className="trim-cap">{linkLabel}</span>
        </Link>
      )}
    </div>
  );
}

export function Chip({ children, blur = false }: { children: ReactNode; blur?: boolean }) {
  return (
    <span
      className={`absolute left-6.25 top-5.25 z-10 flex items-center justify-center p-3 text-nav text-black ${
        blur ? "bg-white/80 backdrop-blur-xs" : "bg-white"
      }`}
    >
      <span className="trim-cap">{children}</span>
    </span>
  );
}

export function ReadMore({ href, weight = "bold" }: { href: string; weight?: "bold" | "semibold" }) {
  return (
    <Link
      href={href}
      className={`text-black underline decoration-1 underline-offset-2 transition-colors hover:text-maroon ${
        weight === "bold" ? "font-bold" : "font-semibold"
      }`}
    >
      Read More
    </Link>
  );
}

export function ExternalLink(props: ComponentProps<"a">) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}
