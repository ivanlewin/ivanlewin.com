import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";

import { fileHeaders } from "../../file-headers";
import { getResume, resumeFileName } from "../../resume-data";
import { renderResumeMarkdown } from "../../resume-markdown";

/** The resume as Markdown, for pasting into a form or an LLM. */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/resume/markdown/[[...action]]">,
) {
  const { locale, action } = await params;
  if (!isLocale(locale)) notFound();
  const resume = getResume(locale);
  const headers = fileHeaders(action, "text/markdown; charset=utf-8", resumeFileName(resume, "md"));
  if (!headers) notFound();
  return new Response(renderResumeMarkdown(resume), {
    headers,
  });
}
