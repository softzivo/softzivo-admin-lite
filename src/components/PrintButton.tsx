"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui";

export function PrintButton() {
  return (
    <Button variant="quiet" onClick={() => window.print()}>
      <Printer aria-hidden="true" className="h-5 w-5" /> Print or save as PDF
    </Button>
  );
}
