"use client";

import { useEffect, useState } from "react";

/**
 * Copies text to the clipboard. The state is "copied" or "failed" (the browser can refuse the
 * clipboard) for 2 seconds, then "idle" again.
 */
export function useCopy() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return [state, copy] as const;
}
