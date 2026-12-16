# Notes de version — agentic-workspace-fr

> Le journal **du modèle**. Ce qui change dans ton propre workspace va dans `CHANGELOG.md`, pas ici.
>
> Numérotation `MAJEURE.MINEURE.CORRECTIF` :
> - **correctif** : formulation, coquille, précision, sans changement de règle ;
> - **mineure** : une règle, un guide, un module ou un modèle ajouté ou modifié ;
> - **majeure** : la structure change (dossiers ou fichiers déplacés, renommés, supprimés) ; la note donne la marche à suivre.
>
> Pour reprendre une nouvelle version dans un workspace existant : `_guides/01-premier-demarrage.md` § Mettre à jour depuis une nouvelle version du modèle.

## 0.1.1 — 16/12/2026

Correctif, sans changement de règle.

- **README** (`README.md`, `README.en.md`) : exemples d'outils pour « un coordinateur par outil ».

## 0.1.0 — 13/12/2026

Première version publique.

- **Racine** : `AGENTS.md` (conventions communes, agnostiques de tout outil et de tout modèle), fichiers d'entrée d'outils qui y renvoient (`CLAUDE.md`, `GEMINI.md`), mémoire partagée (`MEMORY.md`, `USER.md`), journal du workspace (`CHANGELOG.md`), secrétariat (`ETAT-DES-PROJETS.md`), registre d'idées (`IDEES.md`).
- **Agents** : registre (`agents/REGISTRE.md`), modèle de dossier d'outil pour un coordinateur (`agents/_modele-outil/`), intervenants ponctuels, périmètres déclarés dans `agents/perimetres.json`.
- **Projets** : conventions (`projects/AGENTS.md`) avec **projets à plusieurs rôles** (un agent actif par rôle, fiches `roles/`, `work/<role>/`, transmissions par `work/passages/`, rôle référent), dossier modèle `projects/_modele/`, exemple fictif `projects/_exemple/`.
- **Guides** : sécurité (00), premier démarrage du coordinateur (01), import d'un agent existant (02), circulation de l'information (03), méthode de travail (04) ; modules optionnels : publication sur les réseaux sociaux, sites web.
- **Scripts** : rotation de relecture (`scripts/reference-rotation.mjs`), contrôle du périmètre des agents (`scripts/verifie-perimetre-agents.mjs`).
