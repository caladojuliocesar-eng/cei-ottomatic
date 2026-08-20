import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proposta Executiva BOMPAR — Ottomatic Tech Labs",
  description: "Transformação Digital & Eficiência Pedagógica nos CEIs Conveniados BOMPAR",
};

export default function PropostaBomparLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
