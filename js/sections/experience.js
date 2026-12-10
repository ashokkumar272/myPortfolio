import { html } from "../lib/html.js";
import { icon, sectionHeading } from "../lib/components.js";

const timelineItem = ({ role, org, period, description, current }) => html`
  <li class="timeline-item${current ? " is-current" : ""}" data-reveal>
    <p class="timeline-period">${period}${current && html` <span class="pill">Current</span>`}</p>
    <h4>${role} ${org && html`<span class="timeline-org">· ${org}</span>`}</h4>
    ${description && html`<p>${description}</p>`}
  </li>
`;

const timeline = (title, iconClass, items = []) =>
  items.length
    ? html`
        <div class="timeline-group">
          <h3 class="subheading">${icon(iconClass)} ${title}</h3>
          <ol class="timeline" role="list">${items.map(timelineItem)}</ol>
        </div>
      `
    : null;

export default function renderExperience(section, { experience, education }) {
  return html`
    <div class="container">
      ${sectionHeading(section.heading)}
      <div class="timeline-columns">
        ${timeline("Work", "fa-solid fa-briefcase", experience)}
        ${timeline("Education", "fa-solid fa-graduation-cap", education)}
      </div>
    </div>
  `;
}
