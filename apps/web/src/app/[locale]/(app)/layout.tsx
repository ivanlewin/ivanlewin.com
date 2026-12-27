/** The full-screen apps, such as the map: they fill the window under the header, with no footer. */
export default function AppLayout({ children }: LayoutProps<"/[locale]">) {
  return <main className="relative flex min-h-0 flex-1 flex-col">{children}</main>;
}
