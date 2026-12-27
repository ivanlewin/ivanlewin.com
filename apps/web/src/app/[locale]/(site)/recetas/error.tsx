"use client";

import { useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { TriangleWarning } from "@ivanlewin/ui/icons";

/** The database didn't answer. The page keeps its place in the layout and offers a retry. */
export default function RecetasError({ reset }: { reset: () => void }) {
  const t = useMessages().recetas.error;
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 pb-[12vh] text-center">
      <TriangleWarning className="size-6 text-muted-foreground" />
      <h1 className="text-2xl font-semibold text-balance">{t.title}</h1>
      <p className="text-muted-foreground">{t.body}</p>
      <Button variant="secondary" className="mt-2" onClick={reset}>
        {t.retry}
      </Button>
    </div>
  );
}
