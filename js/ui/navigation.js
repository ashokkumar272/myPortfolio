/** Mobile menu, active-link highlighting, header shadow, scroll progress and back-to-top. */

function initMobileMenu() {
  const button = document.querySelector(".menu-btn");
  const nav = document.getElementById("site-nav");
  if (!button || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    setOpen(!nav.classList.contains("is-open"));
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

function initActiveLinks() {
  const links = [...document.querySelectorAll("[data-nav]")];
  const sections = links.map((l) => document.getElementById(l.dataset.nav)).filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          const active = link.dataset.nav === entry.target.id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

function initScrollUi() {
  const header = document.getElementById("site-header");
  const progress = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");

  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    header?.classList.toggle("is-scrolled", y > 8);
    backToTop?.classList.toggle("is-visible", y > 400);
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();

  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0 }));
}

export function initNavigation() {
  initMobileMenu();
  initActiveLinks();
  initScrollUi();
}
