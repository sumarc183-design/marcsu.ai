// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
if (navToggle && navLinks) {
  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  };
  navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      setMenu(false);
      navToggle.focus();
    }
  });
  // Le panneau recouvre la page : on le ferme si le focus en sort
  document.addEventListener("focusin", (event) => {
    if (!navLinks.classList.contains("open")) return;
    if (!navLinks.contains(event.target) && event.target !== navToggle) setMenu(false);
  });
}

// Portfolio filter (only present on portfolio.html)
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const projectCards = document.querySelectorAll("[data-category]");
if (filterButtons.length) {
  const status = document.getElementById("filter-status");
  const applyFilter = (filter) => {
    let shown = 0;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.hidden = !match;
      if (match) shown += 1;
    });
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    if (status) {
      status.textContent = shown
        ? `${shown} projet${shown > 1 ? "s" : ""} affiché${shown > 1 ? "s" : ""}.`
        : "Aucun projet ne correspond à ce filtre.";
    }
    history.replaceState(null, "", filter === "all" ? location.pathname : `#${filter}`);
  };
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
  });
  const fromHash = location.hash.slice(1);
  if (fromHash && filterButtons.some((btn) => btn.dataset.filter === fromHash)) applyFilter(fromHash);
}

// Scroll reveal : les elements deja marques "in" sont visibles d'emblee
const revealEls = document.querySelectorAll(".reveal:not(.in)");
if (revealEls.length) {
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        obs.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
