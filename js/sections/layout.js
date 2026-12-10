/** Site chrome: header (nav) and footer. Both are generated from `sections` and `person`. */
import { html } from "../lib/html.js";
import { icon, socialLinks } from "../lib/components.js";

const navLinks = (sections) =>
  sections
    .filter((s) => s.nav)
    .map((s) => html`<li><a class="nav-link" href="#${s.id}" data-nav="${s.id}">${s.nav}</a></li>`);

export function renderHeader({ person, sections }) {
  return html`
    <div class="container header-bar">
      <a class="logo" href="#${sections[0]?.id ?? ""}" aria-label="${person.name}, back to top">${person.logo}</a>
      <nav class="site-nav" id="site-nav" aria-label="Main">
        <ul role="list">${navLinks(sections)}</ul>
      </nav>
      <div class="header-actions">
        <button class="icon-btn" type="button" data-theme-toggle aria-label="Toggle dark mode">
          ${icon("fa-solid fa-moon theme-icon-dark")}${icon("fa-solid fa-sun theme-icon-light")}
        </button>
        <a class="btn btn-primary btn-sm header-cta" href="#contact">Let's talk</a>
        <button class="icon-btn menu-btn" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">
          ${icon("fa-solid fa-bars")}
        </button>
      </div>
    </div>
  `;
}

export function renderFooter({ person, social }) {
  return html`
    <div class="container footer-bar">
      <p>© ${new Date().getFullYear()} ${person.name}. Built with plain HTML, CSS and JavaScript.</p>
      ${socialLinks(social, "social-links social-links--compact")}
    </div>
  `;
}
