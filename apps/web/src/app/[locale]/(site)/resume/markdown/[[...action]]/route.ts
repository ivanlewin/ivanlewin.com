import { resumeFile } from "../../resume-file";
import { renderResumeMarkdown } from "../../resume-markdown";

/** The resume as Markdown, for pasting into a form or an LLM. */
export function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/resume/markdown/[[...action]]">,
) {
  return resumeFile(params, "markdown", renderResumeMarkdown);
}
