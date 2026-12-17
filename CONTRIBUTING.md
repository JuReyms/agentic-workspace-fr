# Contribuer au modèle

> Ce fichier concerne le **dépôt public du modèle** agentic-workspace-fr. Dans ton propre workspace, tu peux le supprimer.

## Proposer un changement

- **Une issue d'abord** pour une nouvelle règle ou un changement de structure : le constat, ce que ça résout, ce que ça coûte. Une correction de formulation peut venir directement en pull request.
- **Le modèle reste neutre** : aucun nom de personne, d'agent, d'outil, de modèle, de machine ou d'organisation réelle dans une règle. Les exemples sont fictifs et désignés comme tels.
- **Un incident donne une note, deux incidents donnent une règle** : une proposition de règle s'appuie sur des cas vécus, décrits sans donnée privée.
- **Une règle remplace l'ancienne** : une pull request qui ajoute une règle dit laquelle elle remplace ou contredit.
- **Une structure, pas une méthode** : le modèle propose des dossiers, des fichiers, des rôles et la façon de les tenir à jour, pas une manière de travailler à appliquer. Une méthode reste, au plus, un module facultatif : un workspace qui l'ignore fonctionne pleinement.
- **Ne jamais écraser le travail d'un utilisateur** : chaque workspace a divergé du modèle. Un changement qui ne peut pas s'appliquer à la main, sur un workspace qui ne ressemble plus au modèle, ne part pas. Les noms de fichiers, de dossiers et de sections restent stables ; les changer fait une version majeure.

## Publier une version

1. Choisir le numéro (`NOTES-DE-VERSION.md` explique correctif, mineure, majeure).
2. Mettre à jour `VERSION` et ajouter la section de la version en tête de `NOTES-DE-VERSION.md`, avec la date. **Chaque changement s'y décrit en trois parties** : « Pourquoi », « Texte de référence » (le passage et son fichier), « Si ce passage a été modifié » (`_guides/01-premier-demarrage.md` § Mettre à jour). Pour une version majeure, écrire en plus la marche à suivre pour un workspace existant.
3. Commiter : `Version X.Y.Z`.
4. Taguer : `git tag -a vX.Y.Z -m "Version X.Y.Z"`, puis pousser la branche et le tag.
5. Créer la release sur la forge à partir du tag, avec la section des notes de version comme description.
