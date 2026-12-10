import { html } from "../lib/html.js";
import { buttonLink, socialLinks } from "../lib/components.js";

export default function renderHero(_section, { person, hero, social }) {
  const resolveHref = (href) => (href === "resume" ? person.resume : href);

  return html`
    <div class="container hero-grid">
      <div class="hero-content">
        ${person.availability &&
        html`<p class="badge"><span class="badge-dot" aria-hidden="true"></span>${person.availability}</p>`}
        <h1>${hero.greeting} <span class="accent">${person.name}</span></h1>
        <p class="hero-role">${person.role}</p>
        <p class="hero-tagline">${hero.tagline}</p>
        <div class="hero-actions">
          ${hero.actions.map((action) => buttonLink({ ...action, href: resolveHref(action.href) }))}
        </div>
        ${socialLinks(social)}
      </div>
      <div class="hero-visual">
        <div class="portrait">
          <img src="${person.photo}" alt="Portrait of ${person.name}" width="420" height="420" fetchpriority="high" />
        </div>
      </div>
    </div>
  `;
}
