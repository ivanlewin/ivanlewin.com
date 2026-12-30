/** The tool's page scrolls. */
export default function MetarLayout({ children }: LayoutProps<"/[locale]/tools/metar">) {
  return <main className="flex flex-1 flex-col">{children}</main>;
}
