import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import { ConfirmForm } from "./confirm-form";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/signin/confirm">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { auth } = await getMessages(locale);
  return { title: auth.title, robots: { index: false } };
}

/**
 * The page of the link in the email (?token=…). Opening it does nothing: an email scanner can
 * open it too. The button signs in.
 */
export default async function ConfirmPage({
  params,
  searchParams,
}: PageProps<"/[locale]/signin/confirm">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const token = (await searchParams).token;
  const { auth } = await getMessages(locale);

  return (
    <ToolPage title={auth.title} description={<p>{auth.confirmHint}</p>}>
      <ConfirmForm token={typeof token === "string" ? token : ""} />
    </ToolPage>
  );
}
