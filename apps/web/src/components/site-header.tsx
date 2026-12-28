import { LocaleLink } from "@/i18n/link";
import { Button } from "@ivanlewin/ui/button";
import { GitHub, LinkedIn, XLogo } from "@ivanlewin/ui/icons";

import { PreferencesMenu } from "./preferences-menu";
import { SiteNav, SiteNavMenu } from "./site-nav";

const PROFILES = [
  { href: "https://github.com/ivanlewin", label: "GitHub", Icon: GitHub },
  { href: "https://www.linkedin.com/in/ivanlewin", label: "LinkedIn", Icon: LinkedIn },
  { href: "https://x.com/ivanlewin", label: "X", Icon: XLogo },
];

/**
 * My name (the way home) and the pages; then my profiles, a bar, the preferences gear, and on
 * narrow screens the pages' menu.
 */
export function SiteHeader() {
  return (
    <header className="flex items-center gap-1 px-3 py-3 sm:px-5 print:hidden">
      <Button variant="ghost" size="sm" nativeButton={false} render={<LocaleLink href="/" />}>
        Iván Lewin
      </Button>
      <SiteNav />
      <div className="ms-auto flex items-center gap-1">
        {PROFILES.map(({ href, label, Icon }) => (
          <Button
            key={href}
            variant="muted"
            size="icon-sm"
            title={label}
            nativeButton={false}
            render={<a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} />}
          >
            <Icon />
          </Button>
        ))}
        <span aria-hidden="true" className="mx-1.5 h-4 w-px bg-border" />
        <PreferencesMenu />
        <SiteNavMenu />
      </div>
    </header>
  );
}
