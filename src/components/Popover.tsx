"use client";

import { useEffect, useRef, useState } from "react";

/** A button with a small panel under it. Closes on Escape, on a click outside and after a choice. */
export function Popover({
  label,
  button,
  className,
  children,
}: {
  label: string;
  button: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div ref={root} className="sm:relative">
      <button ref={trigger} type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)} className={className}>
        {button}
      </button>
      {open && (
        <div
          onClick={(e) => (e.target as HTMLElement).closest("a, button") && setOpen(false)}
          className="absolute inset-x-4 top-full z-10 mt-2 rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/20 sm:inset-x-auto sm:right-0 sm:w-80"
        >
          {children}
        </div>
      )}
    </div>
  );
}
