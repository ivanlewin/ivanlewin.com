import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { preconnect } from "react-dom";

import { LinkCards } from "@/components/link-cards";
import { ToolPage } from "@/components/tool-page";
import { isLocale, localizedPath } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { TOOLS, toolUrl } from "@/tools";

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
  // Each tool is on its own subdomain.
  const tools = TOOLS.map((tool) => ({
    url: toolUrl(tool, localizedPath("/", locale)),
    title: messages[tool].title,
    summary: messages[tool].summary,
  }));
  // A tool is on another host, so its link loads a whole page. The browser connects to each host
  // now, and (in Chrome) loads a tool's page when the pointer rests on its card.
  for (const tool of TOOLS) preconnect(toolUrl(tool, "/"));
  const speculation = JSON.stringify({
    prefetch: [{ urls: tools.map((tool) => tool.url), eagerness: "moderate" }],
  });

  return (
    <ToolPage title={messages.tools.title} description={<p>{messages.tools.description}</p>}>
      <LinkCards items={tools} />
      {/* oxlint-disable-next-line react/no-danger -- JSON of our own URLs, never user input */}
      <script type="speculationrules" dangerouslySetInnerHTML={{ __html: speculation }} />
    </ToolPage>
  );
}
