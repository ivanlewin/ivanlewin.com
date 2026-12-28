/** The site's pages, in the order of the header's navigation and the home page's cards. */
export const SITE_PAGES = [
  "resume",
  "tools",
  "recetas",
  "colectivos",
  "metar",
  "oscars",
  "readinglist",
] as const;

export type SitePage = (typeof SITE_PAGES)[number];

/** Whether `pathname` (without its locale) is `page` or a page under it. */
export function isCurrentPage(pathname: string, page: SitePage): boolean {
  return pathname === `/${page}` || pathname.startsWith(`/${page}/`);
}
