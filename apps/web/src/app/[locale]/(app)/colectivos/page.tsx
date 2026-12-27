import type { Metadata } from "next";

import { ColectivosMap } from "./colectivos-map";

// The map is in Spanish in both languages of the site, like its data and its explanation.

export const metadata: Metadata = {
  title: "Colectivos, cuadra por cuadra",
  description:
    "Qué colectivos pasan por cada cuadra de la Ciudad de Buenos Aires, y a cuáles se llega caminando.",
  icons: { icon: "/colectivos/favicon.png" },
};

export default function ColectivosPage() {
  return <ColectivosMap />;
}
