import { PreferencesMenu } from "./preferences-menu";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-end px-3 py-3 sm:px-5 print:hidden">
      <PreferencesMenu />
    </header>
  );
}
