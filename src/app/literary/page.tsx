import type { Metadata } from "next";
import { FiveUp, LeadWithList } from "@/components/sections";
import { Container, Rule } from "@/components/ui";
import { bySection } from "@/lib/content";

export const metadata: Metadata = { title: "Literary" };

export default function LiteraryPage() {
  const all = bySection("literary");
  const [lead, ...rest] = all.filter((a) => !a.group);
  const trending = all.filter((a) => a.group === "internal");

  return (
    <Container className="pt-8 md:pt-12.75">
      <h1 className="sr-only">Literary</h1>
      <LeadWithList lead={lead} list={rest} cta="View Literature" priority />
      <Rule className="mt-14 xl:mt-12.25" />
      <div className="mt-9">
        <FiveUp title="TRENDING" href="/literary/trending" items={trending} />
      </div>
    </Container>
  );
}
