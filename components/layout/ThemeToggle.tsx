"use client";

import { useState } from "react";

/** Switches `data-theme` on <html> between light and dark (the site always starts in light mode). */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  const toggle = () => {
    const next = !dark;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
  };

  return (
    <button
      type="button"
      className="ic"
      aria-label="Toggle theme"
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
    >
      {dark ? "☀" : "☾"}
    </button>
  );
}
