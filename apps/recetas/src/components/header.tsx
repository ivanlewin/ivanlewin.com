"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./icons";

export function Header() {
  const [dark, setDark] = useState(false);
  // The theme is on <html> only in the browser, so it is read after hydration.
  // oxlint-disable-next-line react/set-state-in-effect
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  function toggleTheme() {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
    try {
      localStorage.setItem("recetas-theme", next ? "dark" : "light");
    } catch {
      /* Private browsing may disable storage. */
    }
  }
  return (
    <header className="site-header no-print">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Recetas home">
          <Icon name="table" width="25" height="25" />
          recetas<span>.</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/" className="library-link">
            Recipe library <span className="nav-dot" />
          </Link>
          <button
            className="icon-button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          >
            <Icon name={dark ? "sun" : "moon"} />
          </button>
        </nav>
      </div>
    </header>
  );
}
