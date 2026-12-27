import type { Metadata } from "next";

import { Speedometer } from "./speedometer";

export const metadata: Metadata = { title: "Speedometer" };

export default function SpeedometerPage() {
  return (
    // Optically centered: a little above the middle.
    <main className="flex flex-1 items-center justify-center px-6 pb-[12vh]">
      <Speedometer />
    </main>
  );
}
