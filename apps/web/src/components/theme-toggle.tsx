"use client";

import { useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { Monitor, Moon, Sun } from "@ivanlewin/ui/icons";
import { useTheme, type ThemeChoice } from "@ivanlewin/ui/theme";

const ICONS = { light: Sun, dark: Moon, system: Monitor } satisfies Record<ThemeChoice, unknown>;
/** The order a click goes through: system, light, dark, then system again. */
const NEXT = { system: "light", light: "dark", dark: "system" } as const satisfies Record<
  ThemeChoice,
  ThemeChoice
>;

/** Shows the theme choice; a click moves to the next one. */
export function ThemeToggle() {
  const messages = useMessages();
  const { theme, setTheme } = useTheme();
  const Icon = ICONS[theme];

  return (
    <Button
      variant="muted"
      size="sm"
      title={messages.theme[NEXT[theme]]}
      onClick={() => setTheme(NEXT[theme])}
    >
      <Icon />
      <span className="sr-only">{messages.theme.label}: </span>
      <span className="max-sm:sr-only">{messages.theme[theme]}</span>
    </Button>
  );
}
