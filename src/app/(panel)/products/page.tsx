import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductSearch } from "@/components/ProductSearch";
import { PageTitle } from "@/components/ui";
import { lowStock, products } from "@/lib/data";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <>
      <PageTitle title="Products" intro={`${products.length} parts, ${lowStock.length} running low`} />
      <Suspense>
        <ProductSearch />
      </Suspense>
    </>
  );
}
