import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui";
import { SearchResults } from "./SearchResults";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <Container className="pt-8 md:pt-11.75">
      <Suspense fallback={<p className="text-nav text-muted">Searching…</p>}>
        <SearchResults />
      </Suspense>
    </Container>
  );
}
