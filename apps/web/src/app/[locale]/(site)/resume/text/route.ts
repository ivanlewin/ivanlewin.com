import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";

import { getResume, resumeFileName } from "../resume-data";
import { renderResumeText } from "../resume-text";

/** The resume as plain text, for forms that take no formatting. */
export async function GET(_request: Request, { params }: RouteContext<"/[locale]/resume/text">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const resume = getResume(locale);
  return new Response(renderResumeText(resume, locale), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `inline; filename="${resumeFileName(resume, "txt")}"`,
    },
  });
}
