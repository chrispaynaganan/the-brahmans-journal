import type { Metadata } from "next";
import { ListingPage } from "@/components/ListingPage";
import { bySection } from "@/lib/content";

export const metadata: Metadata = { title: "Features — Internal" };

export default function Page() {
  return <ListingPage section="features" title="INTERNAL" items={bySection("features").filter((a) => a.group === "internal")} />;
}
