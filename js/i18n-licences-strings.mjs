// The licences page's words in English and Dutch, merged over the words every register page shares.
import { REGISTER_WORDS } from "/shared/js/register-page.mjs";

const en = { title: "Licences", tagline: "Licences and subscriptions with their yearly cost", list: "Licences and subscriptions", name: "Name", supplier: "Supplier", price: "Price per period", period: "Paid per", renews: "Renews on", note: "Note", year: "Year", month: "Month", once: "Once", yearly: "Cost per year", next: "Next renewal", count: "Items", soon: "Renewals within 30 days" };
const nl = { title: "Licenties", tagline: "Licenties en abonnementen met hun jaarkosten", list: "Licenties en abonnementen", name: "Naam", supplier: "Leverancier", price: "Prijs per periode", period: "Betaald per", renews: "Verlengt op", note: "Notitie", year: "Jaar", month: "Maand", once: "Eenmalig", yearly: "Kosten per jaar", next: "Volgende verlenging", count: "Stuks", soon: "Verlengingen binnen 30 dagen" };

export const STRINGS = { en: { ...REGISTER_WORDS.en, ...en }, nl: { ...REGISTER_WORDS.nl, ...nl } };
