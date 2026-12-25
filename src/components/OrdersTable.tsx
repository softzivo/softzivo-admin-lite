"use client";

import Link from "next/link";
import { useState } from "react";
import { Avatar, Button, Status } from "@/components/ui";
import { formatDate, formatMoney, type Order, type OrderStatus } from "@/lib/data";

type SortKey = "id" | "customer" | "placed" | "total";

const columns: { key: SortKey; label: string; right?: boolean }[] = [
  { key: "id", label: "Order" },
  { key: "customer", label: "Customer" },
  { key: "placed", label: "Placed" },
  { key: "total", label: "Total", right: true },
];

const filters: ("All" | OrderStatus)[] = ["All", "New", "Packing", "Shipped", "Late"];
const PAGE_SIZE = 10;

export function OrdersTable({ orders }: { orders: Order[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof filters)[number]>("All");
  const [sort, setSort] = useState<{ key: SortKey; down: boolean }>({ key: "id", down: true });
  const [page, setPage] = useState(1);

  const needle = query.trim().toLowerCase();
  const matches = orders
    .filter((o) => status === "All" || o.status === status)
    .filter((o) => `${o.id} ${o.customer} ${o.city}`.toLowerCase().includes(needle))
    .sort((a, b) => {
      const x = a[sort.key];
      const y = b[sort.key];
      const order = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
      return sort.down ? -order : order;
    });

  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const rows = matches.slice(start, start + PAGE_SIZE);

  function sortBy(key: SortKey) {
    setSort((s) => ({ key, down: s.key === key ? !s.down : false }));
    setPage(1);
  }

  return (
    <div className="rounded-2xl bg-surface">
      <div className="flex flex-wrap items-center gap-3 p-4">
        <input
          type="search"
          aria-label="Search orders"
          placeholder="Order, customer or city"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className="min-h-10 w-full rounded-md border border-line bg-canvas px-3 placeholder:text-muted sm:w-72"
        />
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-1">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={status === f}
              onClick={() => {
                setStatus(f);
                setPage(1);
              }}
              className="min-h-10 rounded-md px-3 font-semibold text-muted hover:bg-sunken aria-pressed:bg-brand-soft aria-pressed:text-brand-strong"
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="border-t border-line px-4 py-14 text-center">
          <p className="font-semibold">No orders match these filters</p>
          <Button
            variant="quiet"
            className="mt-4"
            onClick={() => {
              setQuery("");
              setStatus("All");
              setPage(1);
            }}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Orders">
          <table className="w-full min-w-2xl text-left">
            <thead>
              <tr className="border-y border-line">
                {columns.map((c) => (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={sort.key === c.key ? (sort.down ? "descending" : "ascending") : undefined}
                    className={`px-4 py-1 ${c.right ? "text-right" : ""}`}
                  >
                    <button type="button" onClick={() => sortBy(c.key)} className="min-h-9 font-semibold text-muted hover:text-ink">
                      {c.label}
                      <span aria-hidden="true" className="ml-1 inline-block w-3">
                        {sort.key === c.key ? (sort.down ? "↓" : "↑") : ""}
                      </span>
                    </button>
                  </th>
                ))}
                <th scope="col" className="px-4 py-1 font-semibold text-muted">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((o) => (
                <tr key={o.id} className="hover:bg-canvas">
                  <th scope="row" className="px-4 py-3 font-semibold tabular-nums">
                    <Link href={`/orders/${o.id}`} className="text-brand underline-offset-4 hover:underline">
                      {o.id}
                    </Link>
                  </th>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-3 leading-tight font-semibold">
                      <Avatar name={o.customer} />
                      <span>
                        {o.customer}
                        <span className="block text-sm font-normal text-muted">{o.city}</span>
                      </span>
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{formatDate(o.placed)}</td>
                  <td className="px-4 py-3 pr-9 text-right tabular-nums">{formatMoney(o.total)}</td>
                  <td className="px-4 py-3">
                    <Status value={o.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line p-4">
        <p aria-live="polite" className="text-muted">
          {matches.length === 0 ? "0 orders" : `${start + 1}–${start + rows.length} of ${matches.length} orders`}
        </p>
        <div className="flex gap-2">
          <Button variant="quiet" disabled={page === 1} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <Button variant="quiet" disabled={page === pages} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
