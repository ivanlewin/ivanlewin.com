import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { LocaleLink } from "@/i18n/link";
import { getMessages } from "@/i18n/messages";
import { textLinkClass } from "@ivanlewin/ui/text-link";

import { Ballot } from "./ballot";
import { NameForm } from "./name-form";
import { getBallot } from "./store";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/oscars">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { oscars } = await getMessages(locale);
  return { title: oscars.title, description: oscars.summary };
}

/** /oscars asks for a name; /oscars?name=… opens that person's ballot. */
export default async function OscarsPage({ params, searchParams }: PageProps<"/[locale]/oscars">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typed = (await searchParams).name;
  const [messages, ballot] = await Promise.all([getMessages(locale), getBallot(typed)]);
  const { oscars } = messages;

  return (
    <ToolPage
      title={oscars.title}
      description={
        <>
          <p>{oscars.description}</p>
          <p>
            <LocaleLink href="/oscars/compare" className={textLinkClass}>
              {oscars.compareLink}
            </LocaleLink>
          </p>
        </>
      }
    >
      {ballot ? (
        // A new name is a new ballot, with new state.
        <Ballot key={ballot.key} name={ballot.name} initial={ballot.picks} />
      ) : (
        <NameForm invalid={typed !== undefined} />
      )}
    </ToolPage>
  );
}
