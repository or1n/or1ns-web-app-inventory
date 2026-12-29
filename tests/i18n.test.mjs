// Page strings: every key in EN and NL with the same placeholders and plural shape, no unused keys,
// and no new hard-coded English text in the templates (tests/i18n-allowlist.json lists the legacy fragments and may only shrink).
import test from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { checkApp, listSources } from "../../../shared/js/i18n-check.mjs";
import { STRINGS } from "../js/i18n-strings.mjs";
import { missingHtml, missingPhrases } from "../../../shared/js/i18n-phrases-check.mjs";
import { compilePhrases } from "../../../shared/js/i18n-phrases.mjs";
import { PHRASES } from "../js/i18n-phrases.mjs";
import { readFileSync, readdirSync } from "node:fs";

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
test("EN and NL dictionaries agree, no unused keys, no new hard-coded English", () => {
  const problems = checkApp({ strings: STRINGS, dir: at("../js"), allowlistFile: at("./i18n-allowlist.json"), sinks: ["toast", "status"], skip: ["demo.mjs", "seed.mjs"], subdirs: ["ui", "core"] });
  assert.deepEqual(problems, []);
});

const sources = (dir) => readdirSync(at(dir), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? sources(`${dir}/${e.name}`) : e.name.endsWith(".mjs") && !/^i18n|demo|seed/.test(e.name) ? [at(`${dir}/${e.name}`)] : []);
const RULES = ["brands", "curated", "drivers", "families", "folder-groups", "folders", "system-items", "twins"].map((n) => ({ file: at(`../rules/${n}.json`), keys: ["what", "why", "remove", "description", "steps", "enter", "flash", "off", "merge", "data"] }));
test("every text a person can read (code, server messages, advice in rules/) has Dutch", () => {
  const known = [...Object.keys(PHRASES), ...Object.values(STRINGS.en).filter((v) => typeof v === "string")];
  const ignore = JSON.parse(readFileSync(at("./i18n-ignore.json"), "utf8"));
  assert.deepEqual(missingPhrases({ files: [...sources("../js"), ...sources("../server")], data: RULES, known, ignore }), [], "add Dutch in js/i18n-phrases-*.mjs (not interface text: tests/i18n-ignore.json)");
});
test("every text of the static page has Dutch", () => {
  const known = [...Object.keys(PHRASES), ...Object.values(STRINGS.en).filter((v) => typeof v === "string")];
  const ignore = JSON.parse(readFileSync(at("./i18n-ignore.json"), "utf8"));
  assert.deepEqual(missingHtml({ files: [at("../index.html")], known, ignore }), [], "add data-i18n or a phrase");
});
test("phrases keep their changing parts", () => {
  for (const [en, nl] of Object.entries(PHRASES)) assert.ok((nl.match(/\{\d*\}/g) ?? []).length <= (en.match(/\{\}/g) ?? []).length, en);
  const p = compilePhrases(PHRASES);
  assert.equal(p.translate("3 days ago"), "3 dagen geleden");
});
