// Contenu du chapitre 1 : fiche, activités, bilan
const TITRE='La croissance démographique', SOUS='Chapitre 1 : la population augmente, avec quels effets ?';
const CLE='geo5e-ch1-v1', CHAPITRE='ch1', PDF=[['controle-blanc.pdf','Contrôle blanc : 50 minutes, sur 20']];
const FICHE=`<h1>L’essentiel du chapitre 1</h1>
<p><b>Questions :</b> comment répondre aux besoins d’une population mondiale qui augmente ? Quels défis cette croissance pose-t-elle ?</p>
<p><b>À retenir :</b> depuis 1950, la population mondiale a été multipliée par 3. Elle devrait dépasser 9 milliards d’habitants en 2050. La croissance varie selon le niveau de développement des pays.</p>
<h3>Les mots à connaître</h3>
<p><b>Croissance démographique.</b> Augmentation de la population.</p>
<p><b>Taux de natalité.</b> Nombre de naissances par an pour 1 000 habitants (‰).</p>
<p><b>Taux de mortalité.</b> Nombre de décès par an pour 1 000 habitants (‰).</p>
<p><b>Accroissement naturel.</b> Différence entre le taux de natalité et le taux de mortalité.</p>
<p><b>Taux de fécondité.</b> Nombre moyen d’enfants par femme en âge de procréer (entre 15 et 49 ans).</p>
<p><b>Mortalité infantile.</b> Décès d’enfants de moins de 1 an.</p>
<p><b>Transition démographique.</b> Passage d’une forte natalité et d’une forte mortalité à une faible natalité et une faible mortalité. La mortalité baisse en premier : pendant ce temps, la population augmente vite.</p>
${DIFF}
<p style="margin-top:14px"><b>Carte par anamorphose.</b> Carte déformée qui met en avant un phénomène : plus un pays est peuplé, plus il est grand.</p>
<h3>I. L’Inde, un pays émergent d’Asie</h3>
<p>C’est le pays le plus peuplé du monde, devant la Chine : environ 400 millions d’habitants dans les années 1960, 1 464 millions en 2025. La mortalité a fortement diminué, alors que la natalité est restée élevée plus longtemps.</p>
<p>La fécondité est plus forte au Nord qu’au Sud, où les femmes sont plus instruites et ont davantage accès à la contraception.</p>
<p><b>Révolution verte :</b> dans les années 1960, l’Inde a fortement augmenté sa production agricole grâce aux machines, aux engrais et aux pesticides. Mais 800 millions d’Indiens n’ont toujours pas accès à une nourriture diversifiée.</p>
<p><b>Défis :</b> réduire les inégalités, développer l’accès à l’emploi, à la nourriture, aux soins et au logement, protéger l’environnement.</p>
<h3>II. Le Nigéria, un pays en développement d’Afrique</h3>
<p>Sa population est passée de 45 millions en 1960 à 240 millions en 2025. Elle est très jeune : 60 % ont moins de 24 ans. L’exode rural fait grossir les villes comme Lagos.</p>
<p><b>Défis :</b> pauvreté, faim, éducation, santé, emploi, transports.</p>
<h3>III. Dans le monde</h3>
<p><b>Pays pauvres :</b> croissance forte. Ils sont au début de leur transition démographique.</p>
<p><b>Pays développés :</b> croissance faible. Ils ont terminé leur transition démographique.</p>
<p><b>États-Unis :</b> la population augmente grâce à l’immigration. <b>Union européenne :</b> elle devrait stagner, puis diminuer.</p>
<p><b>Vieillissement :</b> moins d’actifs, plus de retraités. Solutions étudiées en classe : recourir à l’immigration, allonger l’âge de départ à la retraite, encourager les naissances.</p>
<h3>Conclusion</h3>
<p>Les ressources de la Terre sont limitées. Il faut un <b>développement durable</b>, qui satisfait les besoins des humains sans que la Terre et ses habitants en souffrent.</p>`;
const ACTIVITES=[
{id:'a1',s:'Séance 1 : les mots et les lieux',n:'Définir',i:'Écris ta définition, puis compare avec le modèle.',q:[
 {...def('Croissance démographique','Augmentation de la population.'),k:'cd'},
 {...def('Taux de natalité (attention à l’unité)','Nombre de naissances par an pour 1 000 habitants. Il s’écrit en ‰.'),k:'nat'},
 def('Taux de mortalité (attention à l’unité)','Nombre de décès par an pour 1 000 habitants. Il s’écrit en ‰.'),
 def('Taux de fécondité','Nombre moyen d’enfants par femme en âge de procréer (entre 15 et 49 ans).'),
 def('Mortalité infantile','Décès d’enfants de moins de 1 an.'),
 def('Accroissement naturel','Différence entre le taux de natalité et le taux de mortalité.'),
 def('Transition démographique','Passage d’une forte natalité et d’une forte mortalité à une faible natalité et une faible mortalité.'),
 def('Carte par anamorphose','Carte déformée qui met en avant un phénomène : plus un pays est peuplé, plus il est grand.')]},
{id:'a2',s:'',n:'Localiser les pays et les continents',i:'Fais glisser la carte avec le doigt pour voir tous les continents.',q:[
 {t:'tap',map:'monde',q:'Touche le bon endroit',l:LIEUX_MONDE},
 {t:'tap',k:'cont',map:'monde',cont:1,q:'Touche le bon continent',l:['Europe','Afrique','Asie'],e:'La Russie est à la fois en Europe et en Asie.'}]},
{id:'a11',s:'',n:'Les pays et leur continent',i:'Aide-toi de la carte et de sa légende.',g:'continents',q:[
 {t:'tri',cle:'a2.tri2',q:'Sur quel continent se trouve chaque pays ?',cats:['Europe','Afrique','Asie','Amérique'],l:[['Inde',2],['Nigéria',1],['États-Unis',3],['Chine',2],['France',0]],e:'Les deux pays les plus peuplés du monde, l’Inde et la Chine, sont en Asie.'}]},
{id:'a3',s:'',n:'Vrai ou faux ?',i:'',q:[
 vf('Le taux de natalité s’écrit en %.',0,'Il s’écrit en ‰ : c’est un nombre de naissances pour 1 000 habitants.'),
 vf('L’Inde est le pays le plus peuplé du monde.',1,'Elle est passée devant la Chine.'),
 vf('L’Afrique est le continent qui connaît la plus forte croissance démographique.',1,'La part des moins de 15 ans y est très élevée.'),
 vf('Les pays développés sont au début de leur transition démographique.',0,'Ils l’ont terminée : leur natalité et leur mortalité sont faibles.'),
 vf('La population de l’Union européenne devrait augmenter fortement d’ici 2100.',0,'Elle devrait stagner, puis diminuer.')]},
{id:'a4',s:'Séance 2 : l’Inde et le Nigéria',n:'L’Inde : une population qui augmente',i:'',h:'<table><tr><th>Inde</th><th>Années 1960</th><th>2025</th></tr><tr><td>Habitants</td><td>400 millions</td><td>1 464 millions</td></tr><tr><td>Espérance de vie</td><td>46 ans</td><td>71 ans</td></tr><tr><td>PIB par habitant</td><td>85 $</td><td>2 697 $</td></tr></table><br>',q:[
 {t:'num',q:'De combien d’années l’espérance de vie a-t-elle augmenté ?',v:25,u:'ans',e:'71 − 46 = 25 ans : les conditions de vie se sont améliorées.'},
 {t:'qcm',q:'Pourquoi la population indienne a-t-elle autant augmenté ?',o:['Beaucoup d’étrangers sont venus y vivre','La mortalité a fortement baissé et la natalité est restée élevée','La natalité a fortement augmenté'],c:1,e:'C’est un fort accroissement naturel.'},
 {t:'qcm',g:'inde',q:'Où la fécondité est-elle la plus forte en Inde ?',o:['Au Nord','Au Sud','Elle est partout la même'],c:0,e:'Au Sud, les femmes sont plus instruites et ont davantage accès à la contraception.'},
 {t:'qcm',q:'Qu’est-ce que la Révolution verte ?',o:['Une politique pour protéger les forêts','Un parti politique','Une forte hausse de la production agricole dans les années 1960'],c:2,e:'Elle repose sur les machines, les engrais et les pesticides.'},
 {t:'txt',q:'Tous les Indiens sont-ils bien nourris ? Justifie avec un chiffre du cours (il n’est pas dans le tableau).',m:'Non. L’Inde produit assez de nourriture, mais 800 millions d’Indiens n’ont pas accès à une nourriture diversifiée.',r:4}]},
{id:'a10',s:'',n:'Lire une carte : la fécondité en Inde',i:'Cette carte est redessinée d’après le doc 5 du cahier. Chaque forme est un État de l’Inde.',g:'inde',q:[
 {t:'qcm',q:'Que montre la carte ?',o:['Le nombre d’habitants de chaque État','Le nombre moyen d’enfants par femme','Le nombre de naissances pour 1 000 habitants'],c:1,e:'C’est le titre de la légende. Ce nombre s’appelle le taux de fécondité.'},
 {t:'qcm',q:'Que veut dire la couleur rouge ?',o:['Plus de 3,2 enfants par femme','Moins de 1,8 enfant par femme','Il n’y a pas de données'],c:0,e:'Le rouge est la couleur de la fécondité la plus forte.'},
 {t:'qcm',q:'Où se trouvent les États en rouge ?',o:['Au sud du pays','Au nord du pays','Sur la côte ouest'],c:1,e:'Ce sont l’Uttar Pradesh et le Bihar, entre New Delhi et Kolkata.'},
 {t:'qcm',q:'Combien d’enfants par femme y a-t-il dans l’État de Mumbai ?',o:['Plus de 3,2','De 2,4 à 3,2','De 1,8 à 2,4'],c:2,e:'L’État de Mumbai est en jaune.'},
 {t:'txt',q:'Décris la carte en une ou deux phrases, avec deux chiffres de la légende. Puis explique la différence.',m:'« En Inde, la fécondité est plus forte au Nord, où elle dépasse 3,2 enfants par femme dans deux États. Dans le Sud, elle est partout inférieure à 2,4. Au Sud, les femmes sont plus instruites et ont davantage accès à la contraception. »',r:5}]},
{...NIGERIA,id:'a5',s:''},
{id:'a6',s:'',n:'Le Nigéria : les défis',i:'',q:[
 {t:'qcm',q:'Que veut dire « exode rural » ?',o:['Quitter la campagne pour la ville','Quitter la ville pour la campagne','Quitter son pays'],c:0,e:'Au Nigéria, près de 6 000 personnes s’installent chaque jour à Lagos (article de 2013).'},
 {t:'tri',q:'Cette action répond-elle surtout aux besoins des jeunes ou à ceux des villes ?',cats:['Jeunes','Villes'],l:[['Construire des écoles',0],['Construire des routes et des ponts',1],['Créer des emplois pour les nouvelles générations',0],['Réduire les embouteillages et la pollution',1]],e:'60 % des habitants ont moins de 24 ans, et les villes grandissent très vite.'}]},
{...TRANSITION,id:'a7',s:'Séance 3 : le monde'},
{...UE_USA,id:'a8',s:'',q:[...UE_USA.q,
 {t:'tri',k:'sol',q:'Le vieillissement de la population : problème ou solution ?',cats:['Problème','Solution'],l:[['Recourir à l’immigration',1],['Il y a moins d’actifs',0],['Allonger l’âge de départ à la retraite',1],['Il y a plus de retraités',0],['Encourager les naissances',1]],e:'Moins d’actifs doivent payer les retraites de plus de retraités. Les trois solutions étudiées en classe cherchent à avoir plus d’actifs.'}]},
{id:'a9',s:'',n:'Rédiger : deux types de défis',i:'Astuce : tu peux dicter avec le micro du clavier de l’iPhone, puis relire et corriger.',q:[
 {t:'txt',q:'En 8 lignes, compare les défis d’un pays pauvre dont la population augmente et ceux d’un pays développé dont la population vieillit.',r:10,mots:['Nigéria','transition démographique','actifs','retraités'],m:'Vérifie que ta réponse contient ces idées :',ck:['pays pauvre : population jeune, début de la transition démographique','il faut des écoles, des soins, des emplois, de la nourriture','pays développé : natalité faible, population qui vieillit','moins d’actifs et plus de retraités','un exemple de pays pour chaque cas']}]}];
// Chaque ligne du bilan : [texte, questions qui la mesurent ('a1' = toute l'activité), remarque]
const BILAN=[['Pour l’évaluation, je sais…',[
 ['définir les mots du chapitre','a1.cd a1.nat a1.0 a1.1 a1.2 a1.3 a1.4 a3.0'],
 ['localiser l’Inde, le Nigéria, les États-Unis, l’Europe, l’Afrique et l’Asie','a2 a11'],
 ['citer les deux pays les plus peuplés de la planète','a3.1'],
 ['lire et expliquer un graphique','a5 a7.0 a7.1 a7.2 a8.0 a8.1 a8.2 a8.3'],
 ['lire et expliquer une carte','a10'],
 ['expliquer ce qu’est une carte par anamorphose','a1.5'],
 ['expliquer la croissance démographique dans les pays pauvres et émergents','a3.2 a4.0 a4.1 a4.2 a7.avant a7.pendant a7.apres a7.vite a7.3 a7.ecovf a7.eco'],
 ['expliquer les défis que pose cette croissance','a4.3 a4.4 a6'],
 ['expliquer le ralentissement de la croissance dans les pays développés','a3.3 a3.4 a8.4'],
 ['expliquer les défis que pose ce ralentissement','a8.sol a9']]]];
const ORAL='Explique à quelqu’un de ta famille pourquoi la population augmente vite au Nigéria et presque plus en Europe, avec les mots : natalité, mortalité, transition démographique.';
