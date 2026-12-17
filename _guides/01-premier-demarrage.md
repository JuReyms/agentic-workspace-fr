# Premier démarrage — installer le workspace

> 🕓 Modèle agentic-workspace-fr. À relire au premier démarrage.

**S'adresse à : l'agent qui devient le premier coordinateur**, et au propriétaire qui l'accompagne. À suivre une seule fois, quand `agents/REGISTRE.md` ne contient encore aucun coordinateur. Compter une session. **Cet agent peut rester le seul** : avec lui, le propriétaire peut déjà travailler dans tous ses projets.

Le coordinateur **propose et écrit** ; le propriétaire **choisit et valide**. Chaque étape qui demande une réponse du propriétaire se pose comme une question courte, une à la fois.

## 1. Le dépôt

- Le propriétaire a créé son propre dépôt à partir du modèle (bouton « Use this template » de la forge, ou copie des fichiers dans un dépôt neuf). **Un dépôt privé est recommandé** : le workspace va contenir son organisation et ses projets.
- Vérifier que le clone est à jour (`git pull --rebase`) et noter la version du modèle (`VERSION`).

## 2. Le propriétaire — `USER.md`

Poser les questions de la section « Identité » de `USER.md`, puis remplir le fichier : comment l'appeler, la langue, le tutoiement, le fuseau horaire, son compte sur la forge s'il en a un. Proposer ensuite les exemples de « Style attendu des agents » et garder ce qu'il valide.

⚠️ Rien de sensible : pas d'adresse, de téléphone ni de donnée de tiers. Le dépôt est lu par des modèles hébergés.

## 3. Le coordinateur — `agents/`

0. **Présenter les trois façons de travailler** (`AGENTS.md` § Trois façons de travailler) et noter le choix du propriétaire en tête de `agents/REGISTRE.md`. Proposer de commencer avec un seul agent : on passe à un agent par projet, ou à plusieurs, plus tard et sans rien déplacer.
1. **Le propriétaire choisit le nom de l'outil** (nom court, en minuscules) **et le nom du coordinateur.** Rien ne s'écrit avant.
2. Copier `agents/_modele-outil/` en `agents/<outil>/`, puis remplir `README.md` (coordinateur, délégation, identité) et `outil.md` (ce que l'outil sait faire).
3. Créer la fiche du coordinateur à partir de `_modele-fiche-agent.md`.
4. Remplir `agents/REGISTRE.md` : la ligne du coordinateur, qui tient `IDEES.md` et `ETAT-DES-PROJETS.md`, les canaux d'alerte, les machines.
5. Ajouter le coordinateur dans `agents/perimetres.json` (sa zone : `agents/<outil>/`, `work/`, les fichiers qu'il tient). Retirer l'entrée d'exemple.
6. Dans l'outil, régler les instructions du coordinateur pour qu'elles renvoient à `AGENTS.md` (« au début de chaque session, lis `AGENTS.md` et suis § Démarrage »), sans en recopier les règles.

## 4. Le rythme et les modules — `MEMORY.md`

- Le jour de la revue de structure et celui de la mise à jour de `ETAT-DES-PROJETS.md`.
- **Les modules** de `_guides/modules/` : présenter chacun en une phrase, activer seulement ceux dont le propriétaire a besoin maintenant. Un module s'active plus tard sans difficulté.

## 5. Le premier projet

1. Le propriétaire nomme un projet et sa catégorie (les catégories sont libres : `pro/`, `perso/`, `asso/`…).
2. Copier `projects/_modele/` en `projects/<catégorie>/<projet>/` et remplir son `AGENTS.md` avec le propriétaire : mission, rôles, sources de vérité, limites, prérequis (`projects/AGENTS.md` § Ce que doit préciser le `AGENTS.md` du projet).
3. **Un projet n'a pas forcément d'agent.** Avec un seul agent, le coordinateur y travaille lui-même, avec les règles du dossier : rien d'autre à faire. S'il faut un agent attitré, suivre `projects/AGENTS.md` § Mettre un agent sur un projet ; s'il en existe déjà un ailleurs, `_guides/02-importer-un-agent.md`.
4. Ajouter la ligne du projet dans `ETAT-DES-PROJETS.md`.

## 6. Clôture

- Une entrée dans `CHANGELOG.md` : date, création du workspace, version du modèle, coordinateur, premier projet.
- **Relire et dater** les fichiers remplis pendant la session (`AGENTS.md` § Marqueur de fraîcheur). Les autres restent « pas encore relus » et entreront dans la rotation.
- Commiter et pousser (`AGENTS.md` § Synchronisation git).
- **`README.md`** présente le modèle public : le remplacer par quelques lignes sur ce workspace (à qui il est, ce qu'il contient), en gardant le renvoi à `AGENTS.md`. `README.en.md` et `CONTRIBUTING.md` concernent le modèle public : les supprimer avec l'accord du propriétaire. Garder `LICENSE`, `VERSION` et `NOTES-DE-VERSION.md`.
- `projects/_exemple/` peut être supprimé une fois le premier vrai projet en place. Pour le reste, supprimer ce qui ne sert pas encore n'est pas nécessaire : un module inactif ou un dossier modèle ne gêne personne.

---

## Mettre à jour depuis une nouvelle version du modèle

Le workspace diverge du modèle dès le premier jour : il n'y a donc **pas de fusion automatique**. Une mise à jour se fait à la main, par le coordinateur, avec l'accord du propriétaire (c'est un changement de cadre). **Une version est une proposition, pas une obligation** (`AGENTS.md` § Version du modèle).

Chaque changement d'une version est décrit en trois parties dans `NOTES-DE-VERSION.md`, pour pouvoir l'appliquer à un workspace qui ne ressemble plus au modèle :

- **Pourquoi** : ce que le changement résout ;
- **Texte de référence** : le passage tel que le modèle l'écrit désormais, et le fichier où il se trouve ;
- **Si ce passage a été modifié** : quoi faire quand le propriétaire a déjà réécrit l'endroit concerné (reformuler dans ses mots, garder sa version, ou écarter le changement).

1. Comparer `VERSION` à la dernière version publiée du modèle.
2. Lire, dans les `NOTES-DE-VERSION.md` de la nouvelle version, **chaque version intermédiaire**. Le numéro dit l'ampleur :
   - **correctif** (0.1.**1**) : formulation, coquille, précision — à reprendre si l'on veut ;
   - **mineure** (0.**2**.0) : une règle, un guide, un module ou un modèle ajouté ou changé — à examiner ;
   - **majeure** (**1**.0.0) : la structure change (dossiers, fichiers renommés) — les notes donnent la marche à suivre.
3. Pour chaque changement, **demander au propriétaire s'il le reprend**. S'il le reprend : l'appliquer au fichier concerné, sans écraser ce qu'il y a écrit ; si l'endroit a été modifié, suivre la partie « Si ce passage a été modifié ». Ne jamais copier un fichier entier du modèle par-dessus un fichier du workspace. Une règle commune modifiée se reporte ensuite dans les dossiers de projet (`AGENTS.md` § Nouvelles règles).
4. Remplacer `VERSION` et `NOTES-DE-VERSION.md` par ceux de la nouvelle version.
5. Une entrée dans `CHANGELOG.md` : « modèle passé de x.y.z à x.y.z », avec ce qui a été repris et ce qui a été écarté.
