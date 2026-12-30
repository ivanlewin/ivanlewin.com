/**
 * The site's pages, in the order of the header's navigation and the home page's cards. A page
 * not in the list still opens from its link, but the site doesn't show it: /oscars, /readinglist.
 * The tools are on their own subdomains (src/tools.ts); /tools lists them.
 */
export const SITE_PAGES = ["resume", "tools", "recipes"] as const;

export type SitePage = (typeof SITE_PAGES)[number];

/** Whether `pathname` (without its locale) is `page` or a page under it. */
export function isCurrentPage(pathname: string, page: SitePage): boolean {
  return pathname === `/${page}` || pathname.startsWith(`/${page}/`);
}
