import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/PrintButton";
import { Status } from "@/components/ui";
import { customers, formatDate, formatMoney, invoices, orderLines } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => invoices.map((i) => ({ id: i.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Invoice ${(await params).id}` };
}

export default async function InvoicePage({ params }: Props) {
  const { id } = await params;
  const invoice = invoices.find((i) => i.id === id);
  if (!invoice) notFound();
  const { order } = invoice;
  const customer = customers.find((c) => c.name === order.customer)!;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="no-print mb-5 flex items-center justify-between">
        <Status value={invoice.status} />
        <PrintButton />
      </div>
      <article className="overflow-hidden rounded-2xl bg-surface">
        <header className="flex flex-wrap items-end justify-between gap-4 bg-side p-6 text-white sm:p-10">
          <div>
            <p className="text-side-text">Freewheel</p>
            <h1 className="text-3xl font-bold tracking-tight">Invoice {invoice.id}</h1>
          </div>
          <p className="text-3xl font-bold tabular-nums">{formatMoney(order.total)}</p>
        </header>
        <div className="p-6 sm:p-10">
          <dl className="grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="text-muted">To</dt>
              <dd className="font-semibold">{customer.name}</dd>
              <dd>
                {customer.city}, {customer.country}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Order</dt>
              <dd className="font-semibold">{order.id}</dd>
              <dd>{formatDate(order.placed)}</dd>
            </div>
            <div>
              <dt className="text-muted">Pay before</dt>
              <dd className="font-semibold">{formatDate(invoice.due)}</dd>
            </div>
          </dl>
          <table className="mt-10 w-full text-left">
            <thead>
              <tr className="border-b-2 border-ink">
                <th scope="col" className="py-2">
                  Part
                </th>
                <th scope="col" className="py-2 text-right">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {orderLines(order).map(({ product, amount }) => (
                <tr key={product.sku}>
                  <td className="py-3">
                    {product.name} <span className="block text-sm text-muted">{product.sku}</span>
                  </td>
                  <td className="py-3 text-right tabular-nums">{formatMoney(amount)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-ink text-lg">
                <th scope="row" className="py-3">
                  Total
                </th>
                <td className="py-3 text-right font-bold tabular-nums">{formatMoney(order.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </article>
    </div>
  );
}
