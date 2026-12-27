import { SiteFooter } from "@/components/site-footer";

/** The pages that scroll: their content, then the footer. */
export default function SiteLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <>
      <main className="flex flex-1 flex-col">{children}</main>
      <SiteFooter />
    </>
  );
}
