import type { Metadata } from "next";
import { EditorialWithLatest, LeadWithList } from "@/components/sections";
import { Container, Rule } from "@/components/ui";
import { bySection } from "@/lib/content";

export const metadata: Metadata = { title: "Opinion" };

export default function OpinionPage() {
  const all = bySection("opinion");
  const [lead, ...rest] = all.filter((a) => !a.group && !a.kicker);
  const editorial = all.find((a) => a.kicker)!;
  const latest = all.filter((a) => a.group === "internal");

  return (
    <Container className="pt-8 md:pt-9.5">
      <h1 className="sr-only">Opinion</h1>
      <LeadWithList lead={lead} list={rest} priority />
      <Rule className="mt-14 xl:mt-12.25" />
      <div className="mt-9">
        <EditorialWithLatest editorial={editorial} latest={latest} />
      </div>
    </Container>
  );
}
