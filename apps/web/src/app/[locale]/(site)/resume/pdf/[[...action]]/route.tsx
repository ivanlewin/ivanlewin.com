import { renderToStream } from "@react-pdf/renderer";

import { resumeFile } from "../../resume-file";
import { ResumePdf } from "../../resume-pdf";

/** The resume as an A4 PDF: `/resume/pdf` in English, `/es/resume/pdf` in Spanish; `/download` saves it. */
export function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/resume/pdf/[[...action]]">,
) {
  return resumeFile(
    params,
    "pdf",
    async (resume) => (await renderToStream(<ResumePdf resume={resume} />)) as unknown as BodyInit,
  );
}
