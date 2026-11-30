// pagination.js - Pagination de la section « Mes projets » (profils designer et développeur)

const PROJECTS_PER_PAGE = 9;

/**
 * Affiche la barre de pagination juste après `container`.
 * Ne rend rien s'il n'y a qu'une page.
 * @param {{container: HTMLElement, total: number, page: number, lang: string, onChange: (page:number)=>void}} opts
 */
function renderProjectsPagination({ container, total, page, lang, onChange }) {
  const navId = `${container.id}-pagination`;
  let nav = document.getElementById(navId);
  const pages = Math.ceil(total / PROJECTS_PER_PAGE);

  if (pages <= 1) {
    nav?.remove();
    return;
  }
  if (!nav) {
    nav = document.createElement("nav");
    nav.id = navId;
    nav.className = "flex flex-wrap items-center justify-center gap-2 mt-12";
    container.insertAdjacentElement("afterend", nav);
    nav.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-page]");
      if (!btn || btn.disabled) return;
      nav._onChange(Number(btn.dataset.page));
    });
  }
  nav._onChange = onChange;

  const en = lang === "en";
  nav.setAttribute("aria-label", en ? "Projects pagination" : "Pagination des projets");
  const base =
    "min-w-[2.5rem] h-10 px-3 rounded-full border text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed";
  const idle = "border-gray-600 text-gray-300 hover:border-blue-400 hover:text-white";
  const active = "border-blue-400 bg-blue-500/20 text-white";

  const numbers = Array.from({ length: pages }, (_, i) => i + 1)
    .map(
      (n) =>
        `<button type="button" data-page="${n}" class="${base} ${n === page ? active : idle}" ${
          n === page ? 'aria-current="page"' : ""
        } aria-label="${en ? "Page" : "Page"} ${n}">${n}</button>`
    )
    .join("");

  nav.innerHTML = `
    <button type="button" data-page="${page - 1}" class="${base} ${idle}" ${page === 1 ? "disabled" : ""}>
      <i class="fas fa-chevron-left mr-1" aria-hidden="true"></i>${en ? "Previous" : "Précédent"}
    </button>
    ${numbers}
    <button type="button" data-page="${page + 1}" class="${base} ${idle}" ${page === pages ? "disabled" : ""}>
      ${en ? "Next" : "Suivant"}<i class="fas fa-chevron-right ml-1" aria-hidden="true"></i>
    </button>`;
}

/** Renvoie les projets de la page demandée (page bornée entre 1 et le nombre de pages). */
function paginateProjects(list, page) {
  const pages = Math.max(1, Math.ceil(list.length / PROJECTS_PER_PAGE));
  const current = Math.min(Math.max(1, page || 1), pages);
  const start = (current - 1) * PROJECTS_PER_PAGE;
  return { current, items: list.slice(start, start + PROJECTS_PER_PAGE) };
}
