/**
 * Tailwind v3 (même version que l'ancien CDN) — génère css/tailwind.css.
 * Relancer `npm run build:css` après avoir ajouté des classes dans le HTML/JS.
 */
module.exports = {
  content: [
    "./index.html",
    "./developer.html",
    "./blog/**/*.html",
    "./js/**/*.js",
    "./data/**/*.json",
    "./content/**/*.json",
  ],
  // Classes construites dynamiquement : text-${project.categoryColor}-400
  safelist: [
    {
      pattern:
        /^text-(blue|green|orange|pink|purple|red|yellow|violet|indigo|teal|cyan|emerald|amber|rose|gray)-400$/,
    },
  ],
};
