import type { Metadata } from "next";
import { GraphicsKindPage } from "@/components/graphics";
import { Container } from "@/components/ui";

export const metadata: Metadata = { title: "Graphics — Cartoons" };

export default function GraphicsPage() {
  return (
    <Container>
      <GraphicsKindPage kind="cartoons" />
    </Container>
  );
}
