"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme} aria-label="Toggle theme" className="p-2 cursor-pointer hover:text-foreground/80 border border-foreground/40 rounded-lg hover:bg-background">
      <Sun size={22} className="hidden h-5 w-5 dark:block" />
      <Moon size={22} className="block h-5 w-5 dark:hidden" />
    </button>
  );
}
