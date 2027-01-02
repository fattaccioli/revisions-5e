# Révisions 5e

Sites de révision pour téléphone, une matière par dossier.

- [Géographie](geographie/)
- [Français : Yvain ou le Chevalier au lion](francais/yvain/) : flashcards (`cartes.js`) classées par chapitre (`sommaire.js`). La page réutilise le moteur et le style de `geographie/commun/`. Ne pas changer les identifiants des cartes : la progression serait perdue.
- [Je décris](francais/yvain/decrire/) : décrire un personnage en quatre phrases (qui, caractère, preuve, rôle), sur quatre niveaux. Contenu dans `personnages.js`, moteur dans `decrire.js`. L’appli ne corrige pas les phrases : l’élève compare avec un modèle et coche quatre critères.
- [Italien](italien/) : passé composé, grandes familles (avec cartes), ordinaux et siècles. Même organisation que la géographie, dont il réutilise le moteur et le style. `commun/cartes-italie.js` contient la liste des familles et les cartes, `commun/geo-italie.js` les limites des régions (ISTAT, CC BY, via openpolis/geojson-italy, simplifiées ; garder la mention).

## Application (PWA)

Le site s'installe sur l'écran d'accueil et marche sans réseau. `manifest.webmanifest` décrit l'application, `sw.js` garde les fichiers en mémoire, `pwa.js` est à inclure dans chaque page.

Après chaque modification, lancer `python3 maj-pwa.py` avant de publier : il met à jour `fichiers.js` (liste des fichiers et version). Sans cela, les téléphones gardent l'ancienne version.
