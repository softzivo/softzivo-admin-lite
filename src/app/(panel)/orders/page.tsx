import type { Metadata } from "next";
import Link from "next/link";
import { OrdersTable } from "@/components/OrdersTable";
import { buttonStyles, PageTitle } from "@/components/ui";
import { orders } from "@/lib/data";

export const metadata: Metadata = { title: "Orders" };

export default function OrdersPage() {
  return (
    <>
      <PageTitle title="Orders">
        <Link href="/orders/new" className={buttonStyles.primary}>
          New order
        </Link>
      </PageTitle>
      <OrdersTable orders={orders} />
    </>
  );
}
