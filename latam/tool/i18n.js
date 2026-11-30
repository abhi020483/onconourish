/* ===== OncoNourish LATAM — language + number formatting =====
 * Every user-visible string resolves at render/call time against ONCO.lang,
 * so switching ES ⇄ PT re-renders everything (incl. engine output).
 */
window.ONCO = window.ONCO || {};

ONCO.lang = "es";          // "es" | "pt"
ONCO.locale = "es-MX";     // number formatting follows the selected country

/* T("texto", "texto") — inline bilingual string */
ONCO.T = function (es, pt) { return ONCO.lang === "pt" ? pt : es; };

/* L({es, pt}) — resolve a bilingual object (plain strings pass through) */
ONCO.L = function (o) {
  if (o == null) return "";
  if (typeof o === "string" || typeof o === "number") return String(o);
  return o[ONCO.lang] != null ? o[ONCO.lang] : o.es;
};

/* fmt(1.85, 1) → "1,9" (es-AR / es-CO / pt-BR) or "1.9" (es-MX / es-PE) */
ONCO.fmt = function (n, digits) {
  const d = digits == null ? 1 : digits;
  if (n == null || isNaN(n)) return "—";
  try {
    return new Intl.NumberFormat(ONCO.locale, { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
  } catch (e) { return (+n).toFixed(d); }
};
