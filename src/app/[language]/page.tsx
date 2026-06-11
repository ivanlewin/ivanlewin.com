import { notFound } from "next/navigation";

import { ResumePage } from "@/components/resume-page";
import { getResume, type ResumeLanguage } from "@/lib/resume-data";

type LanguagePageProps = {
  params: Promise<{
    language: ResumeLanguage;
  }>;
};

export default async function LanguagePage({ params }: LanguagePageProps) {
  const { language } = await params;

  if (language !== "en" && language !== "es") {
    notFound();
  }

  return <ResumePage resume={getResume(language)} />;
}
