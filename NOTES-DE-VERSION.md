# Notes de version — agentic-workspace-fr

> Le journal **du modèle**. Ce qui change dans ton propre workspace va dans `CHANGELOG.md`, pas ici.
>
> Numérotation `MAJEURE.MINEURE.CORRECTIF` :
> - **correctif** : formulation, coquille, précision, sans changement de règle ;
> - **mineure** : une règle, un guide, un module ou un modèle ajouté ou modifié ;
> - **majeure** : la structure change (dossiers ou fichiers déplacés, renommés, supprimés) ; la note donne la marche à suivre.
>
> Pour reprendre une nouvelle version dans un workspace existant : `_guides/01-premier-demarrage.md` § Mettre à jour depuis une nouvelle version du modèle.

## 0.4.0 — à dater à la publication

Mineure : **changer d'outil pour tout le workspace**, pas à pas. Le guide d'import savait faire passer un agent d'un outil à un autre ; il dit maintenant comment faire passer toute une équipe, ou un agent seul, sans rien perdre.

### 1. `_guides/02-importer-un-agent.md` § 6 Basculer tout un outil — nouvelle section

- **Pourquoi** : changer d'outil pour toute une équipe demande plus que répéter la bascule d'un agent : un ordre, la reprise des accès, la coupure des connexions de l'ancien outil, et une archive qui dise dans quel état il a été laissé. Ces étapes viennent d'une bascule réelle, menée projet par projet sur une semaine.
- **Texte de référence** : sept étapes : le nouveau coordinateur d'abord ; les projets un par un, en commençant par un projet simple ; la pause de l'agent sortant, écrite ; les accès repris par le propriétaire ; l'ancien coordinateur en dernier, après le tri de sa mémoire ; la coupure de l'ancien outil hors du dépôt ; l'archive avec l'état à l'arrêt. Puis un contrôle. Avec un seul agent, seules les étapes 1 et 4 à 7 servent. L'en-tête du guide renvoie à ce § 6.
- **Si ce passage a été modifié** : la section est nouvelle ; l'ajouter à la fin du guide, ou là où tu ranges tes procédures. Si tu as renommé ce guide, garde ton nom.

### 2. `AGENTS.md` § Trois façons de travailler — renvoi au pas à pas

- **Pourquoi** : qu'on trouve la procédure depuis la règle.
- **Texte de référence** : la puce « Changer d'outil ou d'agent » se termine par « Pas à pas : `_guides/02-importer-un-agent.md`, § 4 pour un agent, § 6 pour tout un outil. »
- **Si ce passage a été modifié** : ajouter ce renvoi à ta propre formulation, avec le nom de ton guide.

## 0.3.0 — 17/12/2026

Mineure : **trois façons de travailler**, un seul agent, un agent par projet, ou plusieurs agents par projet. On commence simple et on change quand on veut, sans rien déplacer : seul le registre change. Le coordinateur est redéfini : celui qui aide, pas le chef des agents.

### 1. `AGENTS.md` § Trois façons de travailler — nouvelle section

- **Pourquoi** : le modèle permettait déjà de travailler avec un seul agent, mais ne le disait pas. Quelqu'un qui commence seul doit savoir que c'est un chemin prévu, et comment passer ensuite à plusieurs agents.
- **Texte de référence** : une section placée avant « Premier démarrage » : un tableau des trois façons (qui fait quoi, ce qu'on écrit dans le registre), puis trois points (toujours un coordinateur dès qu'il y a plusieurs agents ; commencer simple ; changer d'outil ou d'agent sans toucher aux projets). La section « Premier démarrage » précise que le premier coordinateur peut rester le seul agent.
- **Si ce passage a été modifié** : la section est nouvelle ; l'ajouter à l'endroit de ton choix. Si ton workspace fonctionne déjà avec un seul agent, rien d'autre à changer : tu es dans la façon 1.

### 2. `AGENTS.md` § Rôles — le coordinateur aide, il ne dirige pas

- **Pourquoi** : le coordinateur était décrit comme « le chef » de son équipe. Son rôle est d'aider : tenir le workspace propre, mettre en place les agents, et travailler dans les projets qui n'ont pas besoin d'un agent attitré.
- **Texte de référence** : la puce « Coordinateur d'équipe » devient « Coordinateur : celui qui aide, pas le chef des agents », avec ce qu'il fait ; la phrase sur « le chef » ou « le responsable » disparaît.
- **Si ce passage a été modifié** : garder ta définition et vérifier seulement qu'elle ne fait pas du coordinateur le chef des agents ; si oui, reprendre la nouvelle formulation.

### 3. `agents/REGISTRE.md` — la façon de travailler

- **Pourquoi** : qu'on sache, en ouvrant le registre, comment le workspace travaille.
- **Texte de référence** : une ligne « Façon de travailler » en tête, avant les coordinateurs ; sous le tableau des rôles, la précision « Avec un seul agent, c'est le cas de tous les projets : ce tableau reste vide. »
- **Si ce passage a été modifié** : ajouter la ligne « Façon de travailler » en tête de ton registre, et l'y remplir.

### 4. `_guides/01-premier-demarrage.md` — choisir sa façon de travailler

- **Pourquoi** : le premier démarrage présentait seulement un coordinateur et son équipe.
- **Texte de référence** : l'introduction dit que le premier agent peut rester le seul ; une étape 0 en tête du § 3 présente les trois façons et propose de commencer avec un seul agent ; au § 5, avec un seul agent, le coordinateur travaille lui-même dans le premier projet.
- **Si ce passage a été modifié** : rien à faire si ton premier démarrage est déjà fait ; ce guide ne sert qu'une fois.

### 5. `README.md` et `README.en.md` — pour le dépôt public seulement

- **Pourquoi** : présenter les trois façons de travailler dès la page d'accueil du modèle.
- **Texte de référence** : dans « L'idée », les deux puces « Un coordinateur par outil » et « Plusieurs agents par projet » deviennent « Un agent, ou toute une équipe » et « Changer d'outil sans perdre son travail ».
- **Si ce passage a été modifié** : rien à faire si tu as remplacé le README par celui de ton workspace, comme le propose le premier démarrage.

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
