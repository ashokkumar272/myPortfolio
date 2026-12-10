/**
 * Section registry: maps a section `type` (from data/profile.js) to its renderer.
 * To add a new kind of section: create js/sections/<name>.js exporting a
 * default `render(section, data)` function, then register it here.
 */
import hero from "./hero.js";
import about from "./about.js";
import experience from "./experience.js";
import projects from "./projects.js";
import contact from "./contact.js";

export const renderers = { hero, about, experience, projects, contact };
