import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Layout Guidelines" };

export default function Page() {
  return <InfoPage title="Layout Guidelines" />;
}
