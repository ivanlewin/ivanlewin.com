import { resumeFile } from "../../resume-file";
import { renderResumeText } from "../../resume-text";

/** The resume as plain text, for forms that take no formatting. */
export function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/resume/text/[[...action]]">,
) {
  return resumeFile(params, "text", renderResumeText);
}
