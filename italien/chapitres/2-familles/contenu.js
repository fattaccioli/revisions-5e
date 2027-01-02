// Contenu du chapitre 2 : fiche, activités, bilan
const TITRE='Les grandes familles italiennes', SOUS='Chapitre 2 : i casati, leurs villes et leurs régions';
const CLE='ita5e-ch2-v1', CHAPITRE='ch2', PDF=[];
const LV=Object.keys(VILLES),cv={},cr={},dv={},dr={};
for(const[f,v,r]of FAMILLES){cv[f]=v;cr[f]=r;dv[f]=`${f} : ${v}.`;dr[f]=`${f} : ${v}, ${en(r)}.`}
const dans=a=>[1,8,3,5,0,7,10,2,9,6,4].map(i=>a[i]);// ordre mélangé, toujours le même
const FICHE=`<h1>I casati</h1><p>Un <b>casato</b> est une grande famille noble. Chaque famille est liée à une ville.</p>
<table><tr><th>Famille</th><th>Ville</th><th>Région</th></tr>${FAMILLES.map(([f,v,r])=>`<tr lang="it"><td>${f}</td><td><b>${v}</b></td><td>${en(r)}</td></tr>`).join('')}</table>
<p style="margin-top:12px"><b>Attention :</b> on dit « <span lang="it">in Toscana</span> », mais « <span lang="it">nelle Marche</span> », car le nom est au pluriel.</p>
<h3>Les régions</h3>${G.regions_noms()}<h3>Les villes</h3>${G.villes_noms()}
<p class="mut" style="margin-top:8px">Les couleurs sont les mêmes sur les deux cartes. En gris : les régions hors du cours. Limites des régions : ISTAT (CC BY), simplifiées.</p>`;
const ACTIVITES=[
{id:'a1',s:'Étape 1 : les régions',n:'Situer les régions',i:'',q:[{t:'tap',map:'italie',q:'Touche la bonne région',l:['Toscana','Lazio','Lombardia','Veneto','Emilia-Romagna','Marche']}]},
{id:'a2',s:'',n:'Nommer les régions',i:'',g:'numeros',q:[{t:'tri',menu:1,q:'Quel est le nom de chaque région ?',cats:[...REGIONS].sort(),l:REGIONS_NUM.map((r,i)=>['Région '+(i+1),[...REGIONS].sort().indexOf(r)]),e:'Du nord au sud : Lombardia et Veneto, puis Emilia-Romagna, puis Toscana et Marche, puis Lazio.'}]},
{id:'a3',s:'Étape 2 : les villes',n:'Situer les villes',i:'La carte montre le nord et le centre de l’Italie.',q:[{t:'tap',map:'nord',q:'Touche la bonne ville',l:['Roma','Milano','Firenze','Verona','Rimini','Padova','Urbino','Mantova','Ferrara']}]},
{id:'a4',s:'',n:'Les villes et leur région',i:'Aide-toi de la carte. Une couleur : une région.',g:'villes_noms',q:[
 {t:'tri',menu:1,q:'Dans quelle région se trouve chaque ville ?',cats:[...REGIONS].sort(),l:['Firenze','Ferrara','Milano','Verona','Urbino','Roma','Mantova','Rimini','Padova'].map(v=>[v,[...REGIONS].sort().indexOf(VILLES[v])]),e:'Trois régions ont deux villes dans le cours : Lombardia (Milano, Mantova), Veneto (Verona, Padova), Emilia-Romagna (Ferrara, Rimini).'},
 {t:'qcm',q:'Comment dit-on « Urbino, dans les Marches » ?',o:['Urbino in Marche','Urbino nelle Marche','Urbino nel Marche'],c:1,e:'« Le Marche » est un nom pluriel : in + le = nelle.'}]},
{id:'a5',s:'Étape 3 : les familles',n:'Associer familles et villes',i:'Deux familles peuvent avoir la même ville.',q:[
 {t:'tri',menu:1,q:'Quelle est la ville de chaque famille ?',cats:[...LV].sort(),l:dans(FAMILLES).map(([f,v])=>[f,[...LV].sort().indexOf(v)]),e:'À Roma : i Borgia et i Colonna. À Milano : i Visconti et gli Sforza.'}]},
{id:'a6',s:'',n:'Les familles sur la carte des villes',i:'Touche la ville de chaque famille.',q:[{t:'tap',map:'nord',q:'Où est cette famille ?',l:dans(FAMILLES).map(f=>f[0]),cible:cv,dit:dv}]},
{id:'a7',s:'',n:'Les familles sur la carte des régions',i:'Touche la région de chaque famille. Une région peut servir plusieurs fois.',q:[{t:'tap',map:'italie',q:'Dans quelle région est cette famille ?',l:[...dans(FAMILLES)].reverse().map(f=>f[0]),cible:cr,dit:dr}]},
{id:'a8',s:'Étape 4 : écrire',n:'Faire des phrases',i:'Modèle : I Medici hanno regnato a Firenze, in Toscana.',q:[
 {t:'mot',q:'Gli Este… (régner, ville, région)',v:['Gli Este hanno regnato a Ferrara, in Emilia-Romagna','hanno regnato a Ferrara, in Emilia-Romagna','Gli Este hanno regnato a Ferrara in Emilia Romagna','hanno regnato a Ferrara in Emilia Romagna'],e:'Sujet au pluriel : hanno.'},
 {t:'mot',q:'I Montefeltro… (régner, ville, région)',v:['I Montefeltro hanno regnato a Urbino, nelle Marche','hanno regnato a Urbino, nelle Marche','I Montefeltro hanno regnato ad Urbino, nelle Marche','hanno regnato ad Urbino, nelle Marche'],e:'Attention : « nelle Marche ».'},
 {t:'txt',q:'Choisis une autre famille. Présente-la en deux phrases.',m:'Par exemple : « <span lang="it">Ho scelto i Gonzaga. Hanno regnato a Mantova, in Lombardia.</span> »',ck:['le nom de la famille','la ville','la région avec « in » ou « nelle »','un verbe au passé composé'],r:4}]}];
const BILAN=[['Je sais…',[
 ['situer et nommer les six régions','a1 a2'],['situer les neuf villes','a3'],['dire dans quelle région est une ville','a4'],['associer chaque famille à sa ville','a5 a6'],['associer chaque famille à sa région','a7'],['présenter une famille en italien','a8']]]];
const ORAL='Choisis trois familles. Pour chacune, dis en italien sa ville et sa région, puis montre la ville sur la carte de la fiche.';
