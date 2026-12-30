"use client";

import { useMessages, usePagePath, useTool } from "@/i18n/client";
import { LocaleLink } from "@/i18n/link";
import { Button, buttonVariants } from "@ivanlewin/ui/button";
import { Check, MenuLines } from "@ivanlewin/ui/icons";
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from "@ivanlewin/ui/menu";

import { isCurrentPage, SITE_PAGES, type SitePage } from "./site-pages";

/** The page to mark as current. A tool's subdomain is under Tools. */
function useCurrentPage(): (page: SitePage) => boolean {
  const pathname = usePagePath();
  const tool = useTool();
  return (page) => (tool ? page === "tools" : isCurrentPage(pathname, page));
}

/** The pages as a row of links, on wide screens. The current page is in the text color. */
export function SiteNav() {
  const { nav } = useMessages();
  const isCurrent = useCurrentPage();
  return (
    <nav aria-label={nav.menu} className="hidden items-center gap-0.5 lg:flex">
      {SITE_PAGES.map((page) => {
        const current = isCurrent(page);
        return (
          <LocaleLink
            key={page}
            href={`/${page}`}
            aria-current={current ? "page" : undefined}
            className={buttonVariants({ variant: current ? "ghost" : "muted", size: "sm" })}
          >
            {nav[page]}
          </LocaleLink>
        );
      })}
    </nav>
  );
}

/** The pages in a menu, on narrow screens. The current page has a check. */
export function SiteNavMenu() {
  const { nav } = useMessages();
  const isCurrent = useCurrentPage();
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button
            variant="muted"
            size="icon-sm"
            title={nav.menu}
            aria-label={nav.menu}
            className="lg:hidden"
          >
            <MenuLines />
          </Button>
        }
      />
      <MenuContent className="min-w-48">
        {SITE_PAGES.map((page) => {
          const current = isCurrent(page);
          return (
            <MenuLinkItem
              key={page}
              closeOnClick
              render={<LocaleLink href={`/${page}`} aria-current={current ? "page" : undefined} />}
            >
              <span className="flex-1">{nav[page]}</span>
              {current ? <Check /> : null}
            </MenuLinkItem>
          );
        })}
      </MenuContent>
    </Menu>
  );
}
