import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/ArticleView";
import { bySection, getArticle, type SectionKey } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

/** Builds the static params, metadata and page for /<section>/<slug>. */
export function articleRoute(section: SectionKey) {
  return {
    generateStaticParams() {
      return bySection(section).map((a) => ({ slug: a.slug }));
    },
    async generateMetadata({ params }: Props): Promise<Metadata> {
      const a = getArticle(section, (await params).slug);
      if (!a) return {};
      return {
        title: a.title,
        description: a.excerpt.replace(/\s*\.\.\.\s*$/, "…"),
        openGraph: { title: a.title, images: [a.image] },
      };
    },
    async Page({ params }: Props) {
      const a = getArticle(section, (await params).slug);
      if (!a) notFound();
      return <ArticleView a={a} />;
    },
  };
}
