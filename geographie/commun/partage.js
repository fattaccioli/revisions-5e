// Raccourcis et activités utilisés dans plusieurs chapitres
const IDH_MED={'Algérie':.74,'Égypte':.69,'Espagne':.88,'France':.89,'Grèce':.87,'Italie':.87,'Libye':.72,'Maroc':.63,'Syrie':.59,'Tunisie':.72,'Turquie':.76};
const IDH_MONDE={'Égypte':.69,'États-Unis':.92,'France':.89,'Inde':.61,'Italie':.87,'Nigéria':.51,'Turquie':.76};
// Tous les pays et toutes les villes du cours à situer sur le planisphère (les pays d'abord, puis les villes)
const LIEUX_MONDE=['Inde','Chine','Nigéria','États-Unis','France','Italie','Turquie','Égypte','Marseille','Le Caire','Lagos','Mumbai'];
const vf=(q,v,e)=>({t:'qcm',q,o:['Vrai','Faux'],c:v?0:1,e});
const def=(q,m)=>({t:'txt',q,m,r:3});
const NIGERIA={id:'a11',s:'',n:'Tracer une courbe : le Nigéria',i:'',q:[
 {t:'points',q:'Place chaque point, puis valide',l:[[1960,45],[2000,126],[2010,167],[2020,214],[2025,240],[2050,377.5]]},
 {t:'num',q:'Par combien la population a-t-elle été multipliée entre 1960 et 2025 ? (arrondis à l’unité)',v:5,u:'fois',e:'240 ÷ 45 ≈ 5,3 : un peu plus de 5 fois.'},
 {t:'txt',q:'Décris l’évolution en une phrase, avec deux chiffres et deux dates.',m:'« La population du Nigéria a fortement augmenté, de 45 millions d’habitants en 1960 à 240 millions en 2025. »',r:4}]};
const TRANSITION={id:'a12',s:'',n:'La transition démographique',i:'Ce schéma montre l’évolution d’un pays imaginaire.',g:'transition',q:[
 {t:'qcm',q:'Quelle courbe montre la natalité ?',o:['La courbe 1 (trait plein)','La courbe 2 (tirets)'],c:0,e:'La natalité reste forte plus longtemps. La courbe 2 montre la mortalité.'},
 {t:'qcm',q:'Comment s’appelle l’espace entre les deux courbes ?',o:['Le taux de fécondité','L’accroissement naturel','L’IDH'],c:1,e:'C’est la différence entre natalité et mortalité.'},
 {t:'qcm',q:'Que se passe-t-il pendant la transition ?',o:['La natalité baisse d’abord : la population diminue','Les deux taux baissent exactement en même temps','La mortalité baisse d’abord : la population augmente vite'],c:2,e:'Il y a beaucoup de naissances et de moins en moins de décès.'},
 {t:'tri',q:'Place ces deux pays imaginaires',cats:['Avant','Pendant','Après'],l:[['Pays A : 37 ‰ et 12 ‰',1],['Pays B : 10 ‰ et 9 ‰',2]],e:'A : natalité forte, mortalité déjà basse. B : les deux taux sont faibles.'}]};
const UE_USA={id:'a13',s:'',n:'Comparer deux courbes',i:'Une courbe représente les États-Unis, l’autre l’Union européenne. Valeurs approximatives, d’après le cahier.',g:'ueus',q:[
 {t:'qcm',q:'Quelle courbe représente les États-Unis ?',o:['La courbe A','La courbe B'],c:1,e:'Les États-Unis sont moins peuplés que l’UE, mais leur population continue d’augmenter.'},
 {t:'qcm',q:'Pourquoi une partie des courbes est-elle en pointillés ?',o:['Ce sont des projections','Les chiffres sont faux','La population a disparu'],c:0,e:'Ce sont des prévisions, pas des mesures.'},
 {t:'qcm',q:'Vers quelle année la courbe A atteint-elle son maximum ?',o:['2000','2030','2100'],c:1,e:'Ensuite, elle diminue lentement.'},
 {t:'qcm',q:'De combien la courbe B augmente-t-elle entre 1950 et 2015 ?',o:['Environ 50 millions','Environ 165 millions','Environ 325 millions'],c:1,e:'De 160 à 325 millions, soit environ 165 millions.'},
 {t:'qcm',q:'Pourquoi la courbe B continue-t-elle de monter ?',o:['Grâce à une très forte natalité','Parce que les gens ne meurent plus','Surtout grâce à l’immigration'],c:2,e:'L’immigration compense la faible natalité.'}]};
