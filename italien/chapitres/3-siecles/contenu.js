// Contenu du chapitre 3 : fiche, activités, bilan
const TITRE='Les ordinaux et les siècles', SOUS='Chapitre 3 : dire à quelle époque on a vécu';
const CLE='ita5e-ch3-v1', CHAPITRE='ch3', PDF=[];
const ART=avecArt,NS=SIECLES.map(s=>s[0]),m=(q,v,e)=>({t:'mot',q,v:[].concat(v),e});
const ORD=['primo','secondo','terzo','quarto','quinto','sesto','settimo','ottavo','nono','decimo'];
const FICHE=`<h1>Les ordinaux et les siècles</h1>
<h3>De 1er à 10e</h3><table lang="it">${[0,1,2,3,4].map(i=>`<tr><td>${i+1}°</td><td><b>${ORD[i]}</b></td><td>${i+6}°</td><td><b>${ORD[i+5]}</b></td></tr>`).join('')}</table>
<h3>À partir de 11e</h3><p>On enlève la dernière voyelle du nombre, puis on ajoute <b>-esimo</b>.</p><p lang="it">undici → undic<b>esimo</b><br>venti → vent<b>esimo</b></p>
<p>L’ordinal s’accorde : <span lang="it">il primo secolo, la prima volta</span> (la première fois).</p>
<h3>Deux façons de dire un siècle</h3><p>À partir du 13e siècle, on peut regarder la centaine : 1209 → 200 → <b lang="it">il Duecento</b>.</p>
<table><tr><th>Années</th><th>Siècle</th><th>Avec la centaine</th><th>Avec l’ordinal</th></tr>${SIECLES.map(([n,r,o,a])=>`<tr><td>${a}-${a+99}</td><td>${r}</td><td lang="it"><b>${ART(n)}</b></td><td lang="it">${o}</td></tr>`).join('')}</table>
<div class="model"><p><b>Le piège</b></p><p style="margin:0">Il <b>Due</b>cento, ce sont les années 1<b>2</b>00. C’est le <b>13</b>e siècle, pas le 12e.</p></div>
<h3>Dire quand quelqu’un a vécu</h3><p><b>Un seul siècle :</b> nel, ou nell’ devant une voyelle.<br><span lang="it">Calvino è vissuto nel Novecento.</span></p>
<p><b>Entre deux siècles :</b> tra il… e il…<br><span lang="it">Leonardo è vissuto tra il Quattrocento e il Cinquecento.</span><br><span lang="it">Bernini è vissuto tra il Cinquecento e il Seicento.</span><br><span lang="it">Manzoni è vissuto tra il Settecento e l’Ottocento.</span></p>
<p class="mut">Manzoni est né en 1785 et mort en 1873 : il a donc vécu sur deux siècles.</p>`;
const ACTIVITES=[
{id:'a1',s:'Étape 1 : les ordinaux',n:'De 1er à 10e',i:'',q:[
 {t:'tri',menu:1,q:'Associe chaque nombre à son ordinal',cats:[...ORD].sort(),l:[3,1,7,9,2,5,10,4,8,6].map(n=>[n+(n>1?'e':'er'),[...ORD].sort().indexOf(ORD[n-1])]),e:'Dans l’ordre : '+ORD.join(', ')+'.'}]},
{id:'a2',s:'',n:'À partir de 11e',i:'Écris l’ordinal au masculin.',q:[
 m('11e (undici)','undicesimo','undici → undic + esimo'),m('12e (dodici)','dodicesimo','dodici → dodic + esimo'),m('15e (quindici)','quindicesimo','quindici → quindic + esimo'),m('20e (venti)','ventesimo','venti → vent + esimo'),
 {t:'qcm',q:'« La première fois » se dit…',o:['la primo volta','la prima volta','la primesima volta'],c:1,e:'« Volta » est féminin : prima.'}]},
{id:'a3',s:'Étape 2 : les siècles',n:'De la date au siècle',i:'Regarde la centaine : 1209 → 200 → Duecento.',q:[
 {t:'tri',menu:1,q:'À quel siècle appartient chaque année ?',cats:NS,l:[[1492,2],[1265,0],[1861,6],[1789,5],[1348,1],[1946,7],[1610,4],[1515,3]],e:'1<b>4</b>92 : il <b>Quattro</b>cento. 1<b>9</b>46 : il <b>Nove</b>cento.'}]},
{id:'a4',s:'',n:'Deux façons de dire un siècle',i:'Attention au piège : il Duecento est le 13e siècle.',q:[
 {t:'tri',menu:1,q:'Quel est le numéro de chaque siècle ?',cats:SIECLES.map(s=>s[1]+'e siècle'),l:[2,7,0,5,3,6,1,4].map(i=>[maj(ART(NS[i])),i]),e:'On ajoute 1 à la centaine : Quattrocento → 4 → 14 + 1 = 15e siècle.'},
 m('Écris avec la centaine : « il sedicesimo secolo » → il…',['Cinquecento','il Cinquecento'],'16e siècle : les années 1500.'),
 m('Écris avec la centaine : « il ventesimo secolo » → il…',['Novecento','il Novecento'],'20e siècle : les années 1900.'),
 {t:'qcm',q:'Peut-on dire le 11e siècle avec la centaine, comme « il Duecento » ?',o:['Oui','Non'],c:1,e:'Cette façon de dire commence au 13e siècle. Avant, on utilise l’ordinal : l’undicesimo secolo.'}]},
{id:'a5',s:'Étape 3 : les périodes',n:'Un siècle ou deux ?',i:'Regarde l’année de naissance et l’année de mort.',q:[
 {t:'tri',q:'A-t-il vécu sur un siècle ou sur deux ?',cats:['nel…','tra il… e il…'],l:[['Leonardo da Vinci (1452-1519)',1],['Italo Calvino (1923-1985)',0],['Alessandro Manzoni (1785-1873)',1],['Gian Lorenzo Bernini (1598-1680)',1],['Carlo Goldoni (1707-1793)',0],['Dante Alighieri (1265-1321)',1]],e:'Même centaine pour les deux dates : « nel ». Deux centaines différentes : « tra il… e il… ».'}]},
{id:'a6',s:'',n:'Comprendre une période',i:'',q:[
 {t:'qcm',q:'« È vissuto tra il Trecento e il Quattrocento. » Quelles dates sont possibles ?',o:['1265-1321','1377-1446','1475-1564'],c:1,e:'Trecento : 1300 à 1399. Quattrocento : 1400 à 1499.'},
 {t:'qcm',q:'« È vissuto nell’Ottocento. » Quelles dates sont possibles ?',o:['1813-1883','1707-1793','1923-1985'],c:0,e:'Ottocento : 1800 à 1899.'},
 {t:'qcm',q:'« È vissuto tra il sedicesimo e il diciassettesimo secolo. » C’est la même chose que…',o:['tra il Seicento e il Settecento','tra il Quattrocento e il Cinquecento','tra il Cinquecento e il Seicento'],c:2,e:'16e siècle : Cinquecento. 17e siècle : Seicento.'}]},
{id:'a7',s:'',n:'Écrire la phrase',i:'Modèle : Dante è vissuto tra il Duecento e il Trecento.',q:[
 m('Calvino (1923-1985)',['Calvino è vissuto nel Novecento','è vissuto nel Novecento'],'Un seul siècle : nel.'),
 m('Leonardo (1452-1519)',['Leonardo è vissuto tra il Quattrocento e il Cinquecento','è vissuto tra il Quattrocento e il Cinquecento'],'Deux siècles : tra il… e il…'),
 m('Bernini (1598-1680)',['Bernini è vissuto tra il Cinquecento e il Seicento','è vissuto tra il Cinquecento e il Seicento'],'1598 est encore dans le Cinquecento.'),
 m('Manzoni (1785-1873)',['Manzoni è vissuto tra il Settecento e l’Ottocento','è vissuto tra il Settecento e l’Ottocento'],'Devant une voyelle, « il » devient « l’ ».')]}];
const BILAN=[['Je sais…',[
 ['dire les ordinaux de 1er à 10e','a1'],['former les ordinaux à partir de 11e','a2'],['passer d’une date au siècle en italien','a3'],['dire un siècle de deux façons','a4'],['choisir entre « nel » et « tra il… e il… »','a5 a6'],['écrire quand une personne a vécu','a7']]]];
const ORAL='Choisis quatre personnages du chapitre. Dis en italien à quelle époque chacun a vécu, sans regarder la fiche.';
