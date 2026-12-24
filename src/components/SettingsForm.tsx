"use client";

import { useState } from "react";
import { Button, Field } from "@/components/ui";

const alerts = [
  { id: "late", label: "An order is late", on: true },
  { id: "stock", label: "A part is running low", on: true },
  { id: "summary", label: "Weekly sales summary", on: false },
];

export function SettingsForm() {
  const [saved, setSaved] = useState(false);

  return (
    <form
      onChange={() => setSaved(false)}
      onSubmit={(e) => {
        e.preventDefault();
        // Send the form to your API here.
        setSaved(true);
      }}
      className="flex flex-col gap-10"
    >
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-lg font-semibold">Your details</legend>
        <Field id="name" name="name" label="Name" autoComplete="name" defaultValue="Mina Aldous" required />
        <Field id="email" name="email" type="email" label="Email" autoComplete="email" defaultValue="mina@example.com" required />
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-lg font-semibold">Email me when</legend>
        {alerts.map((a) => (
          <label key={a.id} className="flex cursor-pointer items-center justify-between gap-4 border-b border-line py-3">
            {a.label}
            <input type="checkbox" role="switch" name={a.id} defaultChecked={a.on} className="peer sr-only" />
            <span
              aria-hidden="true"
              className="h-6 w-11 shrink-0 rounded-full bg-muted p-0.5 transition-colors peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand after:block after:h-5 after:w-5 after:rounded-full after:bg-surface after:transition-transform peer-checked:after:translate-x-5"
            />
          </label>
        ))}
      </fieldset>

      <div className="flex items-center gap-4">
        <Button type="submit">Save settings</Button>
        <p role="status" className="font-semibold text-good">
          {saved && "Settings saved"}
        </p>
      </div>
    </form>
  );
}
