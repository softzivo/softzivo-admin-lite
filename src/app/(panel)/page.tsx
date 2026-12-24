import Link from "next/link";
import { WeekChart } from "@/components/WeekChart";
import { buttonStyles, PageTitle, Status } from "@/components/ui";
import { formatDate, formatMoney, formatWholeMoney, lowStock, orders, week } from "@/lib/data";

export default function OverviewPage() {
  const total = week.reduce((sum, d) => sum + d.now, 0);
  const before = week.reduce((sum, d) => sum + d.before, 0);
  const change = Math.round(((total - before) / before) * 100);
  const waiting = orders.filter((o) => o.status === "Late" || o.status === "New").slice(0, 6);

  return (
    <>
      <PageTitle title="Overview">
        <Link href="/orders/new" className={buttonStyles.primary}>
          New order
        </Link>
      </PageTitle>

      <div className="grid gap-5 lg:grid-cols-[1.9fr_1fr]">
        <section aria-labelledby="sales" className="rounded-xl bg-surface p-5 sm:p-7">
          <h2 id="sales" className="text-lg font-semibold">
            {formatWholeMoney(total)} sold in the last 7 days
          </h2>
          <p className="mb-2 text-muted">
            {Math.abs(change)}% {change >= 0 ? "more" : "less"} than the week before
          </p>
          <WeekChart />
        </section>

        <section aria-labelledby="stock" className="rounded-xl bg-brand-soft p-5 sm:p-7">
          <h2 id="stock" className="text-lg font-semibold">
            Running low
          </h2>
          <ul className="mt-5 flex flex-col gap-6">
            {lowStock.map((s) => (
              <li key={s.part}>
                <div className="flex items-baseline justify-between gap-3">
                  <span>{s.part}</span>
                  <span className="font-bold whitespace-nowrap tabular-nums">{s.left} left</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-surface" aria-hidden="true">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${(s.left / s.usual) * 100}%` }} />
                </div>
                <p className="mt-1.5 text-sm text-muted">Usually {s.usual} in stock</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="waiting" className="mt-9">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h2 id="waiting" className="text-lg font-semibold">
            Orders to deal with first
          </h2>
          <Link href="/orders" className="font-semibold text-brand underline-offset-4 hover:underline">
            All orders
          </Link>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {waiting.map((o) => (
            <li key={o.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-3 sm:grid-cols-[6rem_1fr_6rem_7rem_6rem]">
              <span className="font-semibold tabular-nums">{o.id}</span>
              <span className="order-last text-muted sm:order-none sm:text-ink">
                {o.customer}, {o.city}
              </span>
              <span className="hidden text-muted sm:block">{formatDate(o.placed)}</span>
              <span className="order-last text-right tabular-nums sm:order-none">{formatMoney(o.total)}</span>
              <span className="justify-self-end">
                <Status value={o.status} />
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
