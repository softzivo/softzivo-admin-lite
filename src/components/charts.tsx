"use client";

import { useState } from "react";

const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

function niceTop(max: number) {
  const step = [1, 2, 5].flatMap((n) => [1, 10, 100, 1000, 10000, 100000].map((m) => n * m)).sort((a, b) => a - b);
  const size = step.find((s) => max / s <= 4) ?? max;
  return { top: Math.ceil(max / size) * size, size };
}

function curve(points: [number, number][]) {
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x},${y}`;
      const [px, py] = points[i - 1];
      const bend = (x - px) / 2.4;
      return `C${px + bend},${py} ${x - bend},${y} ${x},${y}`;
    })
    .join("");
}

/** Two periods on one scale. Point at it to read a value; the table below it holds them all. */
export function AreaChart({
  caption,
  ticks,
  now,
  before,
  format,
}: {
  caption: string;
  ticks: string[];
  now: number[];
  before: number[];
  format: (n: number) => string;
}) {
  const [at, setAt] = useState<number | null>(null);
  const { top, size } = niceTop(Math.max(...now, ...before));
  const lines = Array.from({ length: Math.round(top / size) + 1 }, (_, i) => i * size);
  const last = now.length - 1;
  const x = (i: number) => (i / last) * 100;
  const y = (v: number) => 100 - (v / top) * 100;
  const path = (list: number[]) => curve(list.map((v, i) => [x(i), y(v)]));
  const every = Math.ceil(ticks.length / 7);

  return (
    <figure>
      <div className="flex gap-3" aria-hidden="true">
        <div className="relative h-60 w-10 shrink-0 text-right text-sm text-muted">
          {lines.map((v) => (
            <span key={v} className="absolute right-0 translate-y-1/2" style={{ bottom: `${(v / top) * 100}%` }}>
              {v >= 1000 ? `$${v / 1000}k` : `$${v}`}
            </span>
          ))}
        </div>
        <div className="min-w-0 flex-1 pr-3">
          <div
            className="relative h-60 touch-pan-y"
            onPointerMove={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              const i = Math.round(((e.clientX - box.left) / box.width) * last);
              setAt(Math.max(0, Math.min(last, i)));
            }}
            onPointerLeave={() => setAt(null)}
          >
            {lines.map((v) => (
              <div key={v} className="absolute inset-x-0 border-t border-line" style={{ bottom: `${(v / top) * 100}%` }} />
            ))}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
              <path d={`${path(now)}L100,100L0,100Z`} fill="var(--chart-1)" opacity="0.13" />
              <path d={path(before)} stroke="var(--past)" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
              <path d={path(now)} stroke="var(--chart-1)" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {at !== null && (
              <>
                <div className="absolute inset-y-0 border-l border-muted" style={{ left: `${x(at)}%` }} />
                <div
                  className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-surface bg-chart-1"
                  style={{ left: `${x(at)}%`, top: `${y(now[at])}%` }}
                />
                <div
                  className={`pointer-events-none absolute top-0 z-1 rounded-lg bg-ink px-3 py-2 text-sm whitespace-nowrap text-canvas ${at > last / 2 ? "-translate-x-full -ml-3" : "ml-3"}`}
                  style={{ left: `${x(at)}%` }}
                >
                  <strong className="block">
                    {ticks[at]}: {format(now[at])}
                  </strong>
                  Before: {format(before[at])}
                </div>
              </>
            )}
          </div>
          <div className="relative mt-3 h-5 text-sm text-muted">
            {ticks.map((t, i) =>
              i % every === 0 ? (
                <span key={t} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${x(i)}%` }}>
                  {t}
                </span>
              ) : null,
            )}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-chart-1" /> This period
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-past" /> The period before
        </span>
      </figcaption>
      <table className="sr-only">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">When</th>
            <th scope="col">This period</th>
            <th scope="col">Before</th>
          </tr>
        </thead>
        <tbody>
          {ticks.map((t, i) => (
            <tr key={t}>
              <th scope="row">{t}</th>
              <td>{format(now[i])}</td>
              <td>{format(before[i])}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

export function Sparkline({ values, color = "var(--chart-1)" }: { values: number[]; color?: string }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((v, i) => `${(2 + (i / (values.length - 1)) * 84).toFixed(1)},${(32 - ((v - min) / (max - min || 1)) * 28).toFixed(1)}`)
    .join(" ");
  return (
    <svg viewBox="0 0 88 36" aria-hidden="true" className="h-9 w-22 shrink-0" fill="none">
      <polyline points={points} stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Shares of a whole. The list beside the ring names every part. */
export function Donut({ parts, total, format }: { parts: { name: string; value: number }[]; total: string; format: (n: number) => string }) {
  const whole = parts.reduce((s, p) => s + p.value, 0);
  const round = 2 * Math.PI * 56;
  const starts = parts.map((_, i) => parts.slice(0, i).reduce((s, p) => s + p.value, 0) / whole);
  return (
    <div className="grid gap-5">
      <svg viewBox="0 0 150 150" aria-hidden="true" className="mx-auto w-40">
        {parts.map((p, i) => (
          <circle
            key={p.name}
            cx="75"
            cy="75"
            r="56"
            fill="none"
            stroke={colors[i % colors.length]}
            strokeWidth="19"
            strokeDasharray={`${((p.value / whole) * round - 2.5).toFixed(2)} ${round.toFixed(2)}`}
            strokeDashoffset={(-starts[i] * round).toFixed(2)}
            transform="rotate(-90 75 75)"
          />
        ))}
        <text x="75" y="75" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--ink)">
          {total}
        </text>
        <text x="75" y="92" textAnchor="middle" fontSize="13" fill="var(--muted)">
          total
        </text>
      </svg>
      <ul className="grid gap-2">
        {parts.map((p, i) => (
          <li key={p.name} className="flex items-center gap-2.5">
            <span className="h-3 w-3 rounded-sm" style={{ background: colors[i % colors.length] }} />
            {p.name}
            <span className="ml-auto font-semibold tabular-nums">{format(p.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BarList({ rows, format }: { rows: { name: string; value: number }[]; format: (n: number) => string }) {
  const max = Math.max(...rows.map((r) => r.value));
  return (
    <ul className="grid gap-4">
      {rows.map((r) => (
        <li key={r.name}>
          <div className="mb-1.5 flex justify-between gap-3">
            <span>{r.name}</span>
            <span className="font-semibold tabular-nums">{format(r.value)}</span>
          </div>
          <div aria-hidden="true" className="h-2.5 rounded-full bg-sunken">
            <div className="h-full rounded-full bg-chart-1" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Columns({ ticks, values }: { ticks: string[]; values: number[] }) {
  const max = Math.max(...values);
  return (
    <ul className="flex h-72 items-stretch gap-1.5 sm:gap-3">
      {values.map((v, i) => (
        <li key={ticks[i]} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1.5 text-sm">
          <span className="hidden text-muted tabular-nums sm:block">{v}</span>
          <span aria-hidden="true" className="w-full max-w-10 rounded-t-md bg-chart-4" style={{ height: `${(v / max) * 78}%` }} />
          <span className="text-muted">{ticks[i]}</span>
        </li>
      ))}
    </ul>
  );
}
