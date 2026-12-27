import { notFound } from "next/navigation";

// Every path that matches no page lands here, so that `[locale]/not-found.tsx` draws the 404
// inside the site's layout.
export default function CatchAll() {
  notFound();
}
