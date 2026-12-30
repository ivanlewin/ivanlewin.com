import { SiteHeader } from "@/components/site-header";

/** The pages of ivanlewin.com. They scroll. */
export default function SiteLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">{children}</main>
    </>
  );
}
