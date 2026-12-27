"use client";

import { useMessages } from "@/i18n/client";
import { Button } from "@ivanlewin/ui/button";
import { Monitor, Moon, Sun } from "@ivanlewin/ui/icons";
import {
  Menu,
  MenuContent,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@ivanlewin/ui/menu";
import { useTheme, type ThemeChoice } from "@ivanlewin/ui/theme";

const ICONS = { light: Sun, dark: Moon, system: Monitor } satisfies Record<ThemeChoice, unknown>;
const CHOICES: ThemeChoice[] = ["light", "dark", "system"];

export function ThemeMenu() {
  const messages = useMessages();
  const { theme, setTheme } = useTheme();
  const Icon = ICONS[theme];

  return (
    <Menu>
      <MenuTrigger
        render={
          <Button variant="muted" size="sm" aria-label={messages.theme.label}>
            <Icon />
            <span className="max-sm:hidden">{messages.theme[theme]}</span>
          </Button>
        }
      />
      <MenuContent>
        <MenuRadioGroup value={theme} onValueChange={(value) => setTheme(value as ThemeChoice)}>
          <MenuLabel>{messages.theme.label}</MenuLabel>
          {CHOICES.map((choice) => {
            const ChoiceIcon = ICONS[choice];
            return (
              <MenuRadioItem key={choice} value={choice}>
                <ChoiceIcon className="text-muted-foreground" />
                {messages.theme[choice]}
              </MenuRadioItem>
            );
          })}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  );
}
