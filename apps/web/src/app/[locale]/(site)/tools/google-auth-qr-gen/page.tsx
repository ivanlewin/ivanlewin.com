import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { formatRich } from "@/i18n/format";
import { getMessages } from "@/i18n/messages";
import { ExternalLink } from "@ivanlewin/ui/external-link";

import { OtpGenerator } from "./otp-generator";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools/google-auth-qr-gen">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { otp } = await getMessages(locale);
  return { title: otp.title, description: otp.summary };
}

export default async function OtpPage({ params }: PageProps<"/[locale]/tools/google-auth-qr-gen">) {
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
      breadcrumbs={[
        { href: "/", label: messages.nav.home },
        { href: "/tools", label: messages.nav.tools },
      ]}
      title={messages.otp.title}
      description={
        <>
          {messages.otp.intro.map((paragraph) => (
            <p key={paragraph}>{formatRich(paragraph, { link })}</p>
          ))}
        </>
      }
    >
      <OtpGenerator />
    </ToolPage>
  );
}
