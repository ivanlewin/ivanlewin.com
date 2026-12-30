import { ToolShell, toolMetadata } from "@/components/tool-shell";

/** colectivos.ivanlewin.com. The map page fills the window; the about page scrolls. */
export const metadata = {
  ...toolMetadata("colectivos"),
  icons: { icon: "/colectivos/favicon.png" },
};

export default function ColectivosLayout({ children }: LayoutProps<"/[locale]/tools/colectivos">) {
  return <ToolShell tool="colectivos">{children}</ToolShell>;
}
