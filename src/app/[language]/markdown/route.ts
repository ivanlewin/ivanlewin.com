import { notFound } from "next/navigation";

import { getResume } from "@/lib/resume-data";
import { renderResumeMarkdown } from "@/lib/resume-markdown";

export const dynamic = "force-dynamic";

type ResumeMarkdownRouteProps = {
  params: Promise<{
    language: string;
  }>;
};

export async function GET(
  _request: Request,
  { params }: ResumeMarkdownRouteProps,
) {
  const { language } = await params;

  if (language !== "en" && language !== "es") {
    notFound();
  }

  const resume = getResume(language);
  const markdown = renderResumeMarkdown(resume);
  const fileName = resume.fileName.replace(/\.pdf$/, ".md");

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `inline; filename="${fileName}"`,
    },
  });
}
