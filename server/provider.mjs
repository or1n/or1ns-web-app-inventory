// What the Personal hub may read from this app (docs: personal/hub/README.md): counts and dates only, never names, titles or amounts.
// Read only. `folder` is one profile's data folder; null when there is nothing there. App Inventory: how many programs the latest scan of one machine found. `folder` is the app's data folder.
import { join } from "node:path";
import { readdir } from "node:fs/promises";
import { readJsonFile } from "../../../shared/node/files.mjs";

export async function overview(folder, _today, profile) {
  const dir = join(folder, "profiles");
  const names = (await readdir(dir).catch((e) => { if (e.code === "ENOENT") return []; throw e; })).filter((f) => f.endsWith(".json")).sort();
  const name = profile ? names.find((f) => f === `${profile}.json`) : names[0];
  const scan = name && await readJsonFile(join(dir, name), null, { damaged: "fallback" });
  if (!scan) return null;
  return { counts: [{ key: "programs", n: (scan.registry || []).length + (scan.store || []).length }], due: [] };
}
