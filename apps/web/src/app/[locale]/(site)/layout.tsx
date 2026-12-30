/** The pages that scroll. */
export default function SiteLayout({ children }: LayoutProps<"/[locale]">) {
  return <main className="flex flex-1 flex-col">{children}</main>;
}
