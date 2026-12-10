/**
 * Tiny, dependency-free templating.
 *
 *   html`<p>${userText}</p>`   → interpolated values are HTML-escaped
 *   html`<ul>${items.map(i => html`<li>${i}</li>`)}</ul>`   → arrays are joined
 *   null / undefined / false   → render nothing (handy for optional fields)
 *
 * Calling html`` returns a SafeHtml object; nested templates are not re-escaped.
 */

class SafeHtml {
  constructor(value) {
    this.value = value;
  }
  toString() {
    return this.value;
  }
}

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (ch) => ESCAPES[ch]);

function serialize(value) {
  if (value == null || value === false) return "";
  if (Array.isArray(value)) return value.map(serialize).join("");
  if (value instanceof SafeHtml) return value.value;
  return escapeHtml(value);
}

export function html(strings, ...values) {
  let out = strings[0];
  values.forEach((value, i) => {
    out += serialize(value) + strings[i + 1];
  });
  return new SafeHtml(out);
}

/** Render a template into a DOM element. */
export function mount(element, template) {
  if (element) element.innerHTML = serialize(template);
}

/** Turn arbitrary text into a URL/DOM-safe slug ("Full stack" → "full-stack"). */
export const slugify = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
