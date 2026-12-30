import { ToolMain, ToolShell, toolMetadata } from "@/components/tool-shell";

/** metar.ivanlewin.com */
export const metadata = toolMetadata("metar");

export default function MetarLayout({ children }: LayoutProps<"/[locale]/tools/metar">) {
  return (
    <ToolShell tool="metar">
      <ToolMain>{children}</ToolMain>
    </ToolShell>
  );
}
