"use client";

import { useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { GitHub, LinkedIn } from "@ivanlewin/ui/icons";

const LINKS = [
  { href: "https://github.com/ivanlewin", label: "GitHub", Icon: GitHub },
  { href: "https://www.linkedin.com/in/ivanlewin", label: "LinkedIn", Icon: LinkedIn },
];

export function SiteFooter() {
  const messages = useMessages();
  return (
    <footer className="mx-auto flex w-full max-w-3xl flex-col items-center gap-2 border-t border-border px-6 pt-5 pb-6 print:hidden">
      <p className="text-sm text-muted-foreground">{messages.footer.connect}</p>
      <div className="flex gap-1">
        {LINKS.map(({ href, label, Icon }) => (
          <Button
            key={href}
            variant="muted"
            size="icon"
            title={label}
            nativeButton={false}
            render={<a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} />}
          >
            <Icon className="size-5" />
          </Button>
        ))}
      </div>
    </footer>
  );
}
