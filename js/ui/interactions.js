/** Scroll-reveal animations, project filtering and copy-to-clipboard. */

export function initReveal() {
  const targets = document.querySelectorAll("[data-reveal]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("can-reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
  );
  targets.forEach((el) => observer.observe(el));
}

export function initProjectFilter() {
  const bar = document.querySelector(".filter-bar");
  const grid = document.querySelector("[data-project-grid]");
  if (!bar || !grid) return;

  bar.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-filter]");
    if (!chip) return;
    const filter = chip.dataset.filter;

    bar.querySelectorAll("[data-filter]").forEach((c) => {
      const active = c === chip;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-pressed", String(active));
    });

    grid.querySelectorAll("[data-category]").forEach((card) => {
      const match = filter === "all" || card.dataset.category.split(" ").includes(filter);
      card.hidden = !match;
      if (match) card.classList.add("is-visible");
    });
  });
}

export function initCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.classList.add("is-copied");
        button.setAttribute("aria-label", "Copied");
        setTimeout(() => {
          button.classList.remove("is-copied");
          button.setAttribute("aria-label", "Copy email address");
        }, 1600);
      } catch {
        /* clipboard blocked — the mailto link next to it still works */
      }
    });
  });
}
