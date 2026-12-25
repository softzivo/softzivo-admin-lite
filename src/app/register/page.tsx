import type { Metadata } from "next";
import Link from "next/link";
import { AuthPage } from "@/components/AuthPage";
import { RegisterForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <AuthPage title="Create an account" intro="Nothing is sent or saved in this demo.">
      <RegisterForm />
      <p className="mt-6">
        <Link href="/login" className="font-semibold text-brand underline-offset-4 hover:underline">
          I already have an account
        </Link>
      </p>
    </AuthPage>
  );
}
