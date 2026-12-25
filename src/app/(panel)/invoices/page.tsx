import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle, Status } from "@/components/ui";
import { formatDate, formatMoney, invoices, sum, type Invoice } from "@/lib/data";

export const metadata: Metadata = { title: "Invoices" };

const total = (status: Invoice["status"]) => sum(invoices.filter((i) => i.status === status).map((i) => i.order.total));

export default function InvoicesPage() {
  return (
    <>
      <PageTitle title="Invoices" intro={`${formatMoney(total("Open") + total("Overdue"))} is still to be paid`} />
      <dl className="mb-5 grid grid-cols-3 gap-3 sm:gap-5">
        {(["Paid", "Open", "Overdue"] as const).map((s) => (
          <div key={s} className="rounded-2xl bg-surface p-4 sm:p-5">
            <dt>
              <Status value={s} />
            </dt>
            <dd className="mt-2 text-lg font-bold tracking-tight tabular-nums sm:text-2xl">{formatMoney(total(s))}</dd>
          </div>
        ))}
      </dl>
      <div className="overflow-x-auto rounded-2xl bg-surface p-2" tabIndex={0} role="region" aria-label="Invoices">
        <table className="w-full min-w-xl text-left">
          <thead className="text-muted">
            <tr>
              {["Invoice", "Customer", "Due", "Status"].map((h) => (
                <th key={h} scope="col" className="px-3 py-2.5 font-semibold">
                  {h}
                </th>
              ))}
              <th scope="col" className="px-3 py-2.5 text-right font-semibold">
                Amount
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-t border-line">
            {invoices.map((i) => (
              <tr key={i.id} className="hover:bg-canvas">
                <th scope="row" className="px-3 py-3">
                  <Link href={`/invoices/${i.id}`} className="font-semibold text-brand underline-offset-4 hover:underline">
                    {i.id}
                  </Link>
                </th>
                <td className="px-3 py-3">{i.order.customer}</td>
                <td className="px-3 py-3 whitespace-nowrap">{formatDate(i.due)}</td>
                <td className="px-3 py-3">
                  <Status value={i.status} />
                </td>
                <td className="px-3 py-3 text-right tabular-nums">{formatMoney(i.order.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
