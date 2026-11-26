import type { Metadata } from "next";
import { ListingPage } from "@/components/ListingPage";
import { bySection } from "@/lib/content";

export const metadata: Metadata = { title: "Internal News" };

export default function Page() {
  return <ListingPage section="news" title="INTERNAL" items={bySection("news").filter((a) => a.group === "internal")} />;
}
