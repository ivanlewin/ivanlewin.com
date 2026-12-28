import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/i18n/config";

import {
  getResume,
  RESUME_FILES,
  resumeFileName,
  type Resume,
  type ResumeFile,
} from "./resume-data";

/**
 * The response of a resume file route. `/resume/pdf` opens the file in the browser (the menu's view
 * action); `/resume/pdf/download` is an attachment, so the browser saves it. Any other path is not
 * found. The choice is in the path, not the query: on Vercel the query does not reach the route
 * after the proxy rewrites an English path. iOS Safari ignores a link's `download` attribute for a
 * PDF, so only this header saves it there.
 */
export async function resumeFile(
  params: Promise<{ locale: string; action?: string[] }>,
  file: ResumeFile,
  render: (resume: Resume, locale: Locale) => BodyInit | Promise<BodyInit>,
) {
  const { locale, action } = await params;
  if (!isLocale(locale)) notFound();
  const disposition =
    action === undefined ? "inline" : action.join("/") === "download" ? "attachment" : notFound();
  const resume = getResume(locale);
  return new Response(await render(resume, locale), {
    headers: {
      "Content-Type": RESUME_FILES[file].contentType,
      "Content-Disposition": `${disposition}; filename="${resumeFileName(resume, file)}"`,
    },
  });
}
