import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";

import { fileHeaders } from "../../file-headers";
import { getResume, resumeFileName } from "../../resume-data";
import { renderResumeText } from "../../resume-text";

/** The resume as plain text, for forms that take no formatting. */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/resume/text/[[...action]]">,
) {
  const { locale, action } = await params;
  if (!isLocale(locale)) notFound();
  const resume = getResume(locale);
  const headers = fileHeaders(action, "text/plain; charset=utf-8", resumeFileName(resume, "txt"));
  if (!headers) notFound();
  return new Response(renderResumeText(resume, locale), {
    headers,
  });
}
