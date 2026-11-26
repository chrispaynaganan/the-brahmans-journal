import type { Metadata } from "next";
import { ListingPage } from "@/components/ListingPage";
import { bySection } from "@/lib/content";

export const metadata: Metadata = { title: "DevComm — Internal" };

export default function Page() {
  return <ListingPage section="devcomm" title="INTERNAL" items={bySection("devcomm").filter((a) => a.group === "internal")} />;
}
