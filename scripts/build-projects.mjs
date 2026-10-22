/**
 * Reconstruit data/projects.json et data/projects-dev.json à partir des
 * fichiers projet (un par projet) : content/projects/designer|dev/<id>.json.
 * L'id est le nom du fichier ; « featured » → recentProjects, sinon allProjects ;
 * tri par « order » puis par nom.
 *
 * Usage : node scripts/build-projects.mjs
 * Lancé automatiquement par GitHub Actions quand un projet change (admin /admin).
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const TARGETS = [
  { dir: "content/projects/designer", out: "data/projects.json" },
  { dir: "content/projects/dev", out: "data/projects-dev.json" },
];

for (const { dir, out } of TARGETS) {
  const projects = readdirSync(join(ROOT, dir))
    .filter((f) => f.endsWith(".json"))
    .map((file) => {
      const data = JSON.parse(readFileSync(join(ROOT, dir, file), "utf8"));
      return { id: file.replace(/\.json$/, ""), ...data };
    })
    .sort(
      (a, b) =>
        (Number(a.order) || 9999) - (Number(b.order) || 9999) ||
        String(a.name).localeCompare(String(b.name))
    );

  // Champs propres à l'admin, absents du format lu par le site
  const clean = ({ featured, order, ...p }) => ({ categoryColor: "blue", status: "completed", ...p });

  const result = {
    recentProjects: projects.filter((p) => p.featured === true).map(clean),
    allProjects: projects.filter((p) => p.featured !== true).map(clean),
  };
  writeFileSync(join(ROOT, out), JSON.stringify(result, null, 2) + "\n", "utf8");
  console.log(`${out} : ${result.recentProjects.length} mis en avant, ${result.allProjects.length} autres`);
}
