import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";

import { getResume, resumeFileName } from "../resume-data";
import { renderResumeMarkdown } from "../resume-markdown";

/** The resume as Markdown, for pasting into a form or an LLM. */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/resume/markdown">,
) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const resume = getResume(locale);
  return new Response(renderResumeMarkdown(resume), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `inline; filename="${resumeFileName(resume, "md")}"`,
    },
  });
}
