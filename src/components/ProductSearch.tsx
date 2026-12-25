"use client";

import { useSearchParams } from "next/navigation";
import { ProductList } from "@/components/ProductList";
import { products } from "@/lib/data";

/** Starts the list with the part from the address, such as /products?find=BR-0310. */
export function ProductSearch() {
  const find = useSearchParams().get("find") ?? "";
  return <ProductList key={find} products={products} find={find} />;
}
