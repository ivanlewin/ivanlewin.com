/** The full-screen apps, such as the map: they fill the window under the header, with no footer.
 *  They turn off the text grain (globals.css), which would also grain the map. */
export default function AppLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <main data-grain="off" className="relative flex min-h-0 flex-1 flex-col">
      {children}
    </main>
  );
}
