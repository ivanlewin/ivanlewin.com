import { ToolMain, ToolShell, toolMetadata } from "@/components/tool-shell";

/** envios.ivanlewin.com */
export const metadata = toolMetadata("envios");

export default function EnviosLayout({ children }: LayoutProps<"/[locale]/tools/envios">) {
  return (
    <ToolShell tool="envios">
      <ToolMain>{children}</ToolMain>
    </ToolShell>
  );
}
