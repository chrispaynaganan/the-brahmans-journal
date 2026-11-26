import type { Metadata } from "next";
import { FiveUp, LeadWithList } from "@/components/sections";
import { Container, Rule } from "@/components/ui";
import { bySection } from "@/lib/content";

export const metadata: Metadata = { title: "DevComm" };

export default function DevCommPage() {
  const all = bySection("devcomm");
  const [lead, ...rest] = all.filter((a) => !a.group);
  const internal = all.filter((a) => a.group === "internal");

  return (
    <Container className="pt-8 md:pt-9.5">
      <h1 className="sr-only">Development Communication</h1>
      <LeadWithList lead={lead} list={rest} priority />
      <Rule className="mt-14 xl:mt-12.25" />
      <div className="mt-9">
        <FiveUp title="INTERNAL" href="/devcomm/internal" items={internal} />
      </div>
    </Container>
  );
}
