/*
 * Uriesmooth Hub — product registry
 * ---------------------------------
 * This is the single source of truth for the hub page.
 * To add an app, copy one block and edit the fields.
 *
 *   name        Display name
 *   slug        Short identifier (used for anchors)
 *   description One sentence, plain language
 *   status      "live" | "development" | "planned"
 *   url         Full URL, or null if there is nothing to visit yet
 *   category    Optional grouping label
 *
 * Only list apps that genuinely exist. A hub that overstates its
 * contents is worse than a short one.
 */

const APPS = [
  {
    name: "AstraAI",
    slug: "astraai",
    description: "An AI assistant platform for research, drafting and analysis, built to run on edge infrastructure.",
    status: "development",
    url: null,
    category: "AI"
  },
  {
    name: "Astra Jobs",
    slug: "astra-jobs",
    description: "A background job processing service for reliable, queued task execution across distributed workloads.",
    status: "development",
    url: null,
    category: "Infrastructure"
  },
  {
    name: "Uriesmooth Group Platform",
    slug: "platform",
    description: "The company site and product index — the page you are reading.",
    status: "live",
    url: "/",
    category: "Web"
  }
];

/* ------------------------------------------------------------------ */
/* Rendering — no need to edit below this line                        */
/* ------------------------------------------------------------------ */

const STATUS_LABEL = {
  live: "Live",
  development: "In development",
  planned: "Planned"
};

function renderApps(filter) {
  const grid = document.getElementById("app-grid");
  const empty = document.getElementById("app-empty");
  if (!grid) return;

  const list = filter && filter !== "all"
    ? APPS.filter(a => a.status === filter)
    : APPS;

  grid.innerHTML = "";

  if (list.length === 0) {
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  for (const app of list) {
    const card = document.createElement("article");
    card.className = "card app-card";
    card.id = app.slug;

    const head = document.createElement("div");
    head.className = "card-head";

    const title = document.createElement("h3");
    title.textContent = app.name;
    head.appendChild(title);

    const badge = document.createElement("span");
    badge.className = "badge badge-" + (app.status === "live" ? "live" : "dev");
    badge.textContent = STATUS_LABEL[app.status] || app.status;
    head.appendChild(badge);

    const desc = document.createElement("p");
    desc.textContent = app.description;

    card.appendChild(head);
    card.appendChild(desc);

    if (app.category) {
      const cat = document.createElement("p");
      cat.className = "app-category";
      cat.textContent = app.category;
      card.appendChild(cat);
    }

    if (app.url) {
      const link = document.createElement("a");
      link.className = "app-link";
      link.href = app.url;
      link.textContent = "Open \u2192";
      card.appendChild(link);
    } else {
      const soon = document.createElement("span");
      soon.className = "app-link app-link-muted";
      soon.textContent = "Not yet available";
      card.appendChild(soon);
    }

    grid.appendChild(card);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const chips = document.querySelectorAll("[data-filter]");
  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      renderApps(chip.dataset.filter);
    });
  });
  renderApps("all");
});
