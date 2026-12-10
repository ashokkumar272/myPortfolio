/**
 * Entry point: renders every section from data/profile.js, then wires up interactions.
 * Content changes belong in data/profile.js — not here.
 */
import data from "../data/profile.js";
import { html, mount } from "./lib/html.js";
import { renderers } from "./sections/index.js";
import { renderHeader, renderFooter } from "./sections/layout.js";
import { initTheme } from "./ui/theme.js";
import { initNavigation } from "./ui/navigation.js";
import { initReveal, initProjectFilter, initCopyButtons } from "./ui/interactions.js";

function applyMeta({ meta }) {
  if (!meta) return;
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
}

function renderSections(sections) {
  return sections.map((section) => {
    const render = renderers[section.type];
    if (!render) {
      console.warn(`[portfolio] No renderer for section type "${section.type}" (id: ${section.id})`);
      return null;
    }
    return html`<section id="${section.id}" class="section section--${section.type}">${render(section, data)}</section>`;
  });
}

const visibleSections = data.sections.filter((s) => !s.hidden);
const pageData = { ...data, sections: visibleSections };

applyMeta(pageData);
mount(document.getElementById("site-header"), renderHeader(pageData));
mount(document.getElementById("main"), renderSections(visibleSections));
mount(document.getElementById("site-footer"), renderFooter(pageData));

initTheme();
initNavigation();
initReveal();
initProjectFilter();
initCopyButtons();

// Re-apply a deep link (e.g. /#portfolio) now that the target section exists.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
