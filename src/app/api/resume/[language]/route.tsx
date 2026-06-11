import { renderToStream } from "@react-pdf/renderer";
import { notFound } from "next/navigation";

import { ResumePdf } from "@/components/resume-pdf";
import { getResume } from "@/lib/resume-data";

export const dynamic = "force-dynamic";

type ResumePdfRouteProps = {
  params: Promise<{
    language: string;
  }>;
};

export async function GET(_request: Request, { params }: ResumePdfRouteProps) {
  const { language } = await params;

  if (language !== "en" && language !== "es") {
    notFound();
  }

  const resume = getResume(language);
  const stream = await renderToStream(<ResumePdf resume={resume} />);

  return new Response(stream as unknown as BodyInit, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${resume.fileName}"`,
    },
  });
}
