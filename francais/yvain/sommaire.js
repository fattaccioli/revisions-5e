// Le sommaire, dans l’ordre du guide de lecture : [adresse après #, titre, test qui choisit les cartes]
const SOMMAIRE=[
['personnages','Les personnages',c=>c[1]=='Personnages'],
['ch1','1. Le récit de Calogrenant',c=>c[1]=='Chapitre 1'],
['ch2','2. Yvain à la fontaine périlleuse',c=>c[1]=='Chapitre 2'],
['ch3','3. Le mariage d’Yvain',c=>c[1]=='Chapitre 3'],
['ch4','4. Le roi Arthur à la fontaine merveilleuse',c=>c[1]=='Chapitre 4'],
['ch5','5. La folie d’Yvain',c=>c[1]=='Chapitre 5'],
['ch6','6. La défaite du comte Alier',c=>c[1]=='Chapitre 6'],
['ch7','7. Le lion reconnaissant',c=>c[1]=='Chapitre 7'],
['ch8','8. Lunete au bûcher',c=>c[1]=='Chapitre 8'],
['ch9','9. Harpin de la Montagne',c=>c[1]=='Chapitre 9'],
['ch10','10. Seul contre trois',c=>c[1]=='Chapitre 10'],
['ch11','11. Les sœurs ennemies',c=>c[1]=='Chapitre 11'],
['ch12','12. L’étrange château de Pire Aventure',c=>c[1]=='Chapitre 12'],
['ch13','13. Les fils du nétun',c=>c[1]=='Chapitre 13'],
['ch14','14. Yvain et Gauvain',c=>c[1]=='Chapitre 14'],
['ch15','15. Le calme après la tempête',c=>c[1]=='Chapitre 15'],
['mots','Tous les mots difficiles',c=>c[0].startsWith('yv-v-')],
['comprendre','Comprendre le roman',c=>c[1]=='Comprendre'],
['tout','Toutes les cartes',()=>true]
];
