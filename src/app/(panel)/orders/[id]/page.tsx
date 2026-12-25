import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Mail, MapPin } from "lucide-react";
import { PartArt } from "@/components/PartArt";
import { Avatar, buttonStyles, PageTitle, Panel, Status } from "@/components/ui";
import { customers, formatDate, formatMoney, invoices, orderLines, orders, type OrderStatus } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => orders.map((o) => ({ id: o.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Order ${(await params).id}` };
}

const steps = ["Received", "Packed", "Shipped"];
const reached: Record<OrderStatus, number> = { New: 1, Late: 1, Packing: 1, Shipped: 3 };

export default async function OrderPage({ params }: Props) {
  const { id } = await params;
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();
  const customer = customers.find((c) => c.name === order.customer)!;
  const invoice = invoices.find((i) => i.order.id === id);
  const done = reached[order.status];

  return (
    <>
      <PageTitle title={`Order ${order.id}`} intro={`Placed on ${formatDate(order.placed)}, ${order.items} items`}>
        <div className="flex items-center gap-3">
          <Status value={order.status} />
          {invoice && (
            <Link href={`/invoices/${invoice.id}`} className={buttonStyles.quiet}>
              Open invoice
            </Link>
          )}
        </div>
      </PageTitle>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:gap-5">
        <Panel title="What to send">
          <ul className="divide-y divide-line">
            {orderLines(order).map(({ product, amount }) => (
              <li key={product.sku} className="flex items-center gap-4 py-3">
                <PartArt kind={product.kind} className="h-14 w-14 shrink-0 rounded-lg" />
                <span className="leading-tight font-semibold">
                  {product.name}
                  <span className="block text-sm font-normal text-muted">{product.sku}</span>
                </span>
                <span className="ml-auto tabular-nums">{formatMoney(amount)}</span>
              </li>
            ))}
          </ul>
          <p className="flex justify-between border-t border-line pt-4 text-lg font-bold">
            Total <span className="tabular-nums">{formatMoney(order.total)}</span>
          </p>
        </Panel>
        <div className="grid content-start gap-4 xl:gap-5">
          <Panel title="Progress">
            <ol className="grid gap-4">
              {steps.map((s, i) => (
                <li key={s} className={`flex items-center gap-3 ${i < done ? "font-semibold" : "text-muted"}`}>
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-full ${i < done ? "bg-brand text-on-brand" : "border-2 border-line"}`}
                  >
                    {i < done && <Check aria-hidden="true" className="h-4 w-4" />}
                  </span>
                  {s}
                  <span className="sr-only">{i < done ? ", done" : ", not yet"}</span>
                </li>
              ))}
            </ol>
          </Panel>
          <Panel title="Customer">
            <p className="flex items-center gap-3 leading-tight font-semibold">
              <Avatar name={customer.name} />
              <span>
                {customer.name}
                <span className="block text-sm font-normal text-muted">{customer.contact}</span>
              </span>
            </p>
            <p className="mt-4 flex items-center gap-3 text-muted">
              <MapPin aria-hidden="true" className="h-5 w-5" /> {customer.city}, {customer.country}
            </p>
            <p className="mt-2 flex items-center gap-3 text-muted">
              <Mail aria-hidden="true" className="h-5 w-5" /> {customer.email}
            </p>
          </Panel>
        </div>
      </div>
    </>
  );
}
