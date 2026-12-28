import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { LocaleLink } from "@/i18n/link";
import { getMessages } from "@/i18n/messages";
import { textLinkClass } from "@ivanlewin/ui/text-link";

import { Ballot } from "./ballot";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/oscars">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { oscars } = await getMessages(locale);
  return { title: oscars.title, description: oscars.summary };
}

export default async function OscarsPage({ params }: PageProps<"/[locale]/oscars">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const { oscars } = messages;

  return (
    <ToolPage
      breadcrumbs={[{ href: "/", label: messages.nav.home }]}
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
      <Ballot />
    </ToolPage>
  );
}
