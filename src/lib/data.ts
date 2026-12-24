/**
 * Sample data for a bicycle parts wholesaler. Replace the exports with calls
 * to your own API; the pages only depend on the types.
 */
export type OrderStatus = "New" | "Packing" | "Shipped" | "Late";

export interface Order {
  id: string;
  customer: string;
  city: string;
  items: number;
  total: number;
  status: OrderStatus;
  /** ISO date, e.g. 2026-03-12. */
  placed: string;
}

export const customers = [
  { name: "Spoke & Sons", city: "Leeds" },
  { name: "Vélo Marchand", city: "Lyon" },
  { name: "Radhaus Nord", city: "Hamburg" },
  { name: "Pedal Post", city: "Utrecht" },
  { name: "Cykelverket", city: "Malmö" },
  { name: "Bici Roma Est", city: "Rome" },
  { name: "Harbour Cycles", city: "Cork" },
  { name: "Kadıköy Bisiklet", city: "Istanbul" },
];

const statuses: OrderStatus[] = ["New", "Packing", "Shipped", "Shipped", "Late", "Shipped", "Packing"];

export const orders: Order[] = Array.from({ length: 34 }, (_, i) => {
  const customer = customers[(i * 5 + 2) % customers.length];
  const day = 12 - Math.floor(i / 3);
  const placed = new Date(Date.UTC(2026, 2, day));
  return {
    id: `W-${2481 - i}`,
    customer: customer.name,
    city: customer.city,
    items: ((i * 7) % 23) + 2,
    total: Math.round((((i * 733) % 1900) + 84.5) * 100) / 100,
    status: i < 3 ? "New" : statuses[i % statuses.length],
    placed: placed.toISOString().slice(0, 10),
  };
});

export const week = [
  { day: "Fri", now: 3120, before: 2840 },
  { day: "Sat", now: 1480, before: 1720 },
  { day: "Sun", now: 960, before: 890 },
  { day: "Mon", now: 4210, before: 3650 },
  { day: "Tue", now: 3890, before: 4020 },
  { day: "Wed", now: 4680, before: 3710 },
  { day: "Thu", now: 5140, before: 4330 },
];

export const lowStock = [
  { part: "Chain, 11-speed", left: 6, usual: 80 },
  { part: "Brake pads, resin", left: 14, usual: 120 },
  { part: "Inner tube, 700×28", left: 31, usual: 200 },
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const wholeMoney = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export const formatMoney = (n: number) => money.format(n);
export const formatWholeMoney = (n: number) => wholeMoney.format(n);
export const formatDate = (iso: string) => date.format(new Date(`${iso}T00:00:00Z`));
