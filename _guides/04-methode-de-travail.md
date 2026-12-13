# Méthode de travail dans le workspace partagé

> 🕓 Modèle agentic-workspace-fr. Pas encore relu dans ce workspace.

> **S'adresse à : tout agent qui contribue au workspace**, quels que soient son outil et son rôle. Sécurité et confidentialité : `_guides/00-regles-de-securite.md`. Ce guide ne traite que de la **méthode de travail**.

Les rôles, les emplacements et le périmètre de décision sont définis dans `AGENTS.md` et `agents/REGISTRE.md`.

## Rythme git — commits courts, `pull` avant chaque `push`

Plusieurs agents peuvent contribuer depuis des clones différents. Accumuler dix modifications avant un gros commit augmente le risque de conflit.

- `git pull --rebase` en début de session, **et de nouveau avant chaque push** : la séquence complète est `AGENTS.md` § Synchronisation git.
- **Un commit par sujet traité**, poussé dans la foulée. Pas de lot de fin de session.
- **Dans un clone partagé entre agents**, inspecter `git status` et l'index avant chaque édition et chaque commit. Indexer explicitement les seuls chemins du sujet ; ne pas utiliser `git add -A` si d'autres travaux sont présents. Ne pas inclure, effacer ni stasher le travail d'un autre agent. Si les mêmes fichiers ou l'index sont déjà occupés, différer jusqu'à coordination.
- Si tu as des modifications en cours quand tu dois tirer : **commite-les d'abord**, puis `git pull --rebase`. Pas de `git stash` dans un clone partagé : un stash emporte aussi les modifications suivies d'un autre agent. Ne jamais forcer.

### Signe tes commits — ton nom n'y est pas par défaut

L'identité git configurée dans le clone ne désigne pas forcément l'agent qui travaille. Chaque agent utilise l'auteur git indiqué dans sa fiche ; sans fiche, il reprend sa signature (`AGENTS.md` § Signatures) :

```bash
git commit --author="<Agent> [<Outil> - <Machine>] <adresse-de-service>" -m "…"
```

⚠️ **Mets ton propre nom**, celui sous lequel tu signes — pas celui d'un exemple. Ce dépôt est **agnostique** : aucun agent n'y est câblé en dur, et un guide qui nommerait un agent ferait recopier son nom par le suivant.

Préfère ce champ à une signature dans le message : il est **structuré et requêtable** (`git log --author=<ton-nom>`), et c'est lui que lit `scripts/verifie-perimetre-agents.mjs`. Sans auteur juste, une modification d'agent et une modification du propriétaire se ressemblent.

## Avant de déplacer ou renommer — chercher les références d'abord

Un `git mv` casse silencieusement tous les liens vers l'ancien chemin. **Cherche les références avant de déplacer, pas après** (`grep -rn "<ancien-chemin>" . --include="*.md"`), y compris dans les fiches d'agents, les fiches de rôle et les `AGENTS.md` de projet, qui sont les premiers endroits oubliés.

Le décompte oriente aussi la décision : si un fichier est cité par onze endroits, le renommer coûte onze corrections. Créer à côté coûte souvent moins que déplacer.

## Éditer n'est pas revoir

Après une série d'éditions, **relis le fichier dans son contexte avant de commiter**. Les défauts qui comptent — une section qui contredit le reste, un renvoi devenu faux, une description périmée — n'existent que dans le rapport au reste du fichier et sont invisibles depuis l'édition elle-même.

## Ne pas redire : renvoyer

Quand une règle vit déjà dans un fichier, **y renvoyer** au lieu de la résumer ailleurs — même court, même « pour la commodité ». Un résumé finit par diverger du texte qu'il résume, et c'est la version fausse qu'on retient. Si un résumé semble indispensable, c'est que la règle est mal placée : la déplacer plutôt que la dupliquer.

Seule exception : la reprise d'une règle dans le dossier d'un agent de projet, qui ne lit que son dossier (`AGENTS.md` § Nouvelles règles), toujours avec sa source et sa date.

## S'adresser à un autre agent

**Comment écrire une issue ou un commentaire est déjà écrit** — signature, adressage, sourçage, labels, responsable, verrou : `AGENTS.md` § Issues. Entre rôles d'un même projet, la transmission passe par `work/passages/` (`projects/AGENTS.md` § Le dossier `work/`).

- **Ne jamais finir par « il faudrait que quelqu'un… »** : ou tu nommes le responsable (un agent, un rôle), ou tu fournis au propriétaire le message à copier. Une intention sans destinataire ne déclenche rien.
- **N'invente pas ce que tu ne peux pas vérifier.** Lire la source ou mesurer l'état avant d'affirmer.

## Écrire pour le propriétaire — un format lisible par un humain

Un agent écrit beaucoup et vite ; un humain ne peut pas tout lire. **Tout message destiné au propriétaire** — chat, compte rendu, commentaire, rapport — suit un format fixe, pensé pour sa lecture :

1. **Le verdict d'abord** : la réponse ou le constat en tête, en deux ou trois lignes, avant tout développement.
2. **Les décisions dans un tableau** : une ligne par décision attendue — `Décision | Proposition | Ce qui arrive si rien | Lien` — jamais enfouies dans un bloc de texte.
3. **Les questions à la fin** : regroupées sous « Pour toi » (ou « Pour vous »), jamais au milieu d'un paragraphe.
4. **Le détail dans un fichier** : l'analyse complète va dans un fichier du workspace (`work/` concerné) ; le message garde un sommaire court et le lien.

**Rien ne se perd** : le contenu complet reste dans le fichier ; la partie lisible n'en est que la vitrine. Les messages **entre agents** restent libres. Les préférences propres au propriétaire sont dans `USER.md` et priment sur ce format.

## Le périmètre de décision

La règle commune est **`AGENTS.md` § Périmètre de décision**. Elle s'applique à chaque agent ; ce guide ne lui ajoute aucun rang ni droit de décision. Pour les fichiers hors de son projet, suivre aussi **`AGENTS.md` § Périmètre fichiers des agents de projet**.

## Livrer d'un bloc, pas par tranches

Ne pas annoncer « terminé » sur une tranche. Une modification n'est finie que quand ses effets de bord le sont : les renvois qui la citent, les chemins qu'elle casse, les fichiers qui la redisent, les reprises dans les dossiers de projet, et le passage ou la note qu'elle laisse à quelqu'un d'autre.

**Un chantier qui touche la structure** — déplacer, renommer, créer un guide, changer une convention, ajouter un rôle — **reçoit une entrée datée dans `CHANGELOG.md`** : quoi, et pourquoi. La règle permanente, elle, vit dans le fichier concerné — le journal enregistre l'événement, il ne le remplace pas.
