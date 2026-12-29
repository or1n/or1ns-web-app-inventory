// Every phrase file in one map (see shared/js/i18n-phrases.mjs).
import { PHRASES as A } from "./i18n-phrases-a.mjs";
import { PHRASES as B } from "./i18n-phrases-b.mjs";
import { PHRASES as C } from "./i18n-phrases-c.mjs";
import { PHRASES as DATA } from "./i18n-phrases-data.mjs";

export const PHRASES = { ...A, ...B, ...C, ...DATA };
