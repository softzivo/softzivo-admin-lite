import type { ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes } from "react";
import type { Invoice, OrderStatus, StockLevel } from "@/lib/data";

const buttonBase =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export const buttonStyles = {
  primary: `${buttonBase} bg-brand text-on-brand hover:bg-brand-strong`,
  danger: `${buttonBase} bg-bad text-surface hover:opacity-90`,
  quiet: `${buttonBase} border border-line bg-surface text-ink hover:bg-sunken`,
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof buttonStyles }) {
  return <button className={`${buttonStyles[variant]} ${className}`} {...props} />;
}

const control =
  "min-h-10 w-full rounded-md border bg-surface px-3 text-ink placeholder:text-muted aria-invalid:border-bad border-line";

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}

function FieldFrame({ id, label, hint, error, children }: FieldProps & { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
      {(error || hint) && (
        <p id={`${id}-note`} className={error ? "text-sm text-bad" : "text-sm text-muted"}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

export function Field({ id, label, hint, error, ...props }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        className={control}
        {...props}
      />
    </FieldFrame>
  );
}

export function SelectField({
  id,
  label,
  hint,
  error,
  children,
  ...props
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error}>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-note` : undefined}
        className={control}
        {...props}
      >
        {children}
      </select>
    </FieldFrame>
  );
}

const tones = {
  brand: "bg-brand-soft text-brand-strong",
  good: "bg-good-soft text-good",
  warn: "bg-warn-soft text-warn",
  bad: "bg-bad-soft text-bad",
  quiet: "bg-sunken text-ink",
};
export type Tone = keyof typeof tones;

const statusTones: Record<OrderStatus | StockLevel | Invoice["status"], Tone> = {
  New: "brand",
  Packing: "warn",
  Shipped: "good",
  Late: "bad",
  "In stock": "good",
  Low: "warn",
  Out: "bad",
  Paid: "good",
  Open: "brand",
  Overdue: "bad",
};

export function Badge({ tone = "quiet", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span className={`inline-block rounded-md px-2 py-0.5 text-sm font-semibold whitespace-nowrap ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Status({ value }: { value: keyof typeof statusTones }) {
  return <Badge tone={statusTones[value]}>{value}</Badge>;
}

export function PageTitle({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {intro && <p className="mt-1 text-muted">{intro}</p>}
      </div>
      {children}
    </header>
  );
}

export function Panel({
  title,
  note,
  action,
  className = "",
  children,
}: {
  title?: string;
  note?: string;
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`min-w-0 rounded-2xl bg-surface p-5 ${className}`}>
      {title && (
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg leading-snug font-semibold">{title}</h2>
            {note && <p className="text-muted">{note}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

const avatarColors = ["#0a6570", "#9a5b13", "#a8412d", "#456a80", "#5d5a8a", "#2d6b45"];

export function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .filter((w) => /\p{L}/u.test(w))
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  const color = avatarColors[(name.length * 5 + name.charCodeAt(0)) % avatarColors.length];
  return (
    <span
      aria-hidden="true"
      style={{ background: color }}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[0.8125rem] font-bold text-white"
    >
      {initials}
    </span>
  );
}

export function Meter({ value, max, tone = "brand" }: { value: number; max: number; tone?: "brand" | "warn" | "bad" }) {
  const color = { brand: "bg-chart-1", warn: "bg-chart-2", bad: "bg-chart-3" }[tone];
  return (
    <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-sunken">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
    </div>
  );
}

/** Buttons of which one is chosen, for filters and periods. */
export function Segments<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex max-w-full overflow-x-auto rounded-lg bg-sunken p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className="min-h-8 rounded-md px-3 font-semibold whitespace-nowrap text-muted hover:text-ink aria-pressed:bg-surface aria-pressed:text-ink"
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
