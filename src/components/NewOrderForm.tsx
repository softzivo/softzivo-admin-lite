"use client";

import { useState } from "react";
import { Button, Field, SelectField } from "@/components/ui";
import { customers } from "@/lib/data";

type Errors = Partial<Record<"customer" | "part" | "quantity" | "ship", string>>;

function validate(form: FormData): Errors {
  const errors: Errors = {};
  const quantity = Number(form.get("quantity"));
  if (!form.get("customer")) errors.customer = "Choose who the order is for.";
  if (!String(form.get("part")).trim()) errors.part = "Enter a part name or number.";
  if (!Number.isInteger(quantity) || quantity < 1) errors.quantity = "Enter a whole number, 1 or more.";
  if (!form.get("ship")) errors.ship = "Choose a ship date.";
  return errors;
}

export function NewOrderForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [created, setCreated] = useState<string | null>(null);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const element = e.currentTarget;
    const form = new FormData(element);
    const found = validate(form);
    setErrors(found);
    setCreated(null);

    const first = Object.keys(found)[0];
    if (first) {
      (element.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    // Send `form` to your API here, then show its answer.
    setCreated(String(form.get("customer")));
    element.reset();
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="max-w-2xl rounded-2xl bg-surface p-5 sm:p-7">
      <div role="status">
        {created && (
          <p className="mb-6 rounded-md bg-good-soft px-4 py-3 font-semibold text-good">Order created for {created}.</p>
        )}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <SelectField id="customer" name="customer" label="Customer" defaultValue="" error={errors.customer}>
            <option value="">Choose a customer</option>
            {customers.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}, {c.city}
              </option>
            ))}
          </SelectField>
        </div>
        <div className="sm:col-span-2">
          <Field id="part" name="part" label="Part" hint="Name or part number" error={errors.part} />
        </div>
        <Field id="quantity" name="quantity" label="Quantity" inputMode="numeric" error={errors.quantity} />
        <Field id="ship" name="ship" label="Ship by" type="date" error={errors.ship} />
      </div>
      <Button type="submit" className="mt-7">
        Create order
      </Button>
    </form>
  );
}
