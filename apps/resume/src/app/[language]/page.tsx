import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ResumePage } from "@/components/resume-page";
import { getResume, type ResumeLanguage } from "@/lib/resume-data";

type LanguagePageProps = {
  params: Promise<{
    language: ResumeLanguage;
  }>;
};

export async function generateMetadata({
  params,
}: LanguagePageProps): Promise<Metadata> {
  const { language } = await params;

  if (language !== "en" && language !== "es") {
    return {};
  }

  const resume = getResume(language);

  return {
    title: `${resume.person.name} - ${resume.title}`,
  };
}

export default async function LanguagePage({ params }: LanguagePageProps) {
  const { language } = await params;

  if (language !== "en" && language !== "es") {
    notFound();
  }

  return <ResumePage resume={getResume(language)} />;
}
