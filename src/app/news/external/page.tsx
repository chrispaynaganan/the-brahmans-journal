import type { Metadata } from "next";
import { ListingPage } from "@/components/ListingPage";
import { bySection } from "@/lib/content";

export const metadata: Metadata = { title: "External News" };

export default function Page() {
  return <ListingPage section="news" title="EXTERNAL" items={bySection("news").filter((a) => a.group === "external")} />;
}
