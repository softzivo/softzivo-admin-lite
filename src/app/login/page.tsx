import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col justify-center px-6 py-14 sm:px-16">
        <div className="w-full max-w-sm">
          <h1 className="text-3xl font-bold tracking-tight">Sign in to Freewheel</h1>
          <p className="mt-2 mb-8 text-muted">Any email and password work in this demo.</p>
          <LoginForm />
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-brand-soft text-brand lg:block" aria-hidden="true">
        <svg viewBox="0 0 400 400" className="absolute top-1/2 left-24 h-[130vh] -translate-y-1/2" fill="none" stroke="currentColor">
          <circle cx="200" cy="200" r="192" strokeWidth="9" />
          <circle cx="200" cy="200" r="178" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="22" strokeWidth="6" />
          {Array.from({ length: 28 }, (_, i) => {
            const rim = (i / 28) * Math.PI * 2;
            const hub = rim + (i % 2 ? 1.1 : -1.1);
            const at = (angle: number, r: number) => (200 + Math.cos(angle) * r).toFixed(2);
            const down = (angle: number, r: number) => (200 + Math.sin(angle) * r).toFixed(2);
            return <line key={i} x1={at(hub, 22)} y1={down(hub, 22)} x2={at(rim, 178)} y2={down(rim, 178)} strokeWidth="1.2" />;
          })}
        </svg>
      </div>
    </main>
  );
}
