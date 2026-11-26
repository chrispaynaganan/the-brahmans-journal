import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return <InfoPage title="Privacy Policy" />;
}
