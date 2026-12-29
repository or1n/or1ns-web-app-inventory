// App Inventory in English and Dutch on the shared i18n module (shared/js/i18n-app.mjs); the language is the suite's (<html lang>, set before first paint).
// Importing this file translates the static markup (data-i18n) once and starts the phrase pass over everything drawn later; a language switch in the suite bar reloads the page.
import { appI18n, applyStatic, startDomTranslation, watchLang } from '../../../shared/js/i18n-app.mjs';
import { compilePhrases } from '../../../shared/js/i18n-phrases.mjs';
import { PHRASES } from './i18n-phrases.mjs';
import { STRINGS } from './i18n-strings.mjs';

export const { t, i18n, locale, words } = appI18n(STRINGS);
const phrases = compilePhrases(PHRASES);
/** A phrase in the chosen language, for text that does not pass through the page (an export file). */
export const tx = (s) => (globalThis.document?.documentElement?.lang === 'nl' ? phrases.translate(s) ?? words[s] ?? s : s);
if (globalThis.document) {
  applyStatic(t); watchLang();
  if (document.documentElement?.lang === 'nl') startDomTranslation({ words: { ...phrases.words, ...words }, patterns: phrases.patterns, sentences: true });
}
