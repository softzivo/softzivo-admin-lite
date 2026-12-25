import type { Metadata } from "next";
import { Truck } from "lucide-react";
import { PageTitle, Panel } from "@/components/ui";
import { deliveries } from "@/lib/data";

export const metadata: Metadata = { title: "Deliveries" };

const TODAY = 12;
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
// March 2026 starts on a Sunday, so six empty days come first.
const EMPTY = 6;
const cells = Array.from({ length: 42 }, (_, i) => i - EMPTY + 1);

export default function DeliveriesPage() {
  const next = deliveries.filter((d) => d.day >= TODAY).slice(0, 5);
  return (
    <>
      <PageTitle title="Deliveries" intro="March 2026" />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] xl:gap-5">
        <section aria-label="Calendar" className="overflow-hidden rounded-2xl bg-surface">
          <div aria-hidden="true" className="grid grid-cols-7 border-b border-line text-center text-sm font-semibold text-muted">
            {weekdays.map((d) => (
              <span key={d} className="py-2.5">
                {d}
              </span>
            ))}
          </div>
          <ol className="-mr-px -mb-px grid grid-cols-7">
            {cells.map((day) => {
              const inMonth = day >= 1 && day <= 31;
              return (
                <li
                  key={day}
                  aria-hidden={!inMonth}
                  className={`min-h-16 min-w-0 border-r border-b border-line p-1.5 sm:min-h-26 ${inMonth ? "" : "bg-canvas/60"}`}
                >
                  {inMonth && (
                    <>
                      <span
                        className={`grid h-7 w-7 place-items-center rounded-full text-sm ${day === TODAY ? "bg-brand font-bold text-on-brand" : "text-muted"}`}
                      >
                        {day}
                      </span>
                      {deliveries
                        .filter((d) => d.day === day)
                        .map((d) => (
                          <span
                            key={d.route}
                            title={`${d.route}, ${d.stops} stops`}
                            className={`mt-1 block truncate rounded px-1.5 py-0.5 text-sm font-semibold ${day < TODAY ? "bg-sunken text-muted" : "bg-brand-soft text-brand-strong"}`}
                          >
                            {d.route}
                          </span>
                        ))}
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
        <Panel title="Next vans">
          <ul className="grid gap-5">
            {next.map((d) => (
              <li key={d.day + d.route} className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand-strong">
                  <Truck aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="leading-tight font-semibold">
                  {d.route}
                  <span className="block text-sm font-normal text-muted">
                    {d.day === TODAY ? "Today" : `Mar ${d.day}`}, {d.stops} {d.stops === 1 ? "stop" : "stops"}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
