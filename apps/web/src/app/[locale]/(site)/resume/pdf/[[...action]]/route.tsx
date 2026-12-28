import { renderToStream } from "@react-pdf/renderer";
import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";

import { fileHeaders } from "../../file-headers";
import { getResume } from "../../resume-data";
import { ResumePdf } from "../../resume-pdf";

/** The resume as an A4 PDF: `/resume/pdf` in English, `/es/resume/pdf` in Spanish; `/download` saves it. */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/resume/pdf/[[...action]]">,
) {
  const { locale, action } = await params;
  if (!isLocale(locale)) notFound();
  const resume = getResume(locale);
  const headers = fileHeaders(action, "application/pdf", resume.fileName);
  if (!headers) notFound();
  const stream = await renderToStream(<ResumePdf resume={resume} />);
  return new Response(stream as unknown as BodyInit, {
    headers,
  });
}
