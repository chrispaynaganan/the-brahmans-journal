import Link from "next/link";
import { Container, Rule, Svg } from "./ui";
import { Reveal } from "./Reveal";
import { SITE } from "@/lib/site";

/** Shared layout for the footer's Quick Links pages. */
export function InfoPage({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <Container className="pt-8 md:pt-10.25">
      <Link href="/" className="group inline-flex items-center gap-3 text-body text-black transition-colors hover:text-maroon">
        <Svg src="/img/ui/back.svg" width={21} height={17} className="transition-transform duration-300 group-hover:-translate-x-1" />
        <span className="trim-cap">Return to News</span>
      </Link>
      <Reveal className="mt-11 max-w-194.75">
        <h1 className="text-3xl font-semibold leading-10 text-black md:text-article md:leading-12.25">{title}</h1>
        <Rule className="mt-8" />
        <div className="mt-8 flex flex-col gap-6 text-body text-body">
          {children ?? (
            <>
              <p>This page is being prepared by the editorial board of {SITE.name}.</p>
              <p>
                For questions in the meantime, write to{" "}
                <a href={`mailto:${SITE.email}`} className="text-maroon underline underline-offset-2">
                  {SITE.email}
                </a>
                .
              </p>
            </>
          )}
        </div>
      </Reveal>
    </Container>
  );
}
