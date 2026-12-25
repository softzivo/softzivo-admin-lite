"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { applyTheme, readTheme, subscribeTheme, type ThemeChoice as Choice } from "@/lib/theme";

const choices: { value: Choice; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "Match device" },
];

export function ThemeChoice() {
  const current = useSyncExternalStore(subscribeTheme, readTheme, () => null);

  return (
    <div role="radiogroup" aria-label="Theme" className="flex rounded-md bg-sunken p-1">
      {choices.map(({ value, label }) => (
        <label
          key={value}
          className="flex-1 cursor-pointer rounded px-3 py-1.5 text-center text-sm font-semibold whitespace-nowrap text-muted has-checked:bg-surface has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-brand"
        >
          <input
            type="radio"
            name="theme"
            value={value}
            checked={current === value}
            onChange={() => applyTheme(value)}
            className="sr-only"
          />
          {label}
        </label>
      ))}
    </div>
  );
}

/** Switches between light and dark. "Match device" is on the settings page. */
export function ThemeButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      onClick={() => applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark")}
      className={className}
    >
      <Moon aria-hidden="true" className="h-5 w-5 in-data-[theme=dark]:hidden" />
      <Sun aria-hidden="true" className="hidden h-5 w-5 in-data-[theme=dark]:block" />
    </button>
  );
}
