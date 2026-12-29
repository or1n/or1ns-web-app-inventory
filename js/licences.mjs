// Licences page: words, fields and figures; the shared register page does the rest.
import { registerPage } from "/shared/js/register-page.mjs";
import { STRINGS } from "./i18n-licences-strings.mjs";

const f = (t, id, type, more = {}) => ({ id, type, label: t(id), ...more });

registerPage({
  header: "x-app-inventory-app",
  strings: STRINGS,
  fields: (t) => [f(t, "name", "text", { required: true, max: 80 }), f(t, "supplier", "text", { max: 80, list: "hub-parties" }), f(t, "price", "money", { required: true }), f(t, "period", "select", { options: ["year", "month", "once"].map((v) => ({ value: v, label: t(v) })) }), f(t, "renews", "date"), f(t, "note", "text", { max: 120 })],
  extra: (t, money) => [{ label: t("yearly"), num: true, value: (r) => money(r.yearly) }, { label: t("next"), value: (r) => r.next || "-" }],
  figures: (s, t, money) => [[t("count"), s.count], [t("yearly"), money(s.yearly)], [t("soon"), s.soon], [t("next"), s.next ? `${s.next} · ${s.nextName}` : "-"]],
});
