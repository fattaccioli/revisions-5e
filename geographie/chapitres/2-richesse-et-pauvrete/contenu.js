// Contenu du chapitre 2 : fiche, activités, bilan
const TITRE='Richesse et pauvreté dans le monde', SOUS='Chapitre 2, avec les rappels du chapitre 1';
const CLE='geo5e-ch2-v1';
const CHAPITRE='ch2', PDF=[['controle-blanc.pdf','Contrôle blanc : 50 minutes, sur 20'],['fiche-et-activites.pdf','Fiche et activités (13 pages)'],['corrige.pdf','Corrigé de la fiche (5 pages)']];
const FICHE=`<h1>L’essentiel du chapitre 2</h1>
<p><b>Question :</b> quelles sont les inégalités de richesse dans le monde ?</p>
<p><b>Réponse :</b> elles existent à toutes les échelles : entre les pays, à l’intérieur des pays et à l’intérieur des villes.</p>
<h3>Les mots à connaître</h3>
<p><b>IDH.</b> Indice de 0 à 1 qui mesure le développement d’un pays : PIB par habitant, espérance de vie, éducation. Plus il est proche de 1, plus le pays est développé.</p>
<p><b>PIB par habitant.</b> Revenu annuel moyen par habitant.</p>
<p><b>Pays développé.</b> Pays riche : l’espérance de vie et la scolarisation y sont élevées.</p>
<p><b>Pays en développement.</b> Pays plus pauvre : l’accès aux soins et à l’école y est plus difficile.</p>
<p><b>Pays émergent.</b> Pays qui connaît un développement économique et une amélioration des conditions de vie.</p>
<p><b>PMA (pays les moins avancés).</b> Pays les plus pauvres du monde, qui doivent encore satisfaire les besoins de base de leur population.</p>
<p><b>Échelle.</b> Niveau auquel on observe : mondial, régional, national, local. Sur une carte, c’est aussi le rapport entre la distance sur la carte et la distance réelle.</p>
<p><b>Transition démographique (chapitre 1).</b> Passage d’une forte natalité et d’une forte mortalité à une faible natalité et une faible mortalité. La mortalité baisse en premier : pendant ce temps, la population augmente vite.</p>
${DIFF}
<h3>I. Une fracture Nord-Sud</h3>
<p>Les pays développés se trouvent surtout au Nord, les pays en développement surtout au Sud.</p>
<p><b>Attention au piège :</b> « Nord » et « Sud » parlent ici de richesse. L’Inde, l’Égypte et le Nigéria sont au nord de l’équateur, mais font partie des « Suds ».</p>
<h3>II. Des « Nords » et des « Suds »</h3>
<p><b>Parmi les pays développés :</b> l’Europe de l’Ouest est plus développée que l’Europe de l’Est.</p>
<p><b>Parmi les pays en développement :</b> les pays émergents (Inde, Turquie) se développent vite, alors que les PMA (en Afrique centrale, par exemple) restent très pauvres.</p>
<h3>III. Des inégalités à toutes les échelles</h3>
<table><tr><th>Lieu</th><th>Type de pays</th><th>À retenir</th></tr>
<tr><td><b>Italie</b><br>pays</td><td>Développé<br>IDH de plus de 0,8</td><td>Nord riche, Sud plus pauvre</td></tr>
<tr><td><b>Turquie</b><br>pays</td><td>Émergent<br>IDH de 0,7 à 0,8</td><td>Ouest riche, Est pauvre</td></tr>
<tr><td><b>Marseille</b><br>ville</td><td>Développé (France)</td><td>Nord pauvre : plus de 40 % de pauvreté dans plusieurs arrondissements. Sud plus riche.<br>Revenu médian en 2009 : 296 € par mois à Kalliste (nord), 3 374 € à La Cadenelle (sud)</td></tr>
<tr><td><b>Le Caire</b><br>ville</td><td>En développement (Égypte)<br>IDH de 0,5 à 0,7</td><td>Tours de luxe (Nile City) à côté d’habitants sans eau courante ni électricité</td></tr></table>`;
const ACTIVITES=[
{id:'a1',s:'Séance 1 : les mots et les lieux',n:'Définir',i:'Écris ta définition, puis compare avec le modèle.',q:[
 def('IDH (avec ses trois critères)','Indice de 0 à 1 qui mesure le développement d’un pays à partir du PIB par habitant, de l’espérance de vie et de l’éducation.'),
 def('Pays émergent','Pays qui connaît un développement économique et une amélioration des conditions de vie.'),
 def('PMA','Pays les plus pauvres du monde, qui doivent encore satisfaire les besoins de base de leur population.'),
 def('Taux de natalité (attention à l’unité)','Nombre de naissances par an pour 1 000 habitants. Il s’écrit en ‰, pas en %.'),
 def('Accroissement naturel','Différence entre le taux de natalité et le taux de mortalité.'),
 def('Transition démographique','Passage d’une forte natalité et d’une forte mortalité à une faible natalité et une faible mortalité.')]},
{id:'a2',s:'',n:'Localiser sur le planisphère',i:'Fais glisser la carte avec le doigt pour voir tous les continents.',q:[
 {t:'tap',map:'monde',q:'Touche le bon endroit',l:LIEUX_MONDE},
 {t:'peint',map:'monde',q:'Colorie les pays selon leur IDH',idh:IDH_MONDE,cols:[['R','Développé (plus de 0,8)'],['O','Les autres']],e:'Seuls les pays dont l’IDH dépasse 0,8 sont en rouge : États-Unis, France, Italie.'}]},
{id:'a3',s:'',n:'Vrai ou faux ?',i:'',q:[
 vf('Un pays dont l’IDH est de 0,9 est un pays pauvre.',0,'Plus l’IDH est proche de 1, plus le pays est développé.'),
 {...vf('L’Inde est dans l’hémisphère Sud.',0,'Elle est dans l’hémisphère Nord, mais elle fait partie des « Suds ».'),g:'equateur'},
 vf('Tous les pays du « Sud » ont le même niveau de développement.',0,'Les pays émergents se développent vite, les PMA restent très pauvres.'),
 {...vf('Dans un pays développé, tout le monde est riche.',0,'À Marseille, plusieurs arrondissements ont plus de 40 % de pauvreté.'),g:'marseille'},
 {...vf('En Turquie, les régions les plus riches sont à l’Est.',0,'Elles sont à l’Ouest.'),g:'turquie'},
 vf('La population des pays pauvres augmente plus vite que celle des pays développés.',1,'Ils sont au début de leur transition démographique.')]},
{id:'a4',s:'Séance 2 : les documents',n:'Lire une carte : la Turquie',i:'Cette carte est redessinée d’après le doc 3 du cahier.',g:'turquie',q:[
 {t:'qcm',q:'Quel indicateur la carte utilise-t-elle ?',o:['L’IDH','Le PIB par habitant','Le taux de pauvreté'],c:1,e:'La légende donne le PIB par habitant, en dollars par an.'},
 {t:'qcm',q:'Que représentent les régions en rouge ?',o:['Les régions les plus riches','Les régions les plus peuplées','Les régions pauvres'],c:0,e:'Plus de 18 000 dollars par habitant et par an.'},
 {t:'qcm',q:'Où se trouve Istanbul ?',o:['À l’est, dans une région pauvre','Au centre, dans une région intermédiaire','Au nord-ouest, dans une région riche'],c:2,e:'Istanbul est dans la région de Marmara, au nord-ouest.'},
 {t:'txt',q:'Décris la fracture en une phrase, avec deux chiffres de la légende.',m:'« À l’Ouest, le PIB par habitant dépasse 18 000 dollars par an, alors qu’à l’Est il est inférieur à 9 000 dollars : c’est une fracture Est-Ouest. »',r:4}]},
{id:'a14',s:'',n:'Nord et Sud : les continents et les pays',i:'« Nord » veut dire pays développés, « Sud » veut dire pays émergents ou en développement.',g:'nordsud',q:[
 {t:'qcm',q:'Où se trouvent la plupart des pays développés ?',o:['Au nord de l’équateur','Au sud de l’équateur','Sur l’équateur'],c:0,e:'Ils sont surtout en Amérique du Nord, en Europe et dans une partie de l’Asie. C’est pour cela qu’on parle de « Nord ».'},
 {t:'tri',q:'Ce continent compte-t-il surtout des pays du Nord ou du Sud ?',cats:['Nord','Sud'],l:[['Europe',0],['Afrique',1],['Asie',1]],e:'En Asie, quelques pays sont développés, comme le Japon. Mais la plupart des pays d’Asie sont émergents ou en développement.'},
 {t:'tri',q:'Ce pays fait-il partie du Nord ou du Sud ?',cats:['Nord','Sud'],l:[['France',0],['Inde',1],['États-Unis',0],['Nigéria',1],['Égypte',1],['Australie',0]],e:'Regarde la couleur, pas la position : l’Australie est au sud de l’équateur, mais c’est un pays développé, donc du « Nord ».'},
 {t:'qcm',q:'L’Inde, l’Égypte et le Nigéria sont au nord de l’équateur. Pourquoi dit-on qu’ils font partie des « Suds » ?',o:['Parce qu’il y fait chaud','Parce qu’ils sont moins développés','Parce qu’ils sont très grands'],c:1,e:'« Nord » et « Sud » parlent ici de développement, pas de position sur la carte.'}]},
{id:'a15',s:'',n:'Nord et Sud : les villes',i:'Regarde la couleur du pays où se trouve chaque ville.',g:'villes',q:[
 {t:'tri',q:'Cette ville est-elle dans un pays du Nord ou du Sud ?',cats:['Nord','Sud'],l:[['Marseille',0],['Le Caire',1],['Lagos',1],['Mumbai',1]],e:'Marseille est en France, un pays développé. Le Caire est en Égypte, Lagos au Nigéria et Mumbai en Inde.'},
 {t:'qcm',g:'marseille',q:'À Marseille, où se trouvent les arrondissements les plus pauvres ?',o:['Au nord et au centre','Au sud','À l’est'],c:0,e:'Ils sont en rouge : plus de 40 % des habitants y sont pauvres.'},
 {t:'tri',q:'Ces deux lieux de Marseille sont-ils au nord ou au sud de la ville ?',cats:['Nord de la ville','Sud de la ville'],l:[['Kalliste',0],['La Cadenelle',1]],e:'Kalliste est dans un arrondissement pauvre, au nord. La Cadenelle est dans un arrondissement plus riche, au sud.'},
 {t:'qcm',q:'Attention au piège : à Marseille, le nord de la ville est…',o:['plus riche que le sud','plus pauvre que le sud','aussi riche que le sud'],c:1,e:'C’est l’inverse du monde, où le « Nord » est le plus riche. Lis toujours la légende avant de répondre.'},
 {t:'qcm',k:'caire',g:'caire',q:'Au Caire, où se trouve le quartier pauvre de Ramlet Bulaq ?',o:['Très loin des tours de luxe','Juste à côté des tours de luxe','De l’autre côté du Nil'],c:1,e:'Il est au pied des tours Nile City, de l’autre côté de la rue. Ses habitants n’ont ni eau courante ni électricité.'}]},
{id:'a16',s:'',n:'Nord et Sud dans un pays : l’Italie',i:'Cette carte est redessinée d’après le doc 2 du cahier.',g:'italie',q:[
 {t:'qcm',q:'Où se trouvent les régions les plus riches ?',o:['Au nord','Au sud','Dans les îles'],c:0,e:'Elles sont en rouge, par exemple autour de Milan.'},
 {t:'tri',q:'Cette ville est-elle dans une région riche ou plus pauvre ?',cats:['Riche','Plus pauvre'],l:[['Milan',0],['Naples',1],['Palerme',1]],e:'Milan est au nord. Naples et Palerme sont au sud.'},
 {t:'txt',q:'Décris la fracture en une phrase, avec deux chiffres de la légende.',m:'« En Italie, le PIB par habitant dépasse 28 800 euros par an dans plusieurs régions du Nord, alors qu’il est inférieur à 17 800 euros dans le Sud : c’est une fracture Nord-Sud. »',r:4}]},
{id:'a5',s:'',n:'L’enquête des deux pays',i:'Ces deux pays sont inventés.',h:'<table><tr><th></th><th>Pays A</th><th>Pays B</th></tr><tr><td>IDH</td><td>0,45</td><td>0,92</td></tr><tr><td>Natalité</td><td>37 ‰</td><td>10 ‰</td></tr><tr><td>Mortalité</td><td>12 ‰</td><td>9 ‰</td></tr></table><br>',q:[
 {t:'qcm',q:'Quel pays est développé ?',o:['Le pays A','Le pays B'],c:1,e:'Son IDH est de 0,92, proche de 1. Le pays A (0,45) est en développement.'},
 {t:'num',q:'Accroissement naturel du pays A ?',v:25,u:'‰',e:'37 − 12 = 25 ‰'},
 {t:'num',q:'Accroissement naturel du pays B ?',v:1,u:'‰',e:'10 − 9 = 1 ‰'},
 {t:'qcm',q:'Lequel a terminé sa transition démographique ?',o:['Le pays A, car sa natalité est forte','Le pays B, car sa natalité et sa mortalité sont faibles','Les deux'],c:1,e:'À la fin de la transition, les deux taux sont faibles.'},
 {t:'tri',q:'À quel pays correspond chaque défi ?',cats:['Pays A','Pays B'],l:[['Construire des écoles',0],['Payer les retraites',1],['Nourrir toute la population',0],['Trouver assez d’actifs',1],['Vacciner et soigner beaucoup d’enfants',0]],e:'A : une population jeune qui augmente vite. B : une population qui vieillit.'}]},
{id:'a6',s:'',n:'Le zoom : trois échelles',i:'',q:[
 {t:'tri',q:'À quelle échelle se trouve chaque inégalité ?',cats:['Monde','Pays','Ville'],l:[['La France a un IDH de plus de 0,8, l’Égypte de 0,5 à 0,7',0],['Le nord de l’Italie est plus riche que le sud',1],['Kalliste et La Cadenelle, à Marseille',2],['L’Ouest et l’Est de la Turquie',1],['Les tours Nile City et le quartier à leurs pieds',2],['Les pays émergents et les PMA',0]],e:'Les inégalités existent à toutes les échelles : c’est l’idée centrale du chapitre.'},
 {t:'txt',g:'deuxvilles',q:'Donne un exemple précis à l’échelle d’une ville, avec un chiffre ou un fait.',m:'À Marseille, en 2009, le revenu médian était de 3 374 € par mois à La Cadenelle et de 296 € à Kalliste.',r:4}]},
{id:'a7',s:'Séance 3 : rédiger',n:'Deux villes, deux inégalités',i:'Astuce : tu peux dicter avec le micro du clavier de l’iPhone, puis relire et corriger.',q:[
 {t:'txt',g:'deuxvilles',q:'Compare Marseille et Le Caire en 5 lignes : un point commun, une différence.',r:8,mots:['Marseille','Caire'],m:'<b>Point commun :</b> des riches et des pauvres vivent dans la même ville.<br><b>Différences possibles :</b> à Marseille, l’inégalité oppose des quartiers éloignés de plusieurs kilomètres (Nord et Sud) ; au Caire, elle se voit dans un même quartier : il suffit de traverser la rue. Au Caire, les plus pauvres du quartier étudié n’ont ni eau courante ni électricité.'}]},
{id:'a8',s:'',n:'Réponse longue',i:'',q:[
 {t:'txt',q:'En 10 à 12 lignes, montre que les inégalités de richesse existent à toutes les échelles.',r:14,mots:['fracture Nord-Sud','IDH','émergent','PMA','échelle'],m:'<b>Exemple de début :</b> « Les inégalités de richesse existent à toutes les échelles. À l’échelle mondiale, une fracture Nord-Sud sépare les pays développés, dont l’IDH est élevé, des pays en développement. »',ck:['une phrase d’introduction qui répond à la question','le monde : fracture Nord-Sud et IDH','les Suds : pays émergents et PMA','un pays : Italie ou Turquie, avec le sens de la fracture','une ville : Marseille ou Le Caire, avec un fait précis']}]},
{id:'a9',s:'',n:'Le lien entre les deux chapitres',i:'',q:[
 {t:'txt',q:'En 6 lignes, explique pourquoi une forte croissance démographique rend le développement d’un pays pauvre plus difficile. Appuie-toi sur le Nigéria.',r:9,mots:['Nigéria','population','pauvreté'],m:'Vérifie que ta réponse contient ces idées :',ck:['la population est passée de 45 millions en 1960 à 240 millions en 2025','elle est très jeune : 60 % ont moins de 24 ans','il faut donc plus d’écoles, de soins, d’emplois et de nourriture','les villes comme Lagos grandissent plus vite que les routes','il est donc plus difficile de réduire la pauvreté']}]},
{id:'a10',s:'Séance 4 : cartes et courbes',n:'Le Nord et le Sud en Méditerranée',i:'',q:[
 {t:'tap',map:'med',q:'Touche le bon endroit',l:['France','Égypte','Turquie','Espagne','Algérie','Grèce','Libye','Italie','Syrie','Maroc','Tunisie','Marseille','Le Caire','Istanbul','Rome','Alger']},
 {t:'peint',map:'med',q:'Colorie les pays selon leur IDH',idh:IDH_MED,cols:[['R','Plus de 0,8'],['O','0,7 à 0,8'],['J','0,5 à 0,7']],e:'L’Égypte (0,69) est juste sous le seuil de 0,7 : elle est en jaune.'}]},
{id:'a17',s:'',n:'Nord ou Sud en Méditerranée ?',i:'',g:'medit',q:[
 {t:'tri',cle:'a10.2',q:'Nord ou Sud économique ?',cats:['Nord','Sud'],l:[['Turquie',1],['Grèce',0],['Tunisie',1],['Espagne',0],['Égypte',1],['Italie',0]],e:'Voici la limite Nord-Sud, d’après la carte du cahier (2015) :',fin:'limite'}]},
{id:'a18',s:'',n:'Lire une carte : la limite Nord-Sud',i:'Cette carte est redessinée d’après le doc 1 du cahier.',g:'limite',q:[
 {t:'qcm',cle:'a10.3',q:'La Turquie est à la même latitude que l’Espagne. Pourquoi est-elle du côté Sud ?',o:['Parce qu’elle est en Asie','Parce que c’est un pays émergent, moins développé','Parce qu’il y fait plus chaud'],c:1,e:'La limite sépare des niveaux de développement, pas des latitudes.'},
 {t:'qcm',cle:'a10.4',q:'En Méditerranée, les pays développés se trouvent surtout sur…',o:['la rive nord','la rive sud','la rive est'],c:0,e:'Les pays en développement sont surtout sur les rives sud et est.'}]},
NIGERIA,TRANSITION,UE_USA];
// Chaque ligne du bilan : [texte, questions qui la mesurent ('a1' = toute l'activité), remarque]
const BILAN=[['Chapitre 2',[
 ['définir IDH, pays émergent et PMA','a1.0 a1.1 a1.2 a3.0 a5.0'],
 ['expliquer la fracture Nord-Sud','a2.1 a3.1 a10.2 a10.3 a10.4 a14 a15.0'],
 ['expliquer pourquoi on dit « les Nords » et « les Suds »','a3.2 a3.3 a6.0'],
 ['donner un exemple dans un pays et un dans une ville','a3.4 a4.3 a6.1 a7 a8 a15.2 a15.3 a15.caire a16.1 a16.2'],
 ['lire une carte avec sa légende','a4.0 a4.1 a4.2 a10.1 a15.1 a16.0'],
 ['situer les pays et les villes étudiés','a2.0 a10.0']]],
['Chapitre 1',[
 ['définir natalité, mortalité, fécondité, mortalité infantile et accroissement naturel','a1.3 a1.4 a5.1 a5.2'],
 ['expliquer la transition démographique','a1.5 a5.3 a12'],
 ['citer les deux pays les plus peuplés','','Les questions sont dans le chapitre 1.'],
 ['expliquer ce qu’est une carte par anamorphose','','Les questions sont dans le chapitre 1.'],
 ['donner les défis d’un pays pauvre qui grandit et d’un pays riche qui vieillit','a3.5 a5.4 a9'],
 ['tracer et comparer des courbes','a11 a13']]]];
const ORAL='Explique le chapitre 2 à quelqu’un de ta famille, avec seulement ces mots : Nord-Sud, Nords et Suds, Italie, Turquie, Marseille, Le Caire. La personne te pose ensuite deux questions sur le chapitre 1.';
