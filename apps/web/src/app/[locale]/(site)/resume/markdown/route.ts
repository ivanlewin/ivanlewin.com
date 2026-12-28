import { notFound } from "next/navigation";
import type { NextRequest } from "next/server";

import { isLocale } from "@/i18n/config";

import { fileHeaders } from "../file-headers";
import { getResume, resumeFileName } from "../resume-data";
import { renderResumeMarkdown } from "../resume-markdown";

/** The resume as Markdown, for pasting into a form or an LLM. */
export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/[locale]/resume/markdown">,
) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const resume = getResume(locale);
  return new Response(renderResumeMarkdown(resume), {
    headers: fileHeaders(request, "text/markdown; charset=utf-8", resumeFileName(resume, "md")),
  });
}
