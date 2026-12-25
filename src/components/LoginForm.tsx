"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Field } from "@/components/ui";

export function LoginForm() {
  const router = useRouter();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // This only opens the panel. Check the password on your server, and
        // protect the panel's pages there too, before you put it online.
        router.push("/");
      }}
      className="flex flex-col gap-5"
    >
      <Field id="email" name="email" type="email" label="Email" autoComplete="email" required />
      <Field id="password" name="password" type="password" label="Password" autoComplete="current-password" required />
      <Button type="submit">Sign in</Button>
    </form>
  );
}

export function RegisterForm() {
  const router = useRouter();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // Create the account on your server here.
        router.push("/");
      }}
      className="flex flex-col gap-5"
    >
      <Field id="name" name="name" label="Name" autoComplete="name" required />
      <Field id="email" name="email" type="email" label="Email" autoComplete="email" required />
      <Field id="password" name="password" type="password" label="Password" hint="At least 8 characters" minLength={8} autoComplete="new-password" required />
      <Button type="submit">Create account</Button>
    </form>
  );
}

export function ForgotForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // Send the email from your server here.
        setSent(true);
      }}
      className="flex flex-col gap-5"
    >
      <Field id="email" name="email" type="email" label="Email" autoComplete="email" required />
      <Button type="submit">Send link</Button>
      <p role="status" className="font-semibold text-good">
        {sent && "This is where your server sends the email."}
      </p>
    </form>
  );
}
