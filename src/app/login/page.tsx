import type { Metadata } from "next";
import Link from "next/link";
import { AuthPage } from "@/components/AuthPage";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthPage title="Sign in to Freewheel" intro="Any email and password work in this demo.">
      <LoginForm />
      <p className="mt-6 flex flex-wrap justify-between gap-3">
        <Link href="/register" className="font-semibold text-brand underline-offset-4 hover:underline">
          Create an account
        </Link>
        <Link href="/forgot-password" className="font-semibold text-brand underline-offset-4 hover:underline">
          Forgot password?
        </Link>
      </p>
    </AuthPage>
  );
}
