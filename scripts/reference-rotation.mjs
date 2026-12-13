#!/usr/bin/env node

/**
 * Classe les documents de référence par ancienneté de relecture (AGENTS.md § Marqueur de fraîcheur).
 *
 * Usage : node scripts/reference-rotation.mjs [--limit 3]
 *
 * Lit le marqueur « 🕓 Relu le JJ/MM/AAAA » en tête de chaque fichier. Un fichier jamais relu
 * (marqueur sans date de relecture) ou sans marqueur sort en premier.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// Seule une relecture date un fichier ; une date de création seule ne compte pas.
const markerPattern = /^.*🕓.*$/m;
const reviewPattern = /(Relu|relu|relecture|Vérifié)[^\n]*?(\d{2})\/(\d{2})\/(\d{4})/;

// Uniquement les fichiers suivis par git : la rotation porte sur le dépôt, pas sur le disque.
const tracked = new Set(
  execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" })
    .split("\0").filter(Boolean).map((relative) => path.join(root, relative)),
);

// Les archives et les dossiers modèles (nom commençant par « _modele » ou « _exemple ») sont exclus.
const excluded = (name) => name === "archive" || name.startsWith("_modele") || name.startsWith("_exemple");

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return excluded(entry.name) ? [] : walk(target);
    return entry.isFile() && !excluded(entry.name) ? [target] : [];
  });
}

const relativeOf = (file) => path.relative(root, file).replaceAll("\\", "/");

const explicit = ["AGENTS.md", "README.md", "MEMORY.md", "USER.md"].map((relative) => path.join(root, relative));
const guides = walk(path.join(root, "_guides")).filter((file) => file.endsWith(".md"));
const notes = walk(path.join(root, "notes")).filter((file) => file.endsWith(".md"));
// Registre et dossiers des coordinateurs : agents/REGISTRE.md, agents/<outil>/*.md.
const agentReferences = walk(path.join(root, "agents")).filter((file) => file.endsWith(".md"));
// Conventions des projets, puis AGENTS.md, README.md, fiches de rôle et memory/ de chaque projet.
const projects = walk(path.join(root, "projects")).filter((file) => {
  const relative = relativeOf(file);
  return relative === "projects/AGENTS.md"
    || /^projects\/[^/]+\/[^/]+\/(AGENTS|README)\.md$/.test(relative)
    || /^projects\/[^/]+\/[^/]+\/(roles|memory)\/[^/]+\.md$/.test(relative);
});

const candidates = [...new Set([...explicit, ...guides, ...notes, ...agentReferences, ...projects])]
  .filter((file) => tracked.has(file));

const rows = candidates.map((file) => {
  const marker = fs.readFileSync(file, "utf8").match(markerPattern)?.[0] ?? "";
  const match = marker.match(reviewPattern);
  const timestamp = match ? Date.UTC(Number(match[4]), Number(match[3]) - 1, Number(match[2])) : null;
  return { file, timestamp, marked: marker !== "" };
});

rows.sort((a, b) => {
  if (a.timestamp === null && b.timestamp !== null) return -1;
  if (a.timestamp !== null && b.timestamp === null) return 1;
  return (a.timestamp ?? 0) - (b.timestamp ?? 0) || relativeOf(a.file).localeCompare(relativeOf(b.file), "fr");
});

const limitIndex = process.argv.indexOf("--limit");
const requested = limitIndex >= 0 ? Number(process.argv[limitIndex + 1]) : 10;
const limit = Number.isInteger(requested) && requested > 0 ? requested : 10;

for (const { file, timestamp, marked } of rows.slice(0, limit)) {
  const label = timestamp !== null
    ? new Date(timestamp).toISOString().slice(0, 10)
    : marked ? "JAMAIS RELU" : "NON DATÉ   ";
  console.log(`${label}  ${relativeOf(file)}`);
}
