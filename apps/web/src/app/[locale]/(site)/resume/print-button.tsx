"use client";

import { Button } from "@ivanlewin/ui/button";
import { Printer } from "@ivanlewin/ui/icons";

export function PrintButton({ label }: { label: string }) {
  return (
    <Button
      variant="muted"
      size="icon"
      title={label}
      aria-label={label}
      onClick={() => window.print()}
    >
      <Printer />
    </Button>
  );
}
