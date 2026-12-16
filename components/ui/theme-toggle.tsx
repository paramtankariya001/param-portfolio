"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme } = useTheme();
  return (
    <button type="button" onClick={() => setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")}
      className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface text-sm text-heading hover:border-accent">
      <Moon aria-hidden size={16} className="dark:hidden" />
      <Sun aria-hidden size={16} className="hidden dark:block" />
      <span className="sr-only dark:hidden">Dark mode</span>
      <span className="sr-only hidden dark:block">Light mode</span>
    </button>
  );
}
