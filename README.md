# agentic-workspace-fr

**Un modèle de workspace pour travailler avec plusieurs agents IA, quel que soit leur outil.** Des fichiers Markdown, un dépôt git, et des règles écrites pour que les projets survivent aux changements d'agent, de modèle ou d'outil.

*English summary: [README.en.md](README.en.md).*

## L'idée

- **Les projets ne dépendent d'aucun outil.** Chaque dossier de projet contient tout ce qu'un agent doit savoir : mission, rôles, règles, état du travail. N'importe quel agent, avec n'importe quel outil, peut le reprendre en ne lisant que ce dossier.
- **Un agent, ou toute une équipe.** Trois façons de travailler, au choix, projet par projet :
  1. **un seul agent** qui fait tout ;
  2. **un coordinateur qui met un agent par projet** ;
  3. **un coordinateur qui met plusieurs agents par projet**, un par rôle (par exemple communication et site web), qui se passent le travail par des fichiers.

  On commence simple et on change quand on veut, sans rien déplacer.
- **Changer d'outil sans perdre son travail.** Un coordinateur par outil (Claude Code, Codex, OpenCode, OpenBot, Hermes, MausBot…) ; si l'outil change, on change le coordinateur, et les projets restent où ils sont.
- **Le propriétaire décide.** Les agents sont autonomes dans la tâche confiée ; changer le cadre, publier ou donner un accès reste une décision humaine, écrite.
- **Rien de sensible dans le dépôt.** Il est lu par des modèles hébergés : les secrets restent dans un coffre, et une règle dit ce qui peut circuler entre agents.

## Démarrer

1. Crée ton propre dépôt à partir de ce modèle (bouton **Use this template**), de préférence **privé**.
2. Clone-le, ouvre ton premier agent à la racine et demande-lui de lire `AGENTS.md`.
3. Le registre étant vide, il suit `_guides/01-premier-demarrage.md` : ton profil, ta façon de travailler, le coordinateur (qui peut rester ton seul agent), ton premier projet.
4. Tu as déjà des agents ailleurs ? `_guides/02-importer-un-agent.md` les fait basculer dans un projet.

L'outil doit savoir lire et écrire des fichiers et utiliser git. La plupart des agents de code et des assistants de bureau en sont capables ; `AGENTS.md` est la convention d'entrée qu'ils lisent, et des fichiers comme `CLAUDE.md` ou `GEMINI.md` y renvoient.

## Ce qu'il y a dedans

| Chemin | Rôle |
|---|---|
| `AGENTS.md` | Les conventions communes : rôles, décision, confidentialité, git, signatures, coordination |
| `agents/` | Le registre des agents, un dossier par outil, les périmètres d'écriture |
| `projects/` | Les conventions de projet, un dossier modèle à copier, un exemple fictif à plusieurs rôles |
| `_guides/` | Sécurité, premier démarrage, import d'un agent, circulation de l'information, méthode ; modules optionnels (réseaux sociaux, sites web) |
| `scripts/` | Rotation de relecture des documents, contrôle du périmètre des agents (Node.js) |
| `USER.md`, `MEMORY.md` | Le profil du propriétaire et la mémoire partagée, à remplir |
| `CHANGELOG.md` | Le journal de **ton** workspace |
| `VERSION`, `NOTES-DE-VERSION.md` | La version du **modèle** et ce qui change d'une version à l'autre |

## Versions

Le modèle suit une numérotation `MAJEURE.MINEURE.CORRECTIF`, publiée en releases. Ton workspace garde dans `VERSION` la version dont il est parti ; pour reprendre une version plus récente, `_guides/01-premier-demarrage.md` § Mettre à jour depuis une nouvelle version du modèle.

## Licence

[CC BY 4.0](LICENSE). Ce que tu écris dans ton propre workspace t'appartient.
