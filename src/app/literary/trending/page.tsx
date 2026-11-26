import type { Metadata } from "next";
import { ListingPage } from "@/components/ListingPage";
import { bySection } from "@/lib/content";

export const metadata: Metadata = { title: "Literary — Trending" };

export default function Page() {
  return <ListingPage section="literary" title="TRENDING" items={bySection("literary").filter((a) => a.group === "internal")} />;
}
