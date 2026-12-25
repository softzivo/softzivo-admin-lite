import Link from "next/link";
import { buttonStyles } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div>
        <p className="text-8xl font-bold tracking-tight text-brand">404</p>
        <h1 className="mt-2 text-2xl font-bold">This page isn’t on any shelf</h1>
        <p className="mt-2 mb-7 text-muted">The address may be wrong, or the page was moved.</p>
        <Link href="/" className={buttonStyles.primary}>
          Back to the overview
        </Link>
      </div>
    </main>
  );
}
