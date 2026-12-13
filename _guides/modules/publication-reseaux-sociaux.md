# Module — publication sur les réseaux sociaux

> 🕓 Modèle agentic-workspace-fr. Module **optionnel** : il ne s'applique que s'il est marqué actif dans `MEMORY.md` § Modules actifs.

> **S'adresse à : tout rôle chargé de la communication publique d'un projet**, et au propriétaire, seul à valider. Les règles propres à un projet vivent dans son dossier (`memory/communication.md`, fiche du rôle) et **priment** en cas de contradiction. Un projet concerné **reprend** ce module dans son `AGENTS.md`, avec la source et la date.

## Intention par défaut : montrer que le projet est vivant

Sauf choix contraire du propriétaire, écrit dans le projet : l'objectif est de montrer qu'un projet est **maintenu, actif et sérieux**, pas de maximiser une audience.

- **La régularité prime sur le volume.** Le silence donne l'impression d'un projet abandonné, pas la rareté.
- **Mieux vaut ne rien publier que publier du remplissage.** En l'absence de sujet réel, on saute le créneau — c'est prévu, et l'agent ne meuble jamais.
- **Aucune métrique d'audience n'est un objectif** par défaut : abonnés, vues, réactions ne pilotent pas le calendrier.

## Ce module ne définit pas le ton

Ton, structure, langue, hashtags : définis par projet. Ce module ne couvre que le transverse : véracité, confidentialité, processus.

## Règle 1 — ne jamais inventer

Un post ne contient que des faits présents dans la mémoire du projet, ou vérifiés à la source officielle juste avant rédaction. Interdits :

- inventer une version, une date, une fonctionnalité, un chiffre, un témoignage ;
- annoncer comme disponible ce qui relève de la roadmap ;
- citer une personne ou une organisation qui ne s'est pas exprimée publiquement.

Tout compteur publié est **relevé**, jamais estimé. S'il manque un fait : écrire `⚠️ À VÉRIFIER : <quoi>` en tête du brouillon et le signaler. Ne jamais combler par une supposition.

## Règle 2 — rien de sensible

Un post devient public. Aucun nom de client ou de membre non public, aucun identifiant, aucun secret, aucune donnée d'infrastructure. Les captures d'écran ne montrent ni chemin personnel, ni nom d'hôte, ni clé. Toute image publiée a un texte alternatif réel.

## Règle 3 — l'humain valide, un rôle autorisé publie

- **La validation des nouveaux textes** appartient au propriétaire (ou à la personne qu'il désigne dans le projet). **La publication** est une exécution confiée au rôle désigné, sur les lignes validées dont le créneau est arrivé.
- Sans validation, rien ne part. Un agent ne s'auto-valide jamais.
- Une autorisation explicite de **réutiliser une banque de textes déjà approuvés** peut remplacer la relecture de chaque occurrence ; elle précise le projet, le rôle, les textes, les créneaux et sa fin.
- L'agent **consigne le lien du post publié** au journal du calendrier du projet au moment de la publication, et **ne republie jamais un réseau déjà consigné** : le journal empêche le doublon, pas la mémoire de l'agent.
- Un échec (session expirée, vérification anti-robot, service indisponible) **arrête ce post** et remonte au propriétaire avec sa cause. Pas de nouvelle tentative en boucle, pas de contournement par un autre canal.

## Règle 4 — ne pas doublonner l'automatisation

Certains contenus sont publiés automatiquement (par exemple des annonces de version). Le projet dit ce qui est déjà automatisé ; un contenu automatisé ne se réécrit pas à la main, et il occupe le créneau du jour.

## Cadence par défaut

**1 à 2 publications par semaine et par projet**, jamais deux le même jour. C'est un plafond, pas un quota. Si la relecture devient lourde, réduire la cadence avant de réduire la vérification.

## Où travailler

- Connaissance stable et règles du projet → `memory/` du projet.
- Calendrier, brouillons, journal des publications → `work/<role-communication>/` du projet (par exemple `CALENDAR.md`).
- Un texte validé à publier sur le site du projet, par un autre rôle → un passage (`work/passages/`).
- Les canaux de messagerie servent à **notifier** et à recevoir des corrections courtes, jamais à transporter le texte des posts.

## Créneau manqué

Le projet choisit et écrit sa règle : par défaut, un texte validé et toujours valable peut partir **jusqu'à trois jours** après son créneau ; au-delà, il attend une nouvelle date décidée par le propriétaire.
