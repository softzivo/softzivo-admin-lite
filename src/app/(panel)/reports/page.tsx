import type { Metadata } from "next";
import { Reports } from "@/components/Reports";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  return (
    <>
      <PageTitle title="Reports" intro="April to March" />
      <Reports />
    </>
  );
}
