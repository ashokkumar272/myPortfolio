import { html, slugify } from "../lib/html.js";
import { icon, sectionHeading, tagList } from "../lib/components.js";

const projectLink = (href, label, iconClass) =>
  href
    ? html`<a class="project-link" href="${href}" target="_blank" rel="noopener noreferrer">${icon(iconClass)} ${label}</a>`
    : null;

const projectCard = ({ title, image, description, tags, category = [], demo, source }) => html`
  <article class="card project-card" data-reveal data-category="${category.map(slugify).join(" ")}">
    <div class="project-media">
      <img src="${image}" alt="Screenshot of ${title}" loading="lazy" decoding="async" width="640" height="360" />
    </div>
    <div class="project-body">
      ${category.length > 0 && html`<p class="project-category">${category.join(" · ")}</p>`}
      <h3>${title}</h3>
      <p>${description}</p>
      ${tagList(tags)}
      <div class="project-links">
        ${projectLink(demo, "Live demo", "fa-solid fa-arrow-up-right-from-square")}
        ${projectLink(source, "Source code", "fa-brands fa-github")}
      </div>
    </div>
  </article>
`;

/** Filter chips are built from every project's `category`, so they stay in sync automatically. */
const filterBar = (projects) => {
  const categories = [...new Set(projects.flatMap((p) => p.category ?? []))];
  if (categories.length < 2) return null;
  return html`
    <div class="filter-bar" role="toolbar" aria-label="Filter projects" data-reveal>
      <button class="chip is-active" type="button" data-filter="all" aria-pressed="true">All</button>
      ${categories.map(
        (c) => html`<button class="chip" type="button" data-filter="${slugify(c)}" aria-pressed="false">${c}</button>`
      )}
    </div>
  `;
};

export default function renderProjects(section, { projects }) {
  return html`
    <div class="container">
      ${sectionHeading(section.heading)}
      ${filterBar(projects)}
      <div class="project-grid" data-project-grid>${projects.map(projectCard)}</div>
    </div>
  `;
}
