"use client";

import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import { PartArt } from "@/components/PartArt";
import { Button, Meter, Segments, Status } from "@/components/ui";
import { formatMoney, stockLevel, type Product } from "@/lib/data";

export function ProductList({ products, find }: { products: Product[]; find: string }) {
  const [query, setQuery] = useState(find);
  const [category, setCategory] = useState("All");
  const [view, setView] = useState<"cards" | "rows">("cards");
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const needle = query.trim().toLowerCase();
  const rows = products
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => `${p.name} ${p.sku}`.toLowerCase().includes(needle));

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <input
          type="search"
          aria-label="Search parts"
          placeholder="Name or part number"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-h-10 w-full rounded-lg border border-line bg-surface px-3 placeholder:text-muted sm:w-64"
        />
        <Segments label="Category" options={categories.map((c) => ({ value: c, label: c }))} value={category} onChange={setCategory} />
        <div role="group" aria-label="View" className="ml-auto flex gap-1">
          {([["cards", LayoutGrid], ["rows", List]] as const).map(([value, Icon]) => (
            <button
              key={value}
              type="button"
              aria-label={`Show as ${value}`}
              aria-pressed={view === value}
              onClick={() => setView(value)}
              className="grid h-10 w-10 place-items-center rounded-lg text-muted hover:bg-sunken aria-pressed:bg-brand-soft aria-pressed:text-brand-strong"
            >
              <Icon aria-hidden="true" className="h-5 w-5" />
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="sr-only">
        {rows.length} parts
      </p>
      {rows.length === 0 && (
        <div className="rounded-2xl bg-surface px-4 py-14 text-center">
          <p className="font-semibold">No parts match</p>
          <Button
            variant="quiet"
            className="mt-4"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Show all parts
          </Button>
        </div>
      )}

      {view === "cards" ? (
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
          {rows.map((p) => (
            <li key={p.sku} className="flex flex-col overflow-hidden rounded-2xl bg-surface">
              <PartArt kind={p.kind} className="h-36 w-full" />
              <div className="flex flex-1 flex-col p-4">
                <p className="leading-tight font-semibold">{p.name}</p>
                <p className="mt-0.5 text-sm text-muted">{p.sku}</p>
                <p className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3 text-lg font-bold tabular-nums">
                  {formatMoney(p.price)}
                  <Status value={stockLevel(p)} />
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="divide-y divide-line rounded-2xl bg-surface px-4">
          {rows.map((p) => (
            <li key={p.sku} className="flex items-center gap-4 py-3">
              <PartArt kind={p.kind} className="h-12 w-12 shrink-0 rounded-lg" />
              <span className="min-w-0 flex-1 leading-tight font-semibold">
                {p.name}
                <span className="block text-sm font-normal text-muted">{p.sku}</span>
              </span>
              <span className="hidden w-40 text-sm text-muted sm:block">
                {p.left} of {p.usual}
                <span className="mt-1.5 block">
                  <Meter value={p.left} max={p.usual} tone={stockLevel(p) === "In stock" ? "brand" : "bad"} />
                </span>
              </span>
              <span className="w-20 text-center">
                <Status value={stockLevel(p)} />
              </span>
              <span className="w-18 text-right font-semibold tabular-nums">{formatMoney(p.price)}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
