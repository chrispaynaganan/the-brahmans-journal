import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Archive of Issues" };

export default function Page() {
  return <InfoPage title="Archive of Issues" />;
}
