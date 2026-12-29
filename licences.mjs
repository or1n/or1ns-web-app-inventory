// Licences and subscriptions: App Inventory as a business uses it. Mounted by a suite that wants no PC scan; its data is the suite's own
// (app-inventory/licences.json) and nothing of the scanning server is loaded.
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { appData } from "../../shared/node/instance.mjs";
import { createRegister, registerHandler } from "../../shared/node/register.mjs";
import { FIELDS, demoLicences, licencesView } from "./server/licences-view.mjs";

export const register = createRegister({ dir: appData("app-inventory"), name: "licences", fields: FIELDS, demo: demoLicences });
export const handler = registerHandler({ header: "x-app-inventory-app", root: resolve(fileURLToPath(new URL(".", import.meta.url))), page: "licences", register, view: licencesView });
