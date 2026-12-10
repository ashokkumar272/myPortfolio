/**
 * Small reusable UI pieces shared across sections.
 * Each returns a SafeHtml template (see html.js).
 */
import { html } from "./html.js";

export const icon = (className) => (className ? html`<i class="${className}" aria-hidden="true"></i>` : null);

const externalAttrs = (external) => (external ? html` target="_blank" rel="noopener noreferrer"` : null);

/** Button-styled link. variant: "primary" | "outline" | "ghost" */
export const buttonLink = ({ label, href, icon: iconClass, variant = "primary", external = false }) => html`
  <a class="btn btn-${variant}" href="${href}"${externalAttrs(external)}>
    ${icon(iconClass)}<span>${label}</span>
  </a>
`;

/** Section heading: eyebrow, title with an accented word, optional intro. */
export const sectionHeading = (heading) => {
  if (!heading) return null;
  const { eyebrow, title, highlight, intro } = heading;
  return html`
    <header class="section-heading" data-reveal>
      ${eyebrow && html`<p class="eyebrow">${eyebrow}</p>`}
      <h2>${title} ${highlight && html`<span class="accent">${highlight}</span>`}</h2>
      ${intro && html`<p class="section-intro">${intro}</p>`}
    </header>
  `;
};

export const socialLinks = (social = [], className = "social-links") => html`
  <ul class="${className}" role="list">
    ${social.map(
      ({ label, url, icon: iconClass }) => html`
        <li>
          <a class="social-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}">
            ${icon(iconClass)}
          </a>
        </li>
      `
    )}
  </ul>
`;

export const tagList = (tags = [], className = "tag-list") =>
  tags.length ? html`<ul class="${className}" role="list">${tags.map((t) => html`<li class="tag">${t}</li>`)}</ul>` : null;
