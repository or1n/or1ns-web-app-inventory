// Licences and subscriptions: yearly cost and the next renewal. Pure.
export const FIELDS = [
  { id: "name", type: "text", required: true, max: 80 },
  { id: "supplier", type: "text", max: 80 },
  { id: "price", type: "money", required: true },
  { id: "period", type: "select", required: true, options: ["year", "month", "once"] },
  { id: "renews", type: "date" },
  { id: "note", type: "text", max: 120 },
];
export const yearlyCents = (r) => (r.period === "month" ? r.price * 12 : r.period === "year" ? r.price : 0);

const iso = (y, m, d) => new Date(Date.UTC(y, m, Math.min(d, new Date(Date.UTC(y, m + 1, 0)).getUTCDate()))).toISOString().slice(0, 10);
/** The renewal date on or after today: a stored date in the past moves on by whole periods. "" when nothing renews. */
export function nextRenewal(r, today) {
  if (!r.renews || r.period === "once") return "";
  const [y, m, d] = r.renews.split("-").map(Number), step = r.period === "month" ? 1 : 12;
  let i = 0, out = r.renews;
  while (out < today && i < 2400) out = iso(y, m - 1 + step * ++i, d);
  return out;
}

export function licencesView(records, today) {
  const rows = records.map((r) => ({ ...r, yearly: yearlyCents(r), next: nextRenewal(r, today) })).sort((a, b) => (a.next || "9999").localeCompare(b.next || "9999"));
  const soon = new Date(Date.parse(`${today}T00:00:00Z`) + 30 * 86_400_000).toISOString().slice(0, 10);
  const first = rows.find((r) => r.next);
  return { rows, summary: { count: rows.length, yearly: rows.reduce((s, r) => s + r.yearly, 0), soon: rows.filter((r) => r.next && r.next <= soon).length, next: first?.next ?? "", nextName: first?.name ?? "" } };
}

export const demoLicences = () => [
  { name: "Example photo editing", supplier: "Example Software", price: 2900, period: "month", renews: "2027-01-06", note: "" },
  { name: "Example website hosting", supplier: "Example Hosting", price: 14400, period: "year", renews: "2027-03-01", note: "" },
  { name: "Example font licence", supplier: "Example Type", price: 9900, period: "once", renews: "", note: "Desktop" },
  { name: "Example equipment insurance", supplier: "Example Insurer", price: 24000, period: "year", renews: "2027-04-01", note: "" },
];
