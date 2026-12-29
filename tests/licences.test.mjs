import { test } from "node:test";
import assert from "node:assert/strict";
import { licencesView, nextRenewal } from "../server/licences-view.mjs";

test("renewal moves on by whole periods and keeps the end of a month", () => {
  assert.equal(nextRenewal({ renews: "2026-01-31", period: "month" }, "2026-02-01"), "2026-02-28");
  assert.equal(nextRenewal({ renews: "2026-01-31", period: "month" }, "2026-03-01"), "2026-03-31");
  assert.equal(nextRenewal({ renews: "2025-04-01", period: "year" }, "2026-12-29"), "2027-04-01");
  assert.equal(nextRenewal({ renews: "2026-01-01", period: "once" }, "2026-12-29"), "");
});

test("yearly cost: a month counts twelve times, once counts nothing", () => {
  const out = licencesView([{ name: "a", price: 1000, period: "month", renews: "2027-01-05" }, { name: "b", price: 5000, period: "year", renews: "2027-06-01" }, { name: "c", price: 900, period: "once", renews: "" }], "2026-12-29");
  assert.deepEqual([out.summary.yearly, out.summary.soon, out.summary.next, out.summary.nextName], [17000, 1, "2027-01-05", "a"]);
});
