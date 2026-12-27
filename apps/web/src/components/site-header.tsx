import { LanguageMenu } from "./language-menu";
import { ThemeMenu } from "./theme-menu";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-end gap-1 px-3 py-3 sm:px-5 print:hidden">
      <LanguageMenu />
      <ThemeMenu />
    </header>
  );
}
