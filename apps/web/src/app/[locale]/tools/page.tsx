import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ToolPage } from "@/components/tool-page";
import { isLocale } from "@/i18n/config";
import { LocaleLink } from "@/i18n/link";
import { getMessages } from "@/i18n/messages";
import { ArrowRight } from "@ivanlewin/ui/icons";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { tools } = await getMessages(locale);
  return { title: tools.title, description: tools.description };
}

export default async function ToolsPage({ params }: PageProps<"/[locale]/tools">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const tools = [
    {
      href: "/tools/google-auth-qr-gen",
      title: messages.otp.title,
      summary: messages.otp.summary,
    },
  ];

  return (
    <ToolPage
      breadcrumbs={[{ href: "/", label: messages.nav.home }]}
      title={messages.tools.title}
      description={<p>{messages.tools.description}</p>}
    >
      <ul className="flex flex-col gap-3">
        {tools.map((tool) => (
          <li key={tool.href}>
            {/* The whole card is the link: the hit area is as large as possible. */}
            <LocaleLink
              href={tool.href}
              className="group flex items-center gap-4 rounded-xl px-5 py-4 surface-tile transition-colors duration-hover hover:bg-muted focus-ring"
            >
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-medium">{tool.title}</span>
                <span className="text-sm text-muted-foreground">{tool.summary}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-colors duration-hover group-hover:text-foreground" />
            </LocaleLink>
          </li>
        ))}
      </ul>
    </ToolPage>
  );
}
