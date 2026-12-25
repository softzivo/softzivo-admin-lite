"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowUp, Package, TriangleAlert, Truck, UserRound } from "lucide-react";
import { AreaChart, Donut, Sparkline } from "@/components/charts";
import { Avatar, Meter, Panel, Segments, Status } from "@/components/ui";
import {
  activity,
  categorySales,
  customers,
  formatDate,
  formatMoney,
  formatWholeMoney,
  lowStock,
  orders,
  periods,
  sum,
  type PeriodKey,
} from "@/lib/data";

const choices = (Object.keys(periods) as PeriodKey[]).map((value) => ({ value, label: periods[value].label }));
const link = "font-semibold whitespace-nowrap text-brand underline-offset-4 hover:underline";

function Change({ now, before, lessIsGood }: { now: number; before: number; lessIsGood?: boolean }) {
  const change = Math.round(((now - before) / before) * 100);
  const good = lessIsGood ? change <= 0 : change >= 0;
  const Arrow = change >= 0 ? ArrowUp : ArrowDown;
  return (
    <span className={`inline-flex items-center gap-0.5 text-sm font-semibold ${good ? "text-good" : "text-bad"}`}>
      <Arrow aria-hidden="true" className="h-3.5 w-3.5" />
      <span className="sr-only">{change >= 0 ? "up" : "down"}</span>
      {Math.abs(change)}%
    </span>
  );
}

const activityLook = {
  shipped: { icon: Truck, style: "bg-good-soft text-good" },
  late: { icon: TriangleAlert, style: "bg-bad-soft text-bad" },
  stock: { icon: Package, style: "bg-warn-soft text-warn" },
  customer: { icon: UserRound, style: "bg-brand-soft text-brand-strong" },
};

export function Overview() {
  const [key, setKey] = useState<PeriodKey>("week");
  const p = periods[key];
  const sales = sum(p.sales);
  const salesBefore = sum(p.salesBefore);
  const orderCount = sum(p.orders);
  const ordersBefore = sum(p.ordersBefore);
  const change = Math.round(((sales - salesBefore) / salesBefore) * 100);
  const late = orders.filter((o) => o.status === "Late").length;
  const best = [...customers].sort((a, b) => b.spent - a.spent).slice(0, 4);

  const figures = [
    { label: "Sales", value: formatWholeMoney(sales), now: sales, before: salesBefore, line: p.sales },
    { label: "Orders", value: orderCount.toLocaleString("en-US"), now: orderCount, before: ordersBefore, line: p.orders },
    {
      label: "Average order",
      value: formatWholeMoney(sales / orderCount),
      now: sales / orderCount,
      before: salesBefore / ordersBefore,
      line: p.sales.map((v, i) => v / p.orders[i]),
    },
    { label: "Became late", value: String(sum(p.late)), now: sum(p.late), before: p.lateBefore, line: p.late, lessIsGood: true },
  ];

  return (
    <>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Good morning, Mina</h1>
          <p className="mt-1 text-muted">
            Thursday, March 12. {late} orders are late and {lowStock.length} parts are running low.
          </p>
        </div>
        <Segments label="Period" options={choices} value={key} onChange={setKey} />
      </header>

      <div className="grid gap-4 xl:gap-5">
        <dl className="grid grid-cols-2 gap-4 xl:grid-cols-4 xl:gap-5">
          {figures.map((f) => (
            <div key={f.label} className="rounded-2xl bg-surface p-4 sm:p-5">
              <dt className="flex flex-wrap items-center gap-x-2 text-muted">
                {f.label}
                <Change now={f.now} before={f.before} lessIsGood={f.lessIsGood} />
              </dt>
              <dd className="mt-1 flex items-end justify-between gap-2 text-2xl leading-tight font-bold tracking-tight tabular-nums sm:text-[1.75rem]">
                {f.value}
                <span className="hidden sm:block">
                  <Sparkline values={f.line} color={f.lessIsGood ? "var(--chart-3)" : undefined} />
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:gap-5">
          <Panel
            title={`${formatWholeMoney(sales)} sold ${p.title}`}
            note={`${Math.abs(change)}% ${change >= 0 ? "more" : "less"} than the period before`}
          >
            <AreaChart caption="Sales" ticks={p.ticks} now={p.sales} before={p.salesBefore} format={formatWholeMoney} />
          </Panel>
          <Panel title="Sales by category" note="Last 7 days">
            <Donut parts={categorySales} total="$23.5k" format={formatWholeMoney} />
          </Panel>
        </div>

        <Panel
          title="Latest orders"
          action={
            <Link href="/orders" className={link}>
              All orders
            </Link>
          }
        >
          <ul className="divide-y divide-line">
            {orders.slice(0, 5).map((o) => (
              <li key={o.id} className="relative grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-3 hover:bg-canvas sm:grid-cols-[minmax(0,2fr)_1fr_1fr_6rem_7rem] sm:px-2">
                <span className="flex items-center gap-3">
                  <Avatar name={o.customer} />
                  <span className="leading-tight font-semibold">
                    <Link href={`/orders/${o.id}`} className="after:absolute after:inset-0">
                      {o.customer}
                    </Link>
                    <span className="block text-sm font-normal text-muted">{o.city}</span>
                  </span>
                </span>
                <span className="hidden text-muted tabular-nums sm:block">{o.id}</span>
                <span className="hidden text-muted sm:block">{formatDate(o.placed)}</span>
                <span className="order-last sm:order-none">
                  <Status value={o.status} />
                </span>
                <span className="text-right font-semibold tabular-nums">{formatMoney(o.total)}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <div className="grid gap-4 lg:grid-cols-3 xl:gap-5">
          <Panel
            title="Running low"
            action={
              <Link href="/products" className={link}>
                All parts
              </Link>
            }
          >
            <ul className="grid gap-5">
              {lowStock.map((s) => (
                <li key={s.sku}>
                  <div className="mb-2 flex justify-between gap-3">
                    <span>{s.name}</span>
                    <span className="font-semibold whitespace-nowrap tabular-nums">
                      {s.left} of {s.usual}
                    </span>
                  </div>
                  <Meter value={s.left} max={s.usual} tone={s.left < s.usual / 10 ? "bad" : "warn"} />
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Best customers" note="Last 12 months">
            <ul className="grid gap-4">
              {best.map((c) => (
                <li key={c.name} className="flex items-center gap-3">
                  <Avatar name={c.name} />
                  <span className="leading-tight font-semibold">
                    {c.name}
                    <span className="block text-sm font-normal text-muted">{c.orders} orders</span>
                  </span>
                  <span className="ml-auto font-semibold tabular-nums">{formatWholeMoney(c.spent)}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Activity">
            <ul className="grid gap-4">
              {activity.map((a) => {
                const { icon: Icon, style } = activityLook[a.kind];
                return (
                  <li key={a.text} className="flex items-center gap-3">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${style}`}>
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="leading-tight">
                      {a.text}
                      <span className="block text-sm text-muted">{a.when}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
