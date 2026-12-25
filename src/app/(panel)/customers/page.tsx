import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Avatar, PageTitle } from "@/components/ui";
import { customers, formatWholeMoney } from "@/lib/data";

export const metadata: Metadata = { title: "Customers" };

export default function CustomersPage() {
  const rows = [...customers].sort((a, b) => b.spent - a.spent);
  return (
    <>
      <PageTitle title="Customers" intro="Numbers are for the last 12 months" />
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5">
        {rows.map((c) => (
          <li key={c.name} className="rounded-2xl bg-surface p-5">
            <p className="flex items-center gap-3 text-lg leading-tight font-semibold">
              <Avatar name={c.name} />
              <span>
                {c.name}
                <span className="block text-base font-normal text-muted">
                  {c.city}, {c.country}
                </span>
              </span>
            </p>
            <dl className="mt-5 grid grid-cols-3 gap-3">
              {[
                ["Bought", formatWholeMoney(c.spent)],
                ["Orders", c.orders],
                ["Since", c.since],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="text-lg font-bold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
              {c.contact}
              <a href={`mailto:${c.email}`} className="inline-flex min-h-8 items-center gap-2 font-semibold text-brand hover:underline">
                <Mail aria-hidden="true" className="h-4 w-4" /> Write
              </a>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
