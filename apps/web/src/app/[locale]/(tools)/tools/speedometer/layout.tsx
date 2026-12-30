import { ToolMain, ToolShell, toolMetadata } from "@/components/tool-shell";

/** speedometer.ivanlewin.com */
export const metadata = toolMetadata("speedometer");

export default function SpeedometerLayout({
  children,
}: LayoutProps<"/[locale]/tools/speedometer">) {
  return (
    <ToolShell tool="speedometer">
      <ToolMain>{children}</ToolMain>
    </ToolShell>
  );
}
