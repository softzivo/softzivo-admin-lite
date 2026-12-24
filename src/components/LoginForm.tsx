"use client";

import { useRouter } from "next/navigation";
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
