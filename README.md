# Révisions 5e

Sites de révision pour téléphone, une matière par dossier.

- [Géographie](geographie/)
- [Français : Yvain ou le Chevalier au lion](francais/yvain/) : flashcards (`cartes.js`) classées par chapitre (`sommaire.js`). La page réutilise le moteur et le style de `geographie/commun/`. Ne pas changer les identifiants des cartes : la progression serait perdue.

## Application (PWA)

Le site s'installe sur l'écran d'accueil et marche sans réseau. `manifest.webmanifest` décrit l'application, `sw.js` garde les fichiers en mémoire, `pwa.js` est à inclure dans chaque page.

Après chaque modification, lancer `python3 maj-pwa.py` avant de publier : il met à jour `fichiers.js` (liste des fichiers et version). Sans cela, les téléphones gardent l'ancienne version.
