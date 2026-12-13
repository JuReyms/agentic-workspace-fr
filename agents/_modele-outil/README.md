# Équipe <outil> — page de l'équipe

> 🕓 Modèle agentic-workspace-fr. Copier ce dossier en `agents/<outil>/` (nom court de l'outil, en minuscules) au premier démarrage ou à l'arrivée d'un nouvel outil.

## Coordinateur

- **Nom** : _(nom du coordinateur)_
- **Machine(s)** : _(voir `agents/REGISTRE.md` § Machines)_
- **Signature** : `— <Coordinateur> [<Outil> - <Machine>]`

## Délégation

Ce que le propriétaire confie au coordinateur, au-delà du périmètre commun (`AGENTS.md` § Périmètre de décision). Chaque délégation porte sa date, son périmètre et sa fin.

| Depuis | Délégation | Périmètre | Fin |
|---|---|---|---|
| _(JJ/MM/AAAA)_ | _(par exemple : mettre en place les agents de projet)_ | _(projets concernés)_ | _(date ou condition)_ |

**Zone d'écriture du coordinateur** : ce dossier, les dossiers de projet de son équipe, `work/` de la racine, ses lignes du registre, de `CHANGELOG.md` et de `agents/perimetres.json`, et les fichiers qu'il tient (`IDEES.md`, `ETAT-DES-PROJETS.md` si le registre les lui confie). Les règles communes (`AGENTS.md`, `projects/AGENTS.md`, `_guides/`) se proposent au propriétaire.

## Identité

Sous quel compte l'équipe écrit sur la forge et dans git :

- **Compte de forge** : _(par exemple : un compte dédié aux agents, ou le compte du propriétaire avec signature obligatoire)_
- **Auteur git** : `<Agent> [<Outil> - <Machine>] <adresse de service>` (`_guides/04-methode-de-travail.md`)

## Agents de l'équipe

| Agent | Fiche | Projet et rôle | Statut |
|---|---|---|---|
| _(nom)_ | [`<agent>.md`](<agent>.md) | _(renvoi au registre)_ | _(actif, en formation, remplaçant)_ |

## Fichiers de ce dossier

- `outil.md` — les particularités de l'outil : ce qu'il sait faire, ses limites, ses réglages.
- `routines.md` — l'index des routines qui tournent dans cet outil ; le détail vit dans le `ROUTINES.md` de chaque projet.
- `<agent>.md` — une fiche d'identité par agent (modèle : `_modele-fiche-agent.md`).
