import { LanguageToggle } from "./language-toggle";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-end gap-1 px-3 py-3 sm:px-5 print:hidden">
      <LanguageToggle />
      <ThemeToggle />
    </header>
  );
}
