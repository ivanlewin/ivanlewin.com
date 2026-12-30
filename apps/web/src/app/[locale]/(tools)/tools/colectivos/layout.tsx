/** The map fills the window (its page draws its own <main>); the about page scrolls. */
export const metadata = { icons: { icon: "/colectivos/favicon.png" } };

export default function ColectivosLayout({ children }: LayoutProps<"/[locale]/tools/colectivos">) {
  return children;
}
