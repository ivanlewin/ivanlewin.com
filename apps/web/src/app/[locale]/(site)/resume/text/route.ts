import { notFound } from "next/navigation";
import type { NextRequest } from "next/server";

import { isLocale } from "@/i18n/config";

import { fileHeaders } from "../file-headers";
import { getResume, resumeFileName } from "../resume-data";
import { renderResumeText } from "../resume-text";

/** The resume as plain text, for forms that take no formatting. */
export async function GET(request: NextRequest, { params }: RouteContext<"/[locale]/resume/text">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const resume = getResume(locale);
  return new Response(renderResumeText(resume, locale), {
    headers: fileHeaders(request, "text/plain; charset=utf-8", resumeFileName(resume, "txt")),
  });
}
