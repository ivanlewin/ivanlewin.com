import { renderToStream } from "@react-pdf/renderer";

import { resumeFile } from "../../resume-file";
import { ResumePdf } from "../../resume-pdf";

/** The resume as an A4 PDF: `/about/pdf` in English, `/es/about/pdf` in Spanish; `/download` saves it. */
export function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/about/pdf/[[...action]]">,
) {
  return resumeFile(
    params,
    "pdf",
    async (resume) => (await renderToStream(<ResumePdf resume={resume} />)) as unknown as BodyInit,
  );
}
