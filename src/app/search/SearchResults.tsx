"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { ARTICLES, SECTION_META, articleHref } from "@/lib/content";
import { Rule } from "@/components/ui";

function norm(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function SearchResults() {
  const q = useSearchParams().get("q")?.trim() ?? "";

  const results = useMemo(() => {
    if (!q) return [];
    const terms = norm(q).split(/\s+/).filter(Boolean);
    return ARTICLES.map((a) => {
      const hay = norm([a.title, a.excerpt, a.tags?.join(" ") ?? "", a.topic ?? "", ...(a.body?.map((b) => ("text" in b ? b.text : b.caption)) ?? [])].join(" "));
      const title = norm(a.title);
      const score = terms.reduce((s, t) => s + (hay.includes(t) ? 1 : -100) + (title.includes(t) ? 2 : 0), 0);
      return { a, score };
    })
      .filter((r) => r.score > 0)
      .sort((x, y) => y.score - x.score)
      .map((r) => r.a);
  }, [q]);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-headline font-semibold text-black">{q ? <>Results for “{q}”</> : "Search The Brahmans’ Journal"}</h1>
        {q && <p className="text-meta text-date">{results.length} {results.length === 1 ? "story" : "stories"}</p>}
      </div>
      <Rule className="mt-6" />
      {q && results.length === 0 && (
        <p className="mt-10 text-nav text-muted">No stories matched your search. Try another word, or browse a section above.</p>
      )}
      {!q && <p className="mt-10 text-nav text-muted">Use the search icon at the top of the page to look for a story.</p>}
      <ul className="flex flex-col">
        {results.map((a, i) => (
          <li key={`${a.section}-${a.slug}`} className="animate-fade-up border-b border-rule" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
            <Link href={articleHref(a)} className="group flex items-start gap-4 py-6 sm:gap-6">
              <span className="relative aspect-205/134 w-32 shrink-0 overflow-hidden bg-placeholder sm:w-51.25">
                <Image src={a.image} alt="" fill sizes="205px" className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105" />
              </span>
              <span className="flex min-w-0 flex-col gap-4">
                <span className="text-meta font-medium uppercase text-maroon">{SECTION_META[a.section].label}</span>
                <span className="text-lead font-semibold text-black transition-colors group-hover:text-maroon">{a.title}</span>
                <span className="hidden text-meta leading-4.75 text-body sm:block">{a.excerpt}</span>
                <span className="text-meta text-date">{a.date}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
