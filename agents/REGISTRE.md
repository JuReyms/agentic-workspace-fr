# Registre des agents

> 🕓 Modèle agentic-workspace-fr. Vide tant que le premier démarrage n'est pas fait (`_guides/01-premier-demarrage.md`).

**Le modèle** : un coordinateur par outil, chaque agent dans son dossier de projet, et dans ce dossier tout ce qu'il faut pour travailler. Chaque coordinateur tient son propre dossier sous `agents/`. Si un outil disparaît, son dossier part à l'archive ; les projets ne bougent pas.

**Façon de travailler** (`AGENTS.md` § Trois façons de travailler) : _(1. un seul agent / 2. un agent par projet / 3. plusieurs agents par projet ; elle peut varier d'un projet à l'autre)_.

## Coordinateurs — un par outil

| Outil | Coordinateur | Dossier (équipe, délégation, fiches, routines) | Depuis |
|---|---|---|---|
| _(nom de l'outil)_ | _(nom du coordinateur)_ | `agents/<outil>/` | _(JJ/MM/AAAA)_ |
| — | le propriétaire (intervenants ponctuels) | `agents/intervenants/` | — |

**Tenue de `IDEES.md` et `ETAT-DES-PROJETS.md`** : _(coordinateur désigné)_.

## Qui tient quel rôle dans quel projet

Une ligne par rôle tenu. Un projet à un seul agent a une seule ligne ; un projet à plusieurs rôles en a une par rôle. Le rôle renvoie à sa fiche, `projects/<catégorie>/<projet>/roles/<role>.md`.

| Dossier de projet | Rôle | Agent actif | Outil | Remplaçant | Depuis |
|---|---|---|---|---|---|
| _(`projects/<catégorie>/<projet>/`)_ | _(par exemple `communication`)_ | _(nom)_ | _(outil)_ | _(nom ou —)_ | _(JJ/MM/AAAA)_ |

Les projets sans agent attitré n'y figurent pas : le propriétaire, ou un coordinateur à sa demande, y travaille avec les règles du dossier. **Avec un seul agent, c'est le cas de tous les projets** : ce tableau reste vide.

## Règles du registre

- **Ajout d'un agent** : son coordinateur crée sa fiche d'identité dans son dossier ; s'il tient un rôle dans un projet, une ligne ici ; son périmètre dans `agents/perimetres.json`. Pas de liste ailleurs (README, mémoire partagée).
- **Changement d'agent ou d'outil sur un rôle** : la ligne ci-dessus change, les fiches suivent ; le dossier de projet ne bouge pas.
- **Signature** : `— <Agent> [<Outil> - <Machine>]` (`AGENTS.md` § Signatures). **Label de verrou** : `🔒 <agent>`, en minuscules.

## Canaux d'alerte

Pour ce qui exige l'attention du propriétaire (décision attendue, blocage qui demande son action, échéance qui le concerne) :

| Qui | Canal |
|---|---|
| Tout agent | _(par exemple : son propre chat avec le propriétaire, dans son outil)_ |
| Agent d'une équipe | _(son chat, ou celui de son coordinateur, qui relaie)_ |
| Intervenant ponctuel | la session en cours avec le propriétaire |

## Accès partagés

Ce qui est donné à plusieurs agents, et quand le renouveler. **Jamais de valeur ni d'identifiant ici** : seulement la fonction et l'échéance. Les valeurs restent dans le coffre du propriétaire.

| Accès | Fonction | Échéance |
|---|---|---|
| _(par exemple : jeton de lecture des dépôts de code)_ | _(à quoi il sert, qui l'utilise)_ | _(date d'expiration, à renouveler avant)_ |

## Machines

| Machine | Rôle | Racine du workspace |
|---|---|---|
| _(nom court)_ | _(par exemple : poste principal, machine de voyage)_ | _(chemin du clone sur cette machine)_ |

## Archivés

_(Agents, équipes ou outils retirés, avec la date et l'emplacement dans `archive/`.)_
