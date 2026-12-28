import { Button } from "@ivanlewin/ui/button";
import { GitHub, LinkedIn, XLogo } from "@ivanlewin/ui/icons";

import { PreferencesMenu } from "./preferences-menu";

const PROFILES = [
  { href: "https://github.com/ivanlewin", label: "GitHub", Icon: GitHub },
  { href: "https://www.linkedin.com/in/ivanlewin", label: "LinkedIn", Icon: LinkedIn },
  { href: "https://x.com/ivanlewin", label: "X", Icon: XLogo },
];

/** My profiles, a bar, then the preferences gear. */
export function SiteHeader() {
  return (
    <header className="flex items-center justify-end gap-1 px-3 py-3 sm:px-5 print:hidden">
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
    </header>
  );
}
