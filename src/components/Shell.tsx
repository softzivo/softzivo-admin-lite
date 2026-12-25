"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  CalendarDays,
  ChartColumn,
  ChevronDown,
  FileText,
  House,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
  Plus,
  Settings,
  ShoppingCart,
  TriangleAlert,
  Truck,
  Users,
  X,
} from "lucide-react";
import { Popover } from "@/components/Popover";
import { Search } from "@/components/Search";
import { ThemeButton } from "@/components/ThemeChoice";
import { Avatar, buttonStyles } from "@/components/ui";
import { orders } from "@/lib/data";

const open = orders.filter((o) => o.status === "New" || o.status === "Late").length;

const menu = [
  {
    title: "Work",
    links: [
      { href: "/", label: "Overview", icon: House },
      { href: "/orders", label: "Orders", icon: ShoppingCart, count: open },
      { href: "/products", label: "Products", icon: Package },
      { href: "/customers", label: "Customers", icon: Users },
      { href: "/invoices", label: "Invoices", icon: FileText },
      { href: "/deliveries", label: "Deliveries", icon: CalendarDays },
    ],
  },
  {
    title: "More",
    links: [
      { href: "/reports", label: "Reports", icon: ChartColumn },
      { href: "/components", label: "Components", icon: LayoutGrid },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

const notices = [
  { icon: TriangleAlert, style: "bg-bad-soft text-bad", text: "W-2477 is late", note: "Harbour Cycles, Cork", href: "/orders/W-2477" },
  { icon: Package, style: "bg-warn-soft text-warn", text: "Only 6 chains left", note: "11-speed, usually 80", href: "/products" },
  { icon: Truck, style: "bg-good-soft text-good", text: "Two vans leave today", note: "Lyon and Rome, Cork", href: "/deliveries" },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <path d="M12 2.5v7.3M12 14.2v7.3M2.5 12h7.3M14.2 12h7.3" />
      </svg>
      Freewheel
    </Link>
  );
}

const iconButton = "relative grid h-10 w-10 place-items-center rounded-lg hover:bg-sunken";

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[14.75rem_minmax(0,1fr)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand"
      >
        Skip to content
      </a>

      {shown && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setShown(false)}
          className="fixed inset-0 z-10 bg-black/50 lg:hidden"
        />
      )}
      <div
        id="menu"
        className={`no-print fixed inset-y-0 left-0 z-20 w-64 flex-col overflow-y-auto bg-side px-3.5 py-5 text-side-text lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-auto ${shown ? "flex" : "hidden"}`}
      >
        <div className="flex items-center justify-between px-2.5 text-white">
          <Logo />
          <button type="button" aria-label="Close menu" onClick={() => setShown(false)} className="p-2 lg:hidden">
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Main" className="mt-6 grid gap-5">
          {menu.map((group) => (
            <div key={group.title}>
              <p className="mb-1.5 px-3 text-sm">{group.title}</p>
              <ul className="grid gap-0.5">
                {group.links.map(({ href, label, icon: Icon, count }) => {
                  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setShown(false)}
                        className="flex min-h-10 items-center gap-3 rounded-lg px-3 font-medium hover:bg-white/10 aria-[current=page]:bg-side-active aria-[current=page]:text-side-active-text"
                      >
                        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                        {label}
                        {count && (
                          <span className="ml-auto rounded-full bg-white/15 px-2 text-sm font-semibold in-aria-[current=page]:bg-black/10">
                            {count}
                            <span className="sr-only"> to deal with</span>
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <p className="mt-auto border-t border-white/15 px-3 pt-4 text-sm">Sample data. Nothing you do here is saved.</p>
      </div>

      <div className="min-w-0">
        <header className="no-print sticky top-0 z-5 flex items-center gap-1.5 border-b border-line bg-surface px-4 py-3 sm:gap-2 lg:px-7">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={shown}
            aria-controls="menu"
            onClick={() => setShown(true)}
            className={`${iconButton} lg:hidden`}
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
          <Search />
          <span className="flex-1" />
          <ThemeButton className={iconButton} />
          <Popover
            label="Notifications"
            className={iconButton}
            button={
              <>
                <Bell aria-hidden="true" className="h-5 w-5" />
                <span className="absolute top-2 right-2.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-chart-3" />
              </>
            }
          >
            <p className="px-3 pt-2 pb-1 text-lg font-semibold">Notifications</p>
            <ul>
              {notices.map(({ icon: Icon, ...n }) => (
                <li key={n.text}>
                  <Link href={n.href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-canvas">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${n.style}`}>
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="leading-tight">
                      {n.text}
                      <span className="block text-sm text-muted">{n.note}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Popover>
          <Popover
            label="Mina Aldous, account"
            className="flex items-center gap-1 rounded-lg p-1 hover:bg-sunken"
            button={
              <>
                <Avatar name="Mina Aldous" />
                <ChevronDown aria-hidden="true" className="hidden h-4 w-4 sm:block" />
              </>
            }
          >
            <p className="border-b border-line px-3 pt-2 pb-3 leading-tight font-semibold">
              Mina Aldous
              <span className="block text-sm font-normal text-muted">Warehouse lead</span>
            </p>
            <Link href="/settings" className="mt-1 flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-canvas">
              <Settings aria-hidden="true" className="h-5 w-5" /> Settings
            </Link>
            <Link href="/login" className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-canvas">
              <LogOut aria-hidden="true" className="h-5 w-5" /> Sign out
            </Link>
          </Popover>
          <Link href="/orders/new" className={`${buttonStyles.primary} ml-1 max-sm:w-10 max-sm:px-0`}>
            <Plus aria-hidden="true" className="h-5 w-5" />
            <span className="max-sm:sr-only">New order</span>
          </Link>
        </header>

        <main id="main" className="px-4 py-6 lg:px-7 lg:py-7 print:p-0">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
