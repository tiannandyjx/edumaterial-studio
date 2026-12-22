// Hero unified showcase tabs
const heroTabs = document.querySelectorAll("[data-hero-tab]");
const heroPanes = document.querySelectorAll("[data-hero-pane]");
heroTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-hero-tab");
    heroTabs.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    heroPanes.forEach((p) => {
      p.classList.toggle("is-active", p.getAttribute("data-hero-pane") === target);
    });
  });
});

// Sandbox 1: A4 Handout edition & brand toggle
const editionBtns = document.querySelectorAll("[data-edition]");
const sandboxA4 = document.getElementById("sandboxA4");
const sa4Stamp = document.getElementById("sa4Stamp");
const sandboxBrandToggle = document.getElementById("sandboxBrandToggle");
editionBtns.forEach((btn) => {
  if (!(btn instanceof HTMLButtonElement)) return;
  btn.addEventListener("click", () => {
    const edition = btn.getAttribute("data-edition") || "teacher";
    editionBtns.forEach((b) => {
      if (b instanceof HTMLButtonElement) {
        b.classList.toggle("is-active", b === btn);
      }
    });
    if (sandboxA4) sandboxA4.setAttribute("data-edition", edition);
    if (sa4Stamp) sa4Stamp.textContent = edition === "teacher" ? "教师解析版" : "学生练习版";
  });
});
if (sandboxBrandToggle instanceof HTMLInputElement && sandboxA4) {
  sandboxBrandToggle.addEventListener("change", () => {
    sandboxA4.setAttribute("data-brand", sandboxBrandToggle.checked ? "on" : "off");
  });
}

// Sandbox 2: Card theme switcher (single rich portrait 3:4 card)
const themeBtns = document.querySelectorAll("[data-card-theme]");
const sandboxCard = document.getElementById("sandboxCard");

themeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const theme = btn.getAttribute("data-card-theme") || "sketch";
    themeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    if (sandboxCard) {
      sandboxCard.className = `sandbox-card-preview theme-${theme}`;
    }
  });
});

// Sandbox 3: Trace filter & collapsible nodes
const traceFilterBtns = document.querySelectorAll("[data-trace-filter]");
const traceNodes = document.querySelectorAll("#traceTree .trace-node");
traceFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-trace-filter") || "all";
    traceFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    traceNodes.forEach((node) => {
      if (!(node instanceof HTMLElement)) return;
      if (filter === "all") {
        node.hidden = false;
        return;
      }
      const group = node.getAttribute("data-trace-group");
      const hasMatchingChild = Boolean(
        node.querySelector(`.trace-children .trace-node[data-trace-group="${filter}"]`),
      );
      node.hidden = group !== filter && !hasMatchingChild;
    });
  });
});

// Sandbox 3: Collapsible trace nodes
document.querySelectorAll(".trace-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    const caret = toggle.querySelector(".t-caret");
    if (caret) caret.textContent = expanded ? "▸" : "▾";
    const detail = toggle.nextElementSibling;
    if (detail instanceof HTMLElement) {
      detail.hidden = expanded;
    }
  });
});

// Smooth scroll-in reveals
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
