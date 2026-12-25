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

export interface Customer {
  name: string;
  city: string;
  country: string;
  contact: string;
  email: string;
  since: number;
  /** Orders and money over the last 12 months. */
  orders: number;
  spent: number;
}

export const customers: Customer[] = [
  { name: "Spoke & Sons", city: "Leeds", country: "United Kingdom", contact: "Ellie Marsh", email: "ellie@example.com", since: 2019, orders: 112, spent: 18240 },
  { name: "Vélo Marchand", city: "Lyon", country: "France", contact: "Hugo Perrin", email: "hugo@example.com", since: 2021, orders: 96, spent: 15980 },
  { name: "Radhaus Nord", city: "Hamburg", country: "Germany", contact: "Jana Petersen", email: "jana@example.com", since: 2018, orders: 187, spent: 31450 },
  { name: "Pedal Post", city: "Utrecht", country: "Netherlands", contact: "Bram Visser", email: "bram@example.com", since: 2024, orders: 41, spent: 6720 },
  { name: "Cykelverket", city: "Malmö", country: "Sweden", contact: "Sara Nyberg", email: "sara@example.com", since: 2017, orders: 214, spent: 38610 },
  { name: "Bici Roma Est", city: "Rome", country: "Italy", contact: "Marco Fabbri", email: "marco@example.com", since: 2020, orders: 133, spent: 22870 },
  { name: "Harbour Cycles", city: "Cork", country: "Ireland", contact: "Aoife Byrne", email: "aoife@example.com", since: 2022, orders: 78, spent: 12390 },
  { name: "Kadıköy Bisiklet", city: "Istanbul", country: "Türkiye", contact: "Deniz Arslan", email: "deniz@example.com", since: 2019, orders: 158, spent: 27140 },
];

export type PartKind = "chain" | "brake" | "tyre" | "wheel" | "pedal" | "light";

export interface Product {
  sku: string;
  name: string;
  category: string;
  kind: PartKind;
  price: number;
  left: number;
  /** The amount that is normally on the shelf. */
  usual: number;
}

export const products: Product[] = [
  { sku: "DT-1101", name: "Chain, 11-speed", category: "Drivetrain", kind: "chain", price: 24.5, left: 6, usual: 80 },
  { sku: "DT-1120", name: "Chain, 12-speed", category: "Drivetrain", kind: "chain", price: 38, left: 64, usual: 80 },
  { sku: "DT-2040", name: "Flat pedals, pair", category: "Drivetrain", kind: "pedal", price: 32, left: 47, usual: 60 },
  { sku: "BR-0310", name: "Brake pads, resin", category: "Brakes", kind: "brake", price: 11.5, left: 14, usual: 120 },
  { sku: "BR-0420", name: "Disc rotor, 160 mm", category: "Brakes", kind: "brake", price: 27, left: 88, usual: 100 },
  { sku: "TT-7028", name: "Inner tube, 700×28", category: "Tyres and tubes", kind: "tyre", price: 5.9, left: 31, usual: 200 },
  { sku: "TT-7032", name: "Road tyre, 700×32", category: "Tyres and tubes", kind: "tyre", price: 44, left: 120, usual: 140 },
  { sku: "WH-2800", name: "Rear wheel, 28 inch", category: "Wheels", kind: "wheel", price: 129, left: 18, usual: 24 },
  { sku: "WH-2810", name: "Front wheel, 28 inch", category: "Wheels", kind: "wheel", price: 98, left: 21, usual: 24 },
  { sku: "AC-0150", name: "Front light, USB", category: "Accessories", kind: "light", price: 29, left: 0, usual: 50 },
  { sku: "AC-0151", name: "Rear light, USB", category: "Accessories", kind: "light", price: 19, left: 73, usual: 50 },
  { sku: "BR-0500", name: "Brake cable set", category: "Brakes", kind: "brake", price: 14, left: 212, usual: 220 },
];

export type StockLevel = "In stock" | "Low" | "Out";
export const stockLevel = (p: Product): StockLevel =>
  p.left === 0 ? "Out" : p.left < p.usual / 4 ? "Low" : "In stock";

export const lowStock = products.filter((p) => stockLevel(p) === "Low");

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

/** What is in an order. The lines add up to the total. */
export function orderLines(order: Order) {
  const start = Number(order.id.slice(2)) % products.length;
  const picked = [0, 5, 7].map((step) => products[(start + step) % products.length]);
  const weights = [0.5, 0.3];
  const first = weights.map((w) => Math.round(order.total * w * 100) / 100);
  const amounts = [...first, Math.round((order.total - first[0] - first[1]) * 100) / 100];
  return picked.map((product, i) => ({ product, amount: amounts[i] }));
}

export interface Invoice {
  id: string;
  order: Order;
  due: string;
  status: "Paid" | "Open" | "Overdue";
}

export const invoices: Invoice[] = orders
  .filter((o) => o.status === "Shipped")
  .map((order, i) => {
    const due = new Date(`${order.placed}T00:00:00Z`);
    due.setUTCDate(due.getUTCDate() + 14);
    return {
      id: `F-${order.id.slice(2)}`,
      order,
      due: due.toISOString().slice(0, 10),
      status: i === 9 ? "Overdue" : i % 3 === 0 ? "Open" : "Paid",
    };
  });

/** Vans that leave in March 2026. `day` is the day of the month. */
export const deliveries = [
  { day: 3, route: "Hamburg and Malmö", stops: 6 },
  { day: 5, route: "Leeds", stops: 3 },
  { day: 10, route: "Hamburg and Malmö", stops: 7 },
  { day: 11, route: "Utrecht", stops: 2 },
  { day: 12, route: "Lyon and Rome", stops: 5 },
  { day: 12, route: "Cork", stops: 1 },
  { day: 13, route: "Leeds", stops: 4 },
  { day: 17, route: "Hamburg and Malmö", stops: 5 },
  { day: 19, route: "Istanbul", stops: 4 },
  { day: 24, route: "Hamburg and Malmö", stops: 6 },
  { day: 26, route: "Lyon and Rome", stops: 3 },
  { day: 31, route: "Utrecht", stops: 2 },
];

export interface Period {
  label: string;
  title: string;
  ticks: string[];
  sales: number[];
  salesBefore: number[];
  orders: number[];
  ordersBefore: number[];
  late: number[];
  lateBefore: number;
}

const wave = (count: number, base: number, shift: number) =>
  Array.from({ length: count }, (_, i) =>
    Math.round(base * (1 + 0.28 * Math.sin(i * 0.9 + shift) + 0.14 * Math.sin(i * 2.3 + shift) + (i / count) * 0.25)),
  );
const count = (sales: number[]) => sales.map((v, i) => Math.round(v / (150 + ((i * 7) % 17))));

function longPeriod(label: string, title: string, ticks: string[], base: number, late: number[], lateBefore: number): Period {
  const sales = wave(ticks.length, base, 1);
  const salesBefore = wave(ticks.length, base * 0.9, 2);
  return { label, title, ticks, sales, salesBefore, orders: count(sales), ordersBefore: count(salesBefore), late, lateBefore };
}

const lastDays = Array.from({ length: 30 }, (_, i) => (i < 17 ? `Feb ${12 + i}` : `Mar ${i - 16}`));
const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];

export const periods = {
  week: {
    label: "7 days",
    title: "in the last 7 days",
    ticks: ["Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
    sales: [3120, 1480, 960, 4210, 3890, 4680, 5140],
    salesBefore: [2840, 1720, 890, 3650, 4020, 3710, 4330],
    orders: [20, 10, 6, 26, 25, 29, 32],
    ordersBefore: [19, 12, 6, 24, 26, 24, 28],
    late: [0, 1, 0, 0, 1, 1, 0],
    lateBefore: 4,
  },
  month: longPeriod("30 days", "in the last 30 days", lastDays, 3100, lastDays.map((_, i) => (i % 6 === 3 ? 2 : 0)), 13),
  year: longPeriod("12 months", "in the last 12 months", months, 88000, months.map((_, i) => 5 + ((i * 5) % 7)), 110),
} satisfies Record<string, Period>;

export type PeriodKey = keyof typeof periods;

export const categorySales = [
  { name: "Drivetrain", value: 8920 },
  { name: "Brakes", value: 5410 },
  { name: "Tyres and tubes", value: 4830 },
  { name: "Wheels", value: 2940 },
  { name: "Accessories", value: 1380 },
];

export const activity: { kind: "shipped" | "late" | "stock" | "customer"; text: string; when: string }[] = [
  { kind: "shipped", text: "W-2478 left the warehouse", when: "8 minutes ago" },
  { kind: "late", text: "W-2477 passed its delivery date", when: "40 minutes ago" },
  { kind: "stock", text: "200 brake cables arrived", when: "1 hour ago" },
  { kind: "customer", text: "Pedal Post changed its address", when: "Yesterday" },
];

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const wholeMoney = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const date = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export const formatMoney = (n: number) => money.format(n);
export const formatWholeMoney = (n: number) => wholeMoney.format(n);
export const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
export const formatDate = (iso: string) => date.format(new Date(`${iso}T00:00:00Z`));
