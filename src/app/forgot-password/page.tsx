import type { Metadata } from "next";
import Link from "next/link";
import { AuthPage } from "@/components/AuthPage";
import { ForgotForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <AuthPage title="Forgot your password?" intro="Enter your email and we send you a link to choose a new one.">
      <ForgotForm />
      <p className="mt-6">
        <Link href="/login" className="font-semibold text-brand underline-offset-4 hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthPage>
  );
}
