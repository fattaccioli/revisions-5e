// Garde seulement les cartes de la partie choisie dans le sommaire, en un seul paquet
{const g=CARTES.filter(PARTIE[2]);g.forEach(c=>c[1]=PARTIE[1]);CARTES.splice(0,CARTES.length,...g)}
