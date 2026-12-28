import { LocaleLink } from "@/i18n/link";
import { ArrowRight } from "@ivanlewin/ui/icons";

/** A list of pages, one card each, as on /tools and /experiments. The whole card is the link. */
export function LinkCards({
  items,
}: {
  items: { href: string; title: string; summary: string }[];
}) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item.href}>
          <LocaleLink
            href={item.href}
            className="group flex items-center gap-4 rounded-xl px-5 py-4 surface-tile transition-colors duration-hover hover:bg-muted focus-ring"
          >
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="font-medium">{item.title}</span>
              <span className="text-sm text-muted-foreground">{item.summary}</span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-colors duration-hover group-hover:text-foreground" />
          </LocaleLink>
        </li>
      ))}
    </ul>
  );
}
