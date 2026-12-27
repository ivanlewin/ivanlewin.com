import Link from "next/link";

import { ArrowRight } from "@ivanlewin/ui/icons";

const EXPERIMENTS = [
  {
    href: "/speedometer",
    title: "Speedometer",
    summary: "Your speed from the phone's GPS, in km/h.",
  },
] as const;

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 pt-16 pb-16">
      <h1 className="text-2xl font-semibold">Experiments</h1>
      <ul className="flex flex-col gap-3">
        {EXPERIMENTS.map((experiment) => (
          <li key={experiment.href}>
            <Link
              href={experiment.href}
              className="group flex items-center gap-4 rounded-xl px-5 py-4 surface-tile transition-colors duration-hover hover:bg-muted focus-ring"
            >
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-medium">{experiment.title}</span>
                <span className="text-sm text-muted-foreground">{experiment.summary}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-colors duration-hover group-hover:text-foreground" />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
