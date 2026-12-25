import type { Metadata } from "next";
import { Showcase } from "@/components/Showcase";
import { PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Components" };

export default function ComponentsPage() {
  return (
    <>
      <PageTitle title="Components" intro="The parts every page is built from. Copy what you need." />
      <Showcase />
    </>
  );
}
