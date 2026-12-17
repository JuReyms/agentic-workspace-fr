# Notes de version — agentic-workspace-fr

> Le journal **du modèle**. Ce qui change dans ton propre workspace va dans `CHANGELOG.md`, pas ici.
>
> Numérotation `MAJEURE.MINEURE.CORRECTIF` :
> - **correctif** : formulation, coquille, précision, sans changement de règle ;
> - **mineure** : une règle, un guide, un module ou un modèle ajouté ou modifié ;
> - **majeure** : la structure change (dossiers ou fichiers déplacés, renommés, supprimés) ; la note donne la marche à suivre.
>
> Pour reprendre une nouvelle version dans un workspace existant : `_guides/01-premier-demarrage.md` § Mettre à jour depuis une nouvelle version du modèle.

## 0.2.0 — 17/12/2026

Mineure : un principe ajouté, **ton workspace t'appartient**. Le modèle donne une structure de départ ; une nouvelle version est une proposition, et une mise à jour n'écrase jamais ce que tu as écrit. Les changements de cette version se décrivent eux-mêmes dans le nouveau format en trois parties.

### 1. `AGENTS.md` § Version du modèle — le workspace appartient à son propriétaire

- **Pourquoi** : un workspace s'éloigne du modèle dès le premier jour. Il fallait dire clairement que c'est voulu, et qu'une mise à jour ne doit rien détruire.
- **Texte de référence** : trois puces ajoutées avant la dernière phrase de la section (« Le modèle ne pousse rien », « Ce que le propriétaire a écrit passe avant le texte du modèle », « Ne plus suivre le modèle n'est pas une faute »), précédées d'une phrase d'introduction.
- **Si ce passage a été modifié** : ajouter les trois puces à la fin de ta section sur la version du modèle, quel que soit son titre. Si tu n'as plus cette section, les mettre là où ton `AGENTS.md` parle de `VERSION`, ou les écarter.

### 2. `_guides/01-premier-demarrage.md` § Mettre à jour — appliquer une version à la main

- **Pourquoi** : la mise à jour doit pouvoir se faire sur un workspace qui ne ressemble plus au modèle, sans jamais recopier un fichier entier.
- **Texte de référence** : en tête de la section, la phrase « Une version est une proposition, pas une obligation » et le paragraphe sur les trois parties de chaque changement (Pourquoi, Texte de référence, Si ce passage a été modifié). L'étape 3 devient : demander au propriétaire s'il reprend chaque changement, l'appliquer sans écraser, ne jamais copier un fichier entier du modèle par-dessus un fichier du workspace.
- **Si ce passage a été modifié** : garder ta procédure et y ajouter seulement deux points, demander au propriétaire pour chaque changement, et ne jamais recopier un fichier entier du modèle.

### 3. `CONTRIBUTING.md` — pour le dépôt public seulement

- **Pourquoi** : ceux qui font évoluer le modèle s'engagent à proposer une structure, pas une méthode, et à ne jamais publier un changement qu'un utilisateur ne pourrait pas appliquer à la main.
- **Texte de référence** : deux puces ajoutées à « Proposer un changement » (« Une structure, pas une méthode », « Ne jamais écraser le travail d'un utilisateur ») ; l'étape 2 de « Publier une version » demande le format en trois parties.
- **Si ce passage a été modifié** : rien à faire si tu as supprimé ce fichier, comme le propose le premier démarrage. Il ne concerne que le dépôt public.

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
