# Module — sites web

> 🕓 Modèle agentic-workspace-fr. Module **optionnel** : il ne s'applique que s'il est marqué actif dans `MEMORY.md` § Modules actifs.

> **S'adresse à : tout rôle qui intervient sur un site du propriétaire** (édition, publication, référencement). Chaque dossier de site **reprend** ces règles en version courte mais complète, avec la source et la date, car un agent de projet ne lit que son dossier. Ce qui est propre à un site (outil de publication, extensions, droits constatés) vit dans son dossier de projet, et seulement là.

## Accès et rôle de l'agent sur le site

- **Un compte dédié par agent ou par rôle**, jamais le compte administrateur du propriétaire. Le propriétaire reste administrateur et décide de tout changement de droits.
- **Les droits du compte, constatés et datés, s'écrivent dans le dossier du projet**, avec ce qu'ils permettent et ce qu'ils ne permettent pas. Une capacité technique ne vaut pas accord pour une action qui exige une validation.
- **Réglages globaux** (thème, extensions, référencement global, redirections en masse, permaliens, rôles) : **accord du propriétaire avant toute modification**. Les consulter, oui ; les changer, non. Une erreur sur un réglage global ne se voit pas sur une page, elle se voit dans les moteurs de recherche.
- **Pas d'achat** : une fonction payante absente ne se règle pas par un achat. On cherche une autre voie, ou on y renonce, et on l'écrit comme une contrainte du projet.

## Republier une page existante

- **Ne jamais remplacer le contenu entier** d'une page publiée pour y mettre un nouveau texte. On modifie bloc par bloc, et les médias restent en place.
- **Avant publication, compter les médias** de la page : nombre d'images avant, nombre après. Un écart est une régression, pas un détail.
- **Vérifier la page publiée comme un lecteur** : les images sont là, à leur place, et le texte se lit. Le code source, la méta-description et le code HTTP ne suffisent pas.

## Liens

- **Liens externes** : le projet choisit et écrit sa règle (même onglet ou nouvel onglet) ; elle s'applique à tout ce qui est publié, et une page reprise en profite au passage.
- **Maillage interne** : chaque page publiée porte un à trois liens utiles vers d'autres pages du site, dans une phrase naturelle. Une page parente renvoie vers ses pages filles, et chaque page fille vers sa parente.

## Images

- Utiliser la version retouchée quand le propriétaire en fournit une (le projet dit où la trouver) ; sinon, dire clairement que la photo part brute.
- Aucun traitement d'image appliqué en silence : au plus un redimensionnement pour le web, signalé.
- Toute image a un texte alternatif réel.

## Suivi des changements

- **Chaque changement notable** (publication, réécriture en série, correction technique, changement de modèle de page) **se note avec sa date** dans le journal du projet, et, si le propriétaire utilise un outil de statistiques qui le permet, dans ses annotations. C'est ce qui permet de relire une courbe avec les causes en face.
- **Un audit** (référencement, accessibilité, performance) produit un rapport daté dans `work/` et un **registre de recommandations** dans le projet : une ligne par recommandation, avec un identifiant stable, une priorité, la preuve datée, le rôle responsable, un statut (`proposée`, `acceptée`, `refusée`, `faite`, `faite (à vérifier)`) et une date de contrôle.

## Transmission entre rôles

Sur un projet où un rôle rédige et un autre publie, **le rôle site web ne publie qu'un texte validé reçu par passage** (`work/passages/`), et note l'adresse publiée dans la réponse du passage.
