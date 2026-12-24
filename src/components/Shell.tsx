"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Overview" },
  { href: "/orders", label: "Orders" },
  { href: "/orders/new", label: "New order" },
  { href: "/settings", label: "Settings" },
];

function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <path d="M12 2.5v7.3M12 14.2v7.3M2.5 12h7.3M14.2 12h7.3" />
    </svg>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_1fr]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand"
      >
        Skip to content
      </a>

      <div className="flex flex-col px-4 pt-4 lg:sticky lg:top-0 lg:h-dvh lg:py-7 lg:pl-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-brand">
            <Mark />
            Freewheel
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="min-h-10 rounded-md border border-line bg-surface px-4 font-semibold lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <nav id="menu" aria-label="Main" className={`${open ? "flex" : "hidden"} mt-4 flex-1 flex-col lg:mt-9 lg:flex`}>
          <ul className="flex flex-col gap-1">
            {links.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2 font-semibold text-muted hover:bg-sunken hover:text-ink aria-[current=page]:bg-brand aria-[current=page]:text-on-brand"
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-line pt-4 lg:mt-auto">
            <p className="px-3 font-semibold">Mina Aldous</p>
            <Link href="/login" className="block rounded-md px-3 py-1 text-muted underline-offset-4 hover:underline">
              Sign out
            </Link>
          </div>
        </nav>
      </div>

      <main id="main" className="min-w-0 px-4 py-7 lg:px-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
