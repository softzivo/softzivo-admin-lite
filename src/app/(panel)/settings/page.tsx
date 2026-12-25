import type { Metadata } from "next";
import { SettingsForm } from "@/components/SettingsForm";
import { ThemeChoice } from "@/components/ThemeChoice";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <>
      <PageTitle title="Settings" />
      <div className="max-w-2xl rounded-2xl bg-surface p-5 sm:p-7">
        <section aria-labelledby="look" className="mb-10">
          <h2 id="look" className="mb-4 text-lg font-semibold">
            Theme
          </h2>
          <ThemeChoice />
        </section>
        <SettingsForm />
      </div>
    </>
  );
}
