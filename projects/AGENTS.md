# Conventions communes — projets

> 🕓 Modèle agentic-workspace-fr. Pas encore relu dans ce workspace.

Ce fichier complète les règles du workspace (`AGENTS.md` à la racine). Il s'applique à chaque dossier de `projects/`, sauf si son propre `AGENTS.md` précise une règle plus stricte ou adaptée à son contexte. Le dossier `projects/_modele/` en est l'application, prête à copier.

## Principe : une bibliothèque indépendante de l'outil

`projects/` est une **bibliothèque de contexte réutilisable**, découplée de tout outil IA précis. Le savoir (mission, mémoire, règles) vit ici ; l'agent qui le lit est interchangeable, quel que soit son outil, y compris un outil pas encore inventé — **sans rien réécrire**.

- Les `AGENTS.md`, `README.md` et fiches de rôle décrivent des **rôles** (« le rôle communication »), jamais un agent ni un produit nommé.
- `AGENTS.md` est le point d'entrée standard (convention lue par la plupart des outils) ; un `CLAUDE.md` ou équivalent minimal peut y renvoyer pour les outils qui cherchent un autre nom.
- **Quel agent tient quel rôle est noté dans le registre du workspace** (`agents/REGISTRE.md`), jamais dans le dossier.

**Un dossier de projet se suffit à lui-même** : un agent qui ne reçoit que ce dossier y retrouve la mission, son rôle, les limites de son mandat, les validations requises, ses accès et la prochaine étape. Il n'a pas à lire la racine. Les règles communes dont il a besoin sont donc **reprises** dans le dossier, avec leur source et leur date, et le coordinateur les tient à jour.

## Rangement par catégorie

Les projets sont rangés par domaine : par exemple `pro/`, `perso/`, `asso/`. Un projet vit dans `projects/<catégorie>/<nom-court>/`. Les catégories sont de simples dossiers de classement, libres ; les règles ci-dessous s'appliquent au niveau du projet.

## Quand créer un projet

Quand il y a au moins deux de : plusieurs fichiers, plusieurs sessions, des décisions à garder, une liste de choses à faire, des livrables successifs.

**Un projet n'a pas forcément d'agent** : sans agent attitré, le propriétaire, ou un coordinateur à sa demande, y travaille avec les règles du dossier. Le dossier se rend autonome le jour où un agent le prend, pas avant.

## Socle d'un projet

Copier `projects/_modele/` en `projects/<catégorie>/<nom-court>/`, puis garder seulement ce qui sert :

| Fichier ou dossier | Rôle | Obligatoire |
|---|---|---|
| `AGENTS.md` | Le mandat complet, qui se suffit à lui-même (§ Ce que doit préciser le `AGENTS.md`) | oui |
| `README.md` | Orientation humaine, structure, liens utiles | oui |
| `roles/` | Une fiche par rôle, dès qu'il y a **deux rôles ou plus** (§ Projets à plusieurs rôles) | si plusieurs rôles |
| `ROADMAP.md` | Ce qui est décidé et en cours, avec le rôle responsable et la prochaine étape ; la référence de l'état du projet | dès qu'un travail dure |
| `BACKLOG.md` | Idées liées au projet, pas encore décidées | au besoin |
| `CHANGELOG.md` | Journal du projet, une ligne par changement publié ou décision prise | au besoin |
| `ROUTINES.md` | Le détail des routines, pour qu'un autre outil puisse les reconstruire | si une routine existe |
| `RELAIS.md` | Passation d'un remplaçant à l'agent principal | si un remplaçant existe |
| `memory/` | Faits stables, contexte, glossaire, sources, décisions à connaître avant de répondre | dès qu'un fait doit durer |
| `work/` | Brouillons, livrables en cours, transmissions entre rôles (§ Le dossier `work/`) | dès le premier brouillon |
| `inbox/` | Éléments entrants à trier | au besoin |
| `resources/` | Modèles, références publiques, médias réutilisables | au besoin |
| `outils/` | Scripts qui resservent, sans secret, avec une ligne en tête qui dit à quoi ils servent | au besoin |
| `archive/` | Travaux terminés qui doivent rester consultables | au besoin |

Ne pas créer ces dossiers par réflexe : une structure simple et tenue à jour est plus utile qu'une structure exhaustive et vide.

## Projets à plusieurs rôles

Un projet peut réunir plusieurs agents, **chacun dans un rôle**. Exemple : une association a un rôle **communication institutionnelle** (communiqués, lettres, réseaux sociaux, relations presse) et un rôle **site web** (édition, mise en page, publication, référencement). Les deux travaillent sur la même matière, sans se marcher dessus.

### Les rôles

- **Un rôle est une fonction, pas un agent.** Il a un nom court en minuscules (`communication`, `site-web`, `secretariat`, `dev`) qui sert de nom de dossier.
- **Chaque rôle a sa fiche**, `roles/<role>.md` (modèle : `roles/_modele-role.md`) : mission, ce qu'il fait seul, ce qui demande une validation, ce qu'il produit et pour quel autre rôle, ce qu'il ne fait jamais, ses accès.
- **L'`AGENTS.md` du projet porte le tableau des rôles** et le mandat commun à tous : mission du projet, sources de vérité, confidentialité, ton, règles reprises. Une règle propre à un rôle va dans sa fiche ; une règle commune ne se recopie pas dans chaque fiche.
- **Un agent actif par rôle, à la fois.** Un même agent peut tenir plusieurs rôles (petit projet) ; deux agents ne tiennent pas le même rôle en même temps (sauf le remplaçant, quand l'agent principal ne travaille pas).
- **Un rôle référent** est désigné dans l'`AGENTS.md` : il tient les fichiers communs du projet (§ Qui écrit quoi) et tranche l'ordre des chantiers quand deux rôles se disputent la même ressource. Sans désignation, c'est le coordinateur.
- **Un rôle sans agent** reste possible : le propriétaire le tient lui-même, ou un autre rôle le prend en intérim, noté au registre.

### Le dossier `work/`

```
work/
  README.md               ce qui vit ici, et la liste des fichiers de travail tenus à jour
  <role>/                 un dossier par rôle : brouillons et livrables en cours de ce rôle
  passages/               les transmissions d'un rôle à un autre
  commun/                 (facultatif) livrables tenus à plusieurs, avec un rôle propriétaire chacun
```

- **`work/<role>/` : un seul rôle y écrit**, tous les autres le lisent. C'est ce qui évite les conflits git et les écrasements, sans verrou. Un rôle qui veut modifier le travail d'un autre lui envoie un passage ; il ne corrige pas son fichier.
- **`work/passages/` : la file d'attente entre rôles.** Un passage est un fichier `AAAA-MM-JJ-<de>-vers-<pour>-<sujet>.md` (modèle : `work/passages/_modele-passage.md`), avec un statut en tête :

  | Statut | Qui le pose | Sens |
  |---|---|---|
  | `à prendre` | le rôle émetteur | le livrable est prêt, validé si besoin, et attend le rôle destinataire |
  | `pris` | le rôle destinataire | il travaille dessus |
  | `fait` | le rôle destinataire | c'est livré ; il note le résultat (lien publié, fichier produit) |
  | `refusé` | le rôle destinataire | il ne peut pas le prendre ; il dit pourquoi et ce qu'il faudrait |
  | `retiré` | le rôle émetteur | le passage n'a plus lieu d'être |

  Exemple : le rôle communication rédige un communiqué dans `work/communication/`, le fait valider par le propriétaire, puis dépose `work/passages/2027-03-02-communication-vers-site-web-communique-assemblee.md` (`à prendre`), qui renvoie au texte validé. Le rôle site web le passe à `pris`, publie la page, note l'adresse publiée et passe à `fait`.

  **Chacun ne change que ce qui le concerne** : l'émetteur écrit le corps et peut retirer ; le destinataire change le statut et ajoute sa réponse en bas. Un passage `fait`, `refusé` ou `retiré` depuis plus de deux semaines part dans `archive/passages/`.
- **`work/commun/`** (facultatif) : un livrable que plusieurs rôles enrichissent (dossier de presse, plan de campagne). Chaque fichier y nomme en tête son **rôle propriétaire**, seul à le restructurer ; les autres y ajoutent des sections signées.
- **Projet à un seul rôle** : `work/` peut rester à plat, sans sous-dossier ; on crée `work/<role>/` et `work/passages/` à l'arrivée du deuxième rôle, en y déplaçant les fichiers en cours.
- **Noms de fichiers** : `AAAA-MM-JJ-sujet.md`. Un brouillon d'un agent en formation porte son nom en préfixe du sujet.

### Qui écrit quoi

| Fichier | Qui écrit |
|---|---|
| `work/<role>/` | le rôle seul |
| `work/passages/` | l'émetteur (corps, retrait), le destinataire (statut, réponse) |
| `ROADMAP.md` | chaque rôle met à jour **ses** chantiers ; le rôle référent ajoute, ordonne et retire les chantiers |
| `memory/` | chaque fichier nomme en tête son rôle propriétaire, seul à le réécrire ; les autres rôles y **ajoutent** une ligne datée et signée |
| `CHANGELOG.md` du projet | tout rôle, **en ajout** |
| `ROUTINES.md` | chaque rôle pour ses routines |
| `AGENTS.md`, `roles/`, `README.md` | le coordinateur, avec l'accord du propriétaire pour un changement de mandat |
| `RELAIS.md` | le remplaçant, à la fin de son intervention ; l'agent principal le vide |

### Démarrage d'un agent dans un projet à plusieurs rôles

Le § Démarrage de l'`AGENTS.md` du projet l'écrit ainsi : `git pull --rebase` ; `RELAIS.md` s'il n'est pas vide ; l'`AGENTS.md` en entier ; **la fiche de son rôle** ; la `ROADMAP.md` ; **les passages `à prendre` qui lui sont destinés**, puis ceux qu'il a émis et qui ont changé de statut ; `memory/` selon la tâche.

## Mettre un agent sur un projet

Checklist du coordinateur, pour un nouvel agent comme pour une bascule (`_guides/02-importer-un-agent.md` pour un agent qui vient d'ailleurs) :

1. **Le dossier est prêt** : son `AGENTS.md` suit les points 1 à 13 ci-dessous, le rôle a sa fiche s'il y en a plusieurs, et rien ne nomme l'agent.
2. **Le propriétaire choisit le nom.** Rien ne s'écrit dans `agents/` avant.
3. **L'inscription** : la fiche d'identité `agents/<outil>/<agent>.md`, la ligne du registre (projet **et rôle**), la page d'équipe, l'index `routines.md` (même « aucune »), le périmètre dans `agents/perimetres.json`.
4. **Le bot** est créé dans l'outil, avec le dossier du projet comme dossier de travail quand l'outil le permet, et des instructions qui renvoient au dossier et à la fiche du rôle au lieu de les recopier.
5. **Les accès** du point 13 sont attribués par le propriétaire ; le coordinateur signale ce qui manque.
   - **Avant d'ouvrir un dépôt de code en lecture**, le propriétaire vérifie qu'il ne contient aucun secret : ni fichier suivi qui en a l'air (`.env`, `*.pem`, `*.key`, `credentials`…), ni secret commité un jour dans l'historique, même supprimé depuis. Un fichier d'exemple (`.env.example`) est normal s'il ne contient que des valeurs vides ou fictives.
   - L'agent lit le dépôt **sur la forge**, jamais dans le dossier de développement local du propriétaire, qui contient ses vrais secrets. Le contrôle est daté dans les prérequis du dossier. Si un secret apparaît, le dépôt n'est pas ouvert : le propriétaire change le secret avant toute autre chose.
   - **Un jeton se donne par le canal sécurisé de l'outil**, jamais dans un fichier ni dans un chat. Lecture seule par défaut ; un jeton par agent pour un dépôt sensible. Sa fonction et son échéance vont dans `agents/REGISTRE.md` § Accès partagés.
6. **La première tâche** est écrite dans la `ROADMAP.md` ; le coordinateur vérifie le premier compte rendu avant de le porter au propriétaire.

**À une bascule, avant d'arrêter l'agent sortant** : il relit sa mémoire d'outil et reporte dans `memory/` ce qui n'y est pas encore ; il range dans `outils/` les scripts qu'il utilise ; il vérifie que `ROUTINES.md` correspond à ce qui tourne, puis arrête ses routines. Ce qui reste dans l'outil se perd avec lui.

## Agent remplaçant

Principe : `AGENTS.md` racine, § Agent remplaçant. Un remplaçant remplace **un rôle**, pas un projet entier.

- **Mise en place** : la checklist ci-dessus. La fiche du remplaçant dit de qui il est le remplaçant et sur quelle machine ; le registre le note dans la colonne « Remplaçant » ; `agents/perimetres.json` lui donne le même périmètre que l'agent principal.
- **Dans le dossier du projet**, le coordinateur reprend la section ci-dessous, et ajoute en tête du § Démarrage : « Si `RELAIS.md` n'est pas vide, le lire d'abord : un remplaçant a travaillé ; reprendre, puis vider le fichier dans un commit. »

> **Si tu es l'agent remplaçant** (ton outil te le dit ; reprise de `projects/AGENTS.md` § Agent remplaçant)
>
> - Tu travailles **seulement quand l'agent principal de ton rôle ne travaille pas**. Si tu vois du travail en cours de sa part (commit récent, passage `pris` par lui), tu le dis au propriétaire avant de continuer.
> - **Tu as le même mandat** que l'agent principal.
> - **Tu ne fais aucune routine** : elles restent à l'agent principal (`ROUTINES.md`). Tu ne refais pas à la main ce qu'une routine fait déjà.
> - **Tu ne changes pas** les règles de ce dossier, les accès ni les réglages, et **tu n'ouvres pas de nouveau chantier** sans l'accord du propriétaire : tu continues ce que dit la roadmap.
> - **Tout ce que tu fais s'écrit dans le dossier** (roadmap, passages, mémoire) et se pousse, comme d'habitude.
> - **À la fin, tu écris `RELAIS.md`** : une seule entrée, la date et deux ou trois phrases sur ce qui s'est passé et ce qui est en cours.

## Routines d'un projet

**Ce que fait une routine vit dans le dossier du projet, pas seulement dans l'outil.** Si l'outil change ou disparaît, la routine se reconstruit à partir du dossier.

- **Un fichier `ROUTINES.md`** à la racine du projet, seulement si le projet a au moins une routine. Sans routine, la ligne « aucune routine » des prérequis suffit.
- **Qui l'écrit** : le rôle qui exécute la routine ; le coordinateur vérifie qu'il correspond à ce qui tourne dans l'outil. **À chaque création, modification ou arrêt d'une routine, le fichier se met à jour dans le même passage.**
- **`agents/<outil>/routines.md` est un index** : quelles routines tournent dans cet outil, leur statut et le renvoi vers le `ROUTINES.md` du projet.
- **Le dossier ne contient ni secret ni état d'exécution** (dernière exécution, curseurs) : seulement ce qui permet de refaire la routine.

Pour chaque routine, le fichier donne :

| Rubrique | Contenu |
|---|---|
| But | Ce que la routine fait, et pour qui ; le rôle qui l'exécute (pas le nom de l'agent) |
| Cadence | Jours, heures, fuseau, tels que l'outil les règle |
| Lit | Fichiers, sites, canaux consultés |
| Produit | Ce qu'elle écrit, publie ou envoie, et à qui (un passage, si c'est pour un autre rôle) |
| Texte d'instructions | **Recopié en entier**, tel que l'outil l'exécute, sans secret |
| Garde-fous | Ce qu'elle vérifie avant d'agir, pour qu'une relance ne refasse pas deux fois la même chose |
| Créneau manqué | Rattrapé (dans quel délai), sauté ou signalé au propriétaire |
| Statut | Active ou arrêtée, avec la date |

## Idées et backlog

- Une idée liée au projet mais non décidée va dans `BACKLOG.md` : une ligne par idée, avec sa date, sa source, le rôle concerné et son statut (`à trier`, `à creuser`).
- Quand le propriétaire décide de la travailler, elle passe dans `ROADMAP.md` comme chantier, avec un rôle responsable ; la ligne du backlog est marquée `promue` avec le lien, puis archivée.
- Une idée sans projet existant va dans le `IDEES.md` de la racine.

## Ce que doit préciser le `AGENTS.md` du projet

1. **Mission et résultats attendus** : à quoi sert ce projet, pour qui, et ce qui constitue une bonne réponse.
2. **Rôles** : le tableau des rôles (nom, mission en une ligne, fiche), et le **rôle référent**. Un projet à un seul rôle le décrit directement ici, sans `roles/`.
3. **Périmètre et limites** : ce que les agents du projet peuvent faire, ce qui nécessite une validation du propriétaire, ce qui relève d'un autre rôle ou d'un autre projet.
4. **Sources de vérité** : pour chaque sujet, quelle source fait foi — le support en production (site, document publié, compte), un dépôt de code, `memory/`, ou le propriétaire pour ce qu'aucune source ne montre. Quand deux sources peuvent différer, laquelle gagne et pour quoi. `memory/` est datée : quand la source qui fait foi a changé, la source gagne, `memory/` est mise à jour avec la date et la source, et l'écart est signalé.
5. **Fraîcheur** : quelles données doivent être vérifiées avant d'être citées (versions, calendrier, chiffres, statut, réglementation…).
6. **Confidentialité** : données autorisées dans le workspace, données à exclure, règles de diffusion.
7. **Ton et format** : si le projet produit des contenus externes ou s'adresse à un public particulier.
8. **Démarrage** : ce que l'agent lit en premier, dans quel ordre (§ Démarrage d'un agent dans un projet à plusieurs rôles).
9. **Identité** : seulement le format — « ton identité (nom, signature, auteur git) t'est donnée par ton outil » et la signature `— <ton nom> [<ton outil> - <ta machine>]`. Jamais le nom de l'agent.
10. **Règles communes reprises** : contenus externes non fiables, confidentialité, machine du propriétaire, actions destructives, git, signature, alerte, périmètre des fichiers ; plus les modules actifs qui concernent le projet (site web, publication). Chaque reprise porte sa source et sa date.
11. **Chemins locaux** : un chemin propre à une machine se signale comme tel ; sur une autre machine, l'agent demande au propriétaire.
12. **Organisation du travail** : `work/` par rôle et `work/passages/`, et qui écrit quoi (§ Projets à plusieurs rôles), avec les écarts propres au projet.
13. **Prérequis pour reprendre** : ce qu'un nouvel agent doit recevoir avant de reprendre un rôle, et qui le lui attribue — accès, dépôts ou dossiers externes en lecture, routines en place (une ligne qui renvoie à `ROUTINES.md`), dernier lot traité. Le dossier décrit la **fonction** de chaque prérequis ; les identifiants restent dans l'outil, et c'est le propriétaire qui attribue les accès. Forme : un tableau `Prérequis | Rôle | À quoi il sert | Qui l'attribue`. Une ligne sans objet dit « aucun » au lieu de disparaître.

## Rôles d'agent courants

Exemples, à adapter dans les fiches `roles/` :

- **Référent / assistant** : connaît le projet, répond aux questions, prépare des contenus, oriente vers les bonnes sources et signale les données à vérifier.
- **Communication** : rédige communiqués, lettres, publications ; tient le calendrier éditorial ; ne publie rien sans la validation prévue par le projet.
- **Site web** : édite, met en page et publie sur le site ; tient le référencement et les médias ; publie ce que les autres rôles lui transmettent par passage, une fois validé.
- **Secrétariat / coordination** : organise les informations, prépare ordres du jour, comptes rendus, relances et tableaux de suivi. N'envoie pas de message et ne prend pas d'engagement sans autorisation explicite.
- **Assistance au développement** : analyse un besoin, relit une spécification, prépare un ticket, une documentation ou un plan de test. Le code, les secrets et les systèmes de production restent hors du workspace ; les modifications techniques se font dans le dépôt du code, avec un mandat explicite.

## Règles de contenu et confidentialité

- Le workspace ne contient que des informations non sensibles.
- Ne jamais ajouter de secrets, identifiants, jetons, données clients, contrats confidentiels ou informations personnelles non nécessaires.
- Utiliser des sources explicites et dater les informations volatiles.
- Distinguer les faits vérifiés, les décisions, les intentions et les hypothèses.
- Ne pas présenter une information ancienne comme actuelle ; vérifier les sources officielles quand la demande porte sur le présent.

## Où écrire

- **Le flux** : entrées dans `inbox/`, brouillons et livrables dans `work/<role>/`, transmissions dans `work/passages/`, ce qui devient durable dans `memory/`, travaux terminés dans `archive/`.
- **Un script qui resservira** (appel d'API, contrôle, export) va dans `outils/` du projet, sans secret ; pas dans le shell de l'outil ni ailleurs sur le disque. Un script jetable reste dans `work/<role>/` puis s'archive.
- **Quand archiver** : une note de `work/` est promue en référence ou archivée sous deux semaines environ. Un travail en cours reste dans le dossier qui le porte.

## Mise à jour et synchronisation

Après une évolution importante d'un projet, mettre à jour sa mémoire, sa roadmap et ses sources plutôt que de laisser l'information dans une conversation. Garder les changements petits, vérifiables et synchronisés par git.
