import type { Metadata } from "next";
import { NewOrderForm } from "@/components/NewOrderForm";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "New order" };

export default function NewOrderPage() {
  return (
    <>
      <PageTitle title="New order" />
      <NewOrderForm />
    </>
  );
}
