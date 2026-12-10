import { html } from "../lib/html.js";
import { icon, sectionHeading, tagList } from "../lib/components.js";

const skillCard = ({ group, icon: iconClass, items }) => html`
  <article class="card skill-card" data-reveal>
    <header class="skill-card-header">
      <span class="icon-chip">${icon(iconClass)}</span>
      <h4>${group}</h4>
    </header>
    ${tagList(items)}
  </article>
`;

export default function renderAbout(section, { about, skills }) {
  return html`
    <div class="container">
      ${sectionHeading(section.heading)}
      <div class="about-text" data-reveal>
        ${about.paragraphs.map((p) => html`<p>${p}</p>`)}
      </div>
      ${skills.length > 0 &&
      html`
        <h3 class="subheading">Technical skills</h3>
        <div class="skill-grid">${skills.map(skillCard)}</div>
      `}
    </div>
  `;
}
