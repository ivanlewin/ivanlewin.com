import type { Metadata } from "next";

import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { ColectivosMap } from "./colectivos-map";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools/colectivos">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { map } = (await getMessages(locale)).colectivos;
  return {
    title: map.title,
    description: map.description,
    alternates: pageAlternates("/tools/colectivos", locale),
  };
}

/** The map fills the window under the header. It turns off the text grain (globals.css), which
 *  would also grain the map. */
export default function ColectivosPage() {
  return (
    <main data-grain="off" className="relative flex min-h-0 flex-1 flex-col">
      <ColectivosMap />
    </main>
  );
}
