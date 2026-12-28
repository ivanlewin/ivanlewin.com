import { renderToStream } from "@react-pdf/renderer";
import { notFound } from "next/navigation";
import type { NextRequest } from "next/server";

import { isLocale } from "@/i18n/config";

import { fileHeaders } from "../file-headers";
import { getResume } from "../resume-data";
import { ResumePdf } from "../resume-pdf";

/** The resume as an A4 PDF: `/resume/pdf` in English, `/es/resume/pdf` in Spanish. */
export async function GET(request: NextRequest, { params }: RouteContext<"/[locale]/resume/pdf">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const resume = getResume(locale);
  const stream = await renderToStream(<ResumePdf resume={resume} />);
  return new Response(stream as unknown as BodyInit, {
    headers: fileHeaders(request, "application/pdf", resume.fileName),
  });
}
