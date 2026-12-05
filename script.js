const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const scrollProgress = document.getElementById("scroll-progress");
const backToTop = document.getElementById("back-to-top");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const mobileNavDropdown = document.getElementById("mobile-nav-dropdown");

if (mobileMenuBtn && mobileNavDropdown) {
  mobileMenuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    mobileNavDropdown.classList.toggle("is-open");
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = mobileNavDropdown.contains(event.target);
    const clickedMenuButton = mobileMenuBtn.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {
      mobileNavDropdown.classList.remove("is-open");
    }
  });

  mobileNavDropdown.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNavDropdown.classList.remove("is-open");
    });
  });
}

function updateScrollUi() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  if (scrollProgress && maxScroll > 0) {
    scrollProgress.style.width = `${(scrollTop / maxScroll) * 100}%`;
  }

  if (backToTop) {
    backToTop.classList.toggle("visible", scrollTop > 340);
  }
}

window.addEventListener("scroll", updateScrollUi, { passive: true });
updateScrollUi();

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetSelector = anchor.getAttribute("href");
    const targetElement = targetSelector ? document.querySelector(targetSelector) : null;

    if (!targetElement) {
      return;
    }

    event.preventDefault();
    targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

if (sections.length && navLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const currentId = entry.target.getAttribute("id");

        navLinks.forEach((link) => {
          const linkTarget = link.getAttribute("href")?.replace("#", "");
          link.classList.toggle("active", linkTarget === currentId);
        });
      });
    },
    {
      rootMargin: "-30% 0px -55% 0px",
      threshold: 0.1,
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

if (!prefersReducedMotion) {
  const revealTargets = document.querySelectorAll(
    ".about-section h2, .about-text, .skill-group-card, .experience-item, .projects-section .section-header, .project-item, .contact-section .section-header, .contact-card"
  );

  revealTargets.forEach((element) => {
    element.classList.add("reveal");
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -6% 0px",
    }
  );

  revealTargets.forEach((element) => revealObserver.observe(element));
}
