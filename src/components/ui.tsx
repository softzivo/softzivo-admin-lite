import type { ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes } from "react";
import type { OrderStatus } from "@/lib/data";

const buttonBase =
  "inline-flex min-h-10 items-center justify-center rounded-md px-4 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

export const buttonStyles = {
  primary: `${buttonBase} bg-brand text-on-brand hover:bg-brand-strong`,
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

const statusStyles: Record<OrderStatus, string> = {
  New: "bg-brand-soft text-brand-strong",
  Packing: "bg-warn-soft text-warn",
  Shipped: "bg-good-soft text-good",
  Late: "bg-bad-soft text-bad",
};

export function Status({ value }: { value: OrderStatus }) {
  return <span className={`inline-block rounded px-2 py-0.5 text-sm font-semibold ${statusStyles[value]}`}>{value}</span>;
}

export function PageTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      {children}
    </header>
  );
}
