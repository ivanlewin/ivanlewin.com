import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LinkCards } from "@/components/link-cards";
import { ToolPage } from "@/components/tool-page";
import { isLocale, pageAlternates } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { GITHUB_TOOLS, TOOLS, type GitHubTool } from "@/tools";
import { GitHub } from "@ivanlewin/ui/icons";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/tools">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { tools } = await getMessages(locale);
  return {
    title: tools.title,
    description: tools.description,
    alternates: pageAlternates("/tools", locale),
  };
}

export default async function ToolsPage({ params }: PageProps<"/[locale]/tools">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = await getMessages(locale);
  const tools = TOOLS.map((tool) => ({
    href: `/tools/${tool}`,
    title: messages[tool].title,
    summary: messages[tool].summary,
  }));
  const apps = (Object.keys(GITHUB_TOOLS) as GitHubTool[]).map((app) => ({
    href: GITHUB_TOOLS[app],
    title: messages.tools.apps[app].title,
    summary: messages.tools.apps[app].summary,
    external: true,
    icon: <GitHub className="size-4" />,
    label: messages.tools.github,
  }));
  return (
    <ToolPage title={messages.tools.title} description={<p>{messages.tools.description}</p>}>
      {/* One list: the GitHub mark and the arrow up and to the right mark the apps on GitHub. */}
      <LinkCards items={[...tools, ...apps]} />
    </ToolPage>
  );
}
