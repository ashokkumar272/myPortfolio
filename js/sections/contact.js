import { html } from "../lib/html.js";
import { buttonLink, icon, sectionHeading, socialLinks } from "../lib/components.js";

const infoRow = (iconClass, label, content) => html`
  <li class="contact-row">
    <span class="icon-chip">${icon(iconClass)}</span>
    <div>
      <p class="contact-label">${label}</p>
      <p class="contact-value">${content}</p>
    </div>
  </li>
`;

export default function renderContact(section, { person, contact, social }) {
  const { scheduling } = contact;
  return html`
    <div class="container">
      ${sectionHeading(section.heading)}
      <div class="contact-grid">
        <article class="card contact-card" data-reveal>
          <h3>Contact information</h3>
          <ul class="contact-list" role="list">
            ${person.email &&
            infoRow(
              "fa-solid fa-envelope",
              "Email",
              html`<a href="mailto:${person.email}">${person.email}</a>
                <button class="copy-btn" type="button" data-copy="${person.email}" aria-label="Copy email address">
                  ${icon("fa-regular fa-copy")}
                </button>`
            )}
            ${person.location && infoRow("fa-solid fa-location-dot", "Location", person.location)}
          </ul>
          ${socialLinks(social)}
        </article>
        ${scheduling &&
        html`
          <article class="card contact-card contact-card--accent" data-reveal>
            <h3>${scheduling.title}</h3>
            <p>${scheduling.text}</p>
            ${buttonLink({ label: scheduling.label, href: scheduling.url, icon: "fa-solid fa-calendar-days", external: true })}
          </article>
        `}
      </div>
    </div>
  `;
}
