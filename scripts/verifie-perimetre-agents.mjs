#!/usr/bin/env node

/**
 * Vérifie que chaque agent n'a modifié que les chemins de son périmètre
 * (AGENTS.md § Périmètre fichiers des agents de projet).
 *
 * Les périmètres sont déclarés dans agents/perimetres.json, tenu par les coordinateurs.
 * Le contrôle porte sur les chemins modifiés, pas sur le contenu des diffs : un CHANGELOG.md
 * autorisé n'est pas vérifié « en ajout ». Les auteurs sont ceux de git log.
 *
 * Pourquoi : la plupart des outils d'agents n'offrent pas de restriction par dossier, et
 * plusieurs agents tournent souvent sous le même compte. La règle est donc écrite dans le
 * dossier du projet et vérifiée ici, sur l'historique git.
 *
 * Usage :
 *   node scripts/verifie-perimetre-agents.mjs            (30 derniers jours)
 *   node scripts/verifie-perimetre-agents.mjs --jours 7
 *   node scripts/verifie-perimetre-agents.mjs --tout     (tout l'historique)
 *
 * Sortie : une ligne par écart. Code de sortie 1 s'il y a au moins un écart.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(fs.readFileSync(path.join(root, "agents", "perimetres.json"), "utf8"));
// Les entrées marquées « _exemple » sont des modèles, pas des agents.
const perimetres = (config.perimetres ?? []).filter((entree) => !entree._exemple);

if (perimetres.length === 0) {
  console.log("Aucun périmètre déclaré dans agents/perimetres.json : rien n'a été contrôlé.");
  process.exit(0);
}

const args = process.argv.slice(2);
const tout = args.includes("--tout");
const iJours = args.indexOf("--jours");
const jours = iJours >= 0 ? Number(args[iJours + 1]) : 30;
const periode = tout ? [] : [`--since=${jours} days ago`];

const git = (a) => execFileSync("git", a, { cwd: root, encoding: "utf8" });

let ecarts = 0;
let commitsVus = 0;

for (const { auteur, prefixes = [], fichiers = [], fichiersAvant = {}, prefixesAvant = {}, depuis: debut } of perimetres) {
  const log = git([
    "log",
    "--fixed-strings", // les noms d'auteur contiennent des crochets : pas d'expression régulière
    `--author=${auteur}`,
    ...periode,
    "--name-only",
    "--pretty=format:@@%h|%ad|%s",
    "--date=short",
  ]);

  let courant = null;
  for (const brute of log.split("\n")) {
    const ligne = brute.trim();
    if (!ligne) continue;
    if (ligne.startsWith("@@")) {
      const [sha, date, sujet] = ligne.slice(2).split("|");
      // Un commit antérieur au début du contrôle de cet auteur est ignoré, fichiers compris.
      courant = debut && date < debut ? null : { sha, date, sujet };
      if (courant) commitsVus++;
      continue;
    }
    if (!courant) continue;
    const autorise =
      prefixes.some((p) => ligne.startsWith(p)) ||
      fichiers.includes(ligne) ||
      Object.entries(fichiersAvant).some(([limite, liste]) => courant.date < limite && liste.includes(ligne)) ||
      Object.entries(prefixesAvant).some(([limite, liste]) => courant.date < limite && liste.some((p) => ligne.startsWith(p)));
    if (!autorise) {
      ecarts++;
      console.log(`HORS PÉRIMÈTRE  ${auteur}  ${courant.sha} (${courant.date})  ${ligne}`);
    }
  }
}

const surPeriode = tout ? "" : ` sur ${jours} jours`;
if (commitsVus === 0) {
  console.log(`Aucun commit d'agent déclaré${surPeriode} : rien n'a été contrôlé.`);
  process.exit(0);
}
if (ecarts === 0) {
  console.log(`Périmètre respecté : ${commitsVus} commit(s) vérifié(s)${surPeriode}.`);
  process.exit(0);
}
console.log(`\n${ecarts} fichier(s) hors périmètre sur ${commitsVus} commit(s).`);
process.exit(1);
