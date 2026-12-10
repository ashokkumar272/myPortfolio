# Ashok Kumar portfolio

Static, build-free portfolio hosted on GitHub Pages at [ashok-kumar.me](https://ashok-kumar.me).

## Updating content

**All content lives in [`data/profile.js`](data/profile.js).** You shouldn't need to touch HTML, CSS or JS to update the profile.

| To… | Do this in `data/profile.js` |
| --- | --- |
| Add a project | Add an object to `projects` (put the screenshot in `assets/`). Filter chips update automatically from `category`. |
| Add a job or degree | Add an entry to `experience` or `education`. Set `current: true` to highlight it. |
| Add a skill or skill group | Edit `skills`. Icons are [Font Awesome 6](https://fontawesome.com/icons) class names. |
| Change bio, role, email, photo or resume | Edit `person`, `hero` and `about`. |
| Add a social link | Add to `social` — it appears in the hero, contact card and footer. |
| Reorder, rename or hide a section | Edit `sections` (order = page and nav order; `hidden: true` hides it). |
| Hide an optional field | Set it to `null` (for example `person.availability` or a project's `demo`). |

Colors, fonts and spacing live in [`css/tokens.css`](css/tokens.css) (light and dark themes).

## Running locally

The site uses ES modules, so open it through a local server rather than double-clicking `index.html`:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Structure

```
index.html            Page shell (head, meta tags, empty mount points)
data/profile.js       ← All portfolio content
css/
  tokens.css          Design tokens: colors (light/dark), fonts, spacing
  base.css            Reset, typography, layout primitives, reveal animation
  components.css      Buttons, cards, tags, header, footer
  sections.css        Per-section layout (hero, about, timeline, projects, contact)
js/
  main.js             Entry point: renders sections, then starts interactions
  lib/html.js         Tiny escaping template helper (html`...`)
  lib/components.js   Shared UI pieces (button, heading, tags, social links)
  sections/           One renderer per section type + index.js registry
  ui/                 Behaviors: theme toggle, navigation, reveal, filter, copy
```

### Adding a new kind of section

1. Create `js/sections/<name>.js` exporting `default function (section, data) { return html\`...\` }`.
2. Register it in `js/sections/index.js`.
3. Add `{ id, type: "<name>", nav, heading }` to `sections` in `data/profile.js` (plus any data it needs).
