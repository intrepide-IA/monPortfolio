// offers.js - Section « Offres » des deux profils.
// Contenu : data/site-content.json → offers.design (page designer) et offers.dev (page développeur).
// La section indique son profil : <div id="offers-section" data-profile="design|dev">.
// « Choisir cette offre » ouvre un e-mail pré-rempli.

(function () {
  let offersData = null;
  let loading = null;

  function esc(s) {
    if (s == null) return "";
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function currentLang() {
    return typeof translationManager !== "undefined" && translationManager.getCurrentLanguage
      ? translationManager.getCurrentLanguage()
      : "fr";
  }

  function load() {
    if (!loading) {
      loading = fetch("/data/site-content.json")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => (offersData = d && d.offers))
        .catch((e) => console.error("Chargement des offres :", e));
    }
    return loading;
  }

  function mailto(email, title, price, lang) {
    const subject = lang === "en" ? `Offer: ${title}` : `Offre : ${title}`;
    const body =
      lang === "en"
        ? `Hello Imdad,\n\nI am interested in the "${title}" offer (${price}).\n\nMy project:\n\nMy deadline:\n\nThank you,\n`
        : `Bonjour Imdad,\n\nJe suis intéressé(e) par l'offre « ${title} » (${price}).\n\nMon projet :\n\nMon délai :\n\nMerci,\n`;
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function render() {
    const root = document.getElementById("offers-section");
    if (!root || !offersData) return;
    const profile = offersData[root.dataset.profile];
    if (!profile) return;

    const lang = currentLang();
    const shared = offersData[lang] || offersData.fr || {};
    const meta = profile[lang] || profile.fr || {};
    const email = (offersData.email || "").trim();
    const accent = root.dataset.profile === "dev" ? "gradient-text-dev" : "gradient-text";

    const cards = (profile.items || [])
      .map((it) => {
        const t = it[lang] || it.fr;
        const price = (it.price && (it.price[lang] || it.price.fr)) || "";
        const hl = !!it.highlight;
        const features = (t.features || [])
          .map(
            (f) =>
              `<li class="flex items-start gap-2"><i class="fas fa-check text-blue-300 mt-1 flex-shrink-0" aria-hidden="true"></i><span>${esc(f)}</span></li>`
          )
          .join("");
        return `
        <article class="feature-panel holographic relative flex flex-col rounded-2xl p-6 sm:p-8 border ${hl ? "border-blue-400/70" : "border-gray-700/50"}">
          ${hl && shared.popular ? `<span class="absolute -top-3 left-6 text-xs font-semibold px-3 py-1 rounded-full bg-blue-500 text-white">${esc(shared.popular)}</span>` : ""}
          <h3 class="text-xl font-bold text-white mb-2">${esc(t.title)}</h3>
          <p class="text-2xl font-bold ${accent} tech-font mb-3">${esc(price)}</p>
          <p class="text-gray-400 text-sm leading-relaxed mb-6">${esc(t.desc)}</p>
          <ul class="text-gray-300 text-sm space-y-2 mb-8 list-none">${features}</ul>
          <a href="${email ? mailto(email, t.title, price, lang) : "#contact"}"
             class="mt-auto inline-flex justify-center items-center gap-2 rounded-full px-6 py-3 font-medium transition-colors ${hl ? "bg-blue-500 hover:bg-blue-400 text-white" : "border border-blue-400 text-blue-300 hover:bg-blue-500/20"}">
            <i class="fas fa-envelope" aria-hidden="true"></i>${esc(shared.cta)}
          </a>
        </article>`;
      })
      .join("");

    root.innerHTML = `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-5xl font-bold mb-4 tech-font">
            <span class="${accent}">${esc(meta.title)}</span>
          </h2>
          <p class="text-xl text-gray-300 max-w-3xl mx-auto">${esc(meta.subtitle)}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">${cards}</div>
        ${shared.note ? `<p class="text-center text-gray-500 text-sm mt-8">${esc(shared.note)}</p>` : ""}
      </div>`;
  }

  window.renderOffers = render;
  document.addEventListener("DOMContentLoaded", () => load().then(render));
})();
