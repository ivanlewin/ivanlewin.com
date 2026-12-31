import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { formatRich } from "@/i18n/format";
import { getMessages } from "@/i18n/messages";
import { ExternalLink } from "@ivanlewin/ui/external-link";

import { OtpGenerator } from "./otp-generator";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools/otp">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { otp } = await getMessages(locale);
  return {
    title: otp.title,
    description: otp.summary,
    alternates: pageAlternates("/tools/otp", locale),
  };
}

export default async function OtpPage({ params }: PageProps<"/[locale]/tools/otp">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const link = (
    <ExternalLink href="https://github.com/google/google-authenticator/wiki/Key-Uri-Format">
      {messages.otp.keyUriFormat}
    </ExternalLink>
  );

  return (
    <ToolPage
      breadcrumbs={[{ href: "/tools", label: messages.tools.title }]}
      title={messages.otp.title}
      description={<p>{formatRich(messages.otp.intro, { link })}</p>}
    >
      <OtpGenerator />
    </ToolPage>
  );
}
