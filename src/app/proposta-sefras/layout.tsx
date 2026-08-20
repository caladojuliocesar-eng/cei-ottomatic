import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proposta Executiva SEFRAS — Ottomatic Tech Labs",
  description: "Transformação Digital & Eficiência Pedagógica nos CEIs SEFRAS",
};

export default function PropostaSefrasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
