/** The tool's page scrolls. */
export default function SpeedometerLayout({
  children,
}: LayoutProps<"/[locale]/tools/speedometer">) {
  return <main className="flex flex-1 flex-col">{children}</main>;
}
