# Importer un agent — faire basculer un agent existant dans le workspace

> 🕓 Modèle agentic-workspace-fr. À relire avant le premier import.

**S'adresse à : le coordinateur** qui reprend un agent qui travaillait ailleurs (autre outil, autre dossier, simple conversation au long cours), ou qui fait passer un projet d'un outil à un autre.

**Le principe** : ce que l'agent sait doit passer **de son outil au dossier du projet**. Ce qui reste dans l'outil se perd avec lui. Après l'import, n'importe quel agent, avec n'importe quel outil, doit pouvoir reprendre le rôle en ne recevant que le dossier.

## 1. Inventaire — avant de toucher à quoi que ce soit

Avec le propriétaire, et avec l'agent sortant s'il tourne encore, dresser la liste de ce qu'il a :

| Ce que l'agent a | Où ça va dans le workspace |
|---|---|
| Sa mission, ses consignes, son prompt système | `AGENTS.md` du projet et la fiche de son rôle, `roles/<role>.md` |
| Sa mémoire native (faits, décisions, préférences) | `memory/` du projet, datée ; ce qui concerne le propriétaire, `USER.md` ; ce qui vaut pour tous les agents, `MEMORY.md` |
| Son nom, sa personnalité, sa signature | sa fiche `agents/<outil>/<agent>.md` (identité seulement) |
| Ses routines, tâches planifiées | `ROUTINES.md` du projet, **texte recopié en entier** ; une ligne dans `agents/<outil>/routines.md` |
| Ses scripts | `outils/` du projet, sans secret, avec une ligne en tête qui dit à quoi il sert |
| Ses brouillons et livrables en cours | `work/<role>/` du projet |
| Ses accès (comptes, jetons, API) | **la fonction seulement**, dans le tableau des prérequis de l'`AGENTS.md` du projet ; les valeurs restent dans l'outil ou le coffre du propriétaire |
| Ce qu'il était en train de faire | `ROADMAP.md` du projet : chantier en cours et prochaine étape |

⚠️ **Rien de sensible ne passe dans le dépôt.** Une mémoire native contient souvent des données de tiers, des extraits de mails ou des identifiants : on n'en garde que la conclusion, sans la donnée (`_guides/03-circulation-de-l-information.md`). En cas de doute, demander au propriétaire.

## 2. Le dossier du projet

- **Le projet existe déjà dans le workspace** : vérifier que son `AGENTS.md` suit `projects/AGENTS.md`, et ajouter la fiche du rôle repris s'il est à plusieurs rôles.
- **Il n'existe pas encore** : copier `projects/_modele/` en `projects/<catégorie>/<projet>/`, puis le remplir à partir de l'inventaire.
- Écrire tout ce que l'inventaire a relevé, **sans nommer l'agent** dans les règles : on parle du rôle.

## 3. L'inscription

Suivre `projects/AGENTS.md` § Mettre un agent sur un projet : le nom (choisi par le propriétaire, et qui peut rester le même), la fiche, la ligne du registre, la page de l'équipe, `routines.md`, `agents/perimetres.json`. Puis, dans l'outil, des instructions qui **renvoient au dossier** au lieu de recopier l'ancien prompt.

## 4. La bascule

Quand un agent change d'outil, **les deux ne tournent jamais en même temps sur le même rôle** :

1. L'agent sortant relit sa mémoire d'outil et reporte dans `memory/` ce qui n'y est pas encore ; il range ses scripts ; il vérifie que `ROUTINES.md` correspond à ce qui tourne.
2. **Il arrête ses routines.**
3. L'agent entrant lit le dossier, crée ses routines à partir de `ROUTINES.md`, et fait sa première tâche (écrite dans la `ROADMAP.md`).
4. Le coordinateur vérifie le premier compte rendu avant de le porter au propriétaire.
5. Le dossier de l'ancien outil, s'il n'a plus d'agent, part dans `archive/` ; une ligne dans `agents/REGISTRE.md` § Archivés et dans `CHANGELOG.md`.

## 5. Contrôle de l'import

L'import est réussi quand une personne ou un agent qui n'a jamais vu l'ancien outil peut répondre, **en ne lisant que le dossier** :

- À quoi sert le projet, et pour qui ?
- Qu'est-ce que ce rôle peut faire seul, et qu'est-ce qui demande l'accord du propriétaire ?
- Où en est le travail, et quelle est la prochaine étape ?
- Qu'est-ce qui tourne automatiquement, et comment le refaire ?
- De quels accès a-t-il besoin, et qui les donne ?

Une question sans réponse dans le dossier est un oubli d'import : le compléter avant d'arrêter l'ancien agent.
