import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function Page() {
  return <InfoPage title="Terms & Conditions" />;
}
