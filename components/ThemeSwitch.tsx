"use client";

import { useSyncExternalStore, type ReactElement } from "react";
import { Moon, Sun } from "lucide-react";
import { applyTheme, THEME_CHANGE_EVENT, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const subscribe = (onStoreChange: () => void): (() => void) => {
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
};

const getSnapshot = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const getServerSnapshot = (): Theme => "light";

export function ThemeSwitch(): ReactElement {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Tema escuro. Alternar para tema claro" : "Tema claro. Alternar para tema escuro"}
      onClick={() => applyTheme(isDark ? "light" : "dark")}
      className="relative grid h-8 w-16 shrink-0 cursor-pointer grid-cols-2 items-center rounded-full border bg-secondary p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-0.5 left-0.5 h-7 w-[calc(50%-0.125rem)] rounded-full bg-card shadow-sm transition-transform",
          isDark && "translate-x-full",
        )}
      />
      <Sun
        className={cn("relative z-10 mx-auto size-3.5", isDark ? "text-muted-foreground" : "text-brand-red")}
        aria-hidden
      />
      <Moon
        className={cn("relative z-10 mx-auto size-3.5", isDark ? "text-brand-blue" : "text-muted-foreground")}
        aria-hidden
      />
    </button>
  );
}
