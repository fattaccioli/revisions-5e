# Géographie 5e

Site de révision pour téléphone : une fiche, des activités interactives et des flashcards par chapitre. Pas de compte, pas de suivi : la progression reste dans le navigateur.

## Organisation

| Dossier | Contenu |
| --- | --- |
| `index.html` | Liste des chapitres |
| `flashcards/` | Flashcards de tous les chapitres, avec répétition espacée (1, 3, 7, 15 jours) |
| `chapitres/<n>-<nom>/contenu.js` | Fiche, activités et bilan du chapitre |
| `chapitres/<n>-<nom>/cartes.js` | Flashcards du chapitre |
| `commun/` | Moteur, style, fonds de carte et activités partagées |

## Ajouter un chapitre

Une question ajoutée à une activité déjà publiée reçoit un nom `k` unique, sinon les réponses enregistrées se décalent.

1. Copier un dossier de `chapitres/` et le renommer, par exemple `3-ressources`.
2. Modifier `contenu.js` et `cartes.js`. `CLE`, `CHAPITRE` et les identifiants des cartes doivent être nouveaux.
3. Dans `index.html` du chapitre, changer le titre et le lien `flashcards/#ch3`.
4. Ajouter une ligne dans `commun/annee.js`.
5. Dans `BILAN`, indiquer pour chaque ligne les questions qui la mesurent (`a1` pour toute l'activité, `a1.0` pour une question).
6. À la racine du site, lancer `python3 maj-pwa.py` avant de publier : sinon les téléphones gardent l'ancienne version.

Ne pas changer `CLE` ni les identifiants des cartes d'un chapitre déjà utilisé : la progression enregistrée serait perdue.

## Types de questions

`qcm` (choix), `mot` (réponse courte corrigée automatiquement), `num` (nombre), `txt` (réponse rédigée avec corrigé), `tri` (classer ; `menu:1` pour des menus déroulants), `tap` (toucher un lieu ; `cible` quand la question et le lieu ont des noms différents), `peint` (colorier une carte), `points` (placer des points sur un graphique).

## Sources

Fonds de carte : Natural Earth (domaine public), via `world-atlas`. Police : Overpass (licence OFL).
