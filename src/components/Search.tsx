"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FileText, Package, Search as SearchIcon, ShoppingCart, Users } from "lucide-react";
import { customers, orders, products } from "@/lib/data";

const pages = ["Products", "Customers", "Invoices", "Deliveries", "Reports", "Components", "Settings"];

const everything = [
  ...orders.map((o) => ({ icon: ShoppingCart, text: `${o.id} ${o.customer}`, kind: "Order", href: `/orders/${o.id}` })),
  ...products.map((p) => ({ icon: Package, text: `${p.name} ${p.sku}`, kind: "Part", href: `/products?find=${p.sku}` })),
  ...customers.map((c) => ({ icon: Users, text: `${c.name}, ${c.city}`, kind: "Customer", href: "/customers" })),
  ...pages.map((p) => ({ icon: FileText, text: p, kind: "Page", href: `/${p.toLowerCase()}` })),
];

/** Finds orders, parts, customers and pages. Opens with Ctrl K or Command K. */
export function Search() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState(0);
  const needle = query.trim().toLowerCase();
  const found = everything.filter((e) => e.text.toLowerCase().includes(needle)).slice(0, 7);

  function show() {
    setQuery("");
    setChosen(0);
    dialog.current?.showModal();
  }

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!dialog.current?.open) show();
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  function go(href: string) {
    dialog.current?.close();
    router.push(href);
  }

  return (
    <>
      <button
        type="button"
        onClick={show}
        className="flex h-10 min-w-0 items-center gap-2.5 rounded-lg bg-canvas px-3 text-muted hover:text-ink sm:w-96"
      >
        <SearchIcon aria-hidden="true" className="h-5 w-5 shrink-0" />
        <span className="truncate max-sm:sr-only">Search orders, parts, customers</span>
        <kbd className="ml-auto hidden rounded border border-line bg-surface px-1.5 font-sans text-xs font-semibold md:block">Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="mx-auto mt-[12vh] w-[min(36rem,92vw)] rounded-2xl bg-surface text-ink backdrop:bg-black/50"
      >
        <input
          type="text"
          role="combobox"
          aria-label="Order, part, customer or page"
          aria-expanded="true"
          aria-controls="found"
          aria-activedescendant={found.length ? `found-${chosen}` : undefined}
          placeholder="Order, part, customer or page"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setChosen(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              const step = e.key === "ArrowDown" ? 1 : -1;
              if (found.length) setChosen((chosen + step + found.length) % found.length);
            }
            if (e.key === "Enter" && found[chosen]) go(found[chosen].href);
          }}
          className="w-full border-b border-line bg-transparent px-5 py-4 text-lg outline-none placeholder:text-muted"
        />
        <ul id="found" role="listbox" aria-label="Results" className="p-2">
          {found.map(({ icon: Icon, ...f }, i) => (
            <li
              key={f.href + f.text}
              id={`found-${i}`}
              role="option"
              aria-selected={i === chosen}
              onClick={() => go(f.href)}
              onPointerMove={() => setChosen(i)}
              className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 aria-selected:bg-canvas"
            >
              <Icon aria-hidden="true" className="h-5 w-5 text-muted" />
              {f.text}
              <span className="ml-auto text-sm text-muted">{f.kind}</span>
            </li>
          ))}
        </ul>
        {found.length === 0 && <p className="px-5 pt-1 pb-5 text-muted">Nothing found. Try an order number or a city.</p>}
      </dialog>
    </>
  );
}
