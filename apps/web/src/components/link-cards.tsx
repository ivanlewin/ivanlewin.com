import { LocaleLink } from "@/i18n/link";
import { ArrowRight } from "@ivanlewin/ui/icons";

/**
 * A list of pages, one card each, as on /tools. The whole card is the link. `href` is a page of
 * the site, without its locale; `url` is a full URL, such as a tool's subdomain.
 */
export function LinkCards({
  items,
}: {
  items: ({ title: string; summary: string } & ({ href: string } | { url: string }))[];
}) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => {
        const Link = "url" in item ? "a" : LocaleLink;
        const href = "url" in item ? item.url : item.href;
        return (
          <li key={href}>
            <Link
              href={href}
              className="group flex items-center gap-4 rounded-xl px-5 py-4 surface-tile transition-colors duration-hover hover:bg-muted focus-ring"
            >
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-medium">{item.title}</span>
                <span className="text-sm text-muted-foreground">{item.summary}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-colors duration-hover group-hover:text-foreground" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
