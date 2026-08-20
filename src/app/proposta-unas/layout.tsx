import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proposta Executiva UNAS — Ottomatic Tech Labs",
  description: "Transformação Digital & Eficiência Pedagógica nos CEIs Conveniados UNAS",
};

export default function PropostaUnasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
