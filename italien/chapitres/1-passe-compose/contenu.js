// Contenu du chapitre 1 : fiche, activités, bilan
const TITRE='Le passé composé', SOUS='Chapitre 1 : raconter au passé';
const CLE='ita5e-ch1-v1', CHAPITRE='ch1', PDF=[];
const tab=(t,l)=>`<h3>${t}</h3><table lang="it">${l.map(x=>`<tr><td>${x[0]}</td><td><b>${x[1]}</b></td></tr>`).join('')}</table>`;
const PR=['io','tu','lui, lei','noi','voi','loro'];
const conj=(t,l)=>tab(t,l.map((x,i)=>[PR[i],x]));
const FICHE=`<h1>Le passé composé</h1>
<div class="model"><p><b>La règle</b></p><p>Un auxiliaire au présent (<b>essere</b> ou <b>avere</b>) + un participe passé.</p><p style="margin:0"><span lang="it">Sono andata in Italia.</span> Je suis allée en Italie.<br><span lang="it">Valentino ha mangiato un buon risotto.</span> Valentino a mangé un bon risotto.</p></div>
<h3>À retenir</h3><p><b>1.</b> En général, on prend le même auxiliaire qu’en français.</p>
<p><b>2.</b> Avec <b>essere</b>, le participe passé s’accorde avec le sujet : -o (un garçon), -a (une fille), -i (des garçons ou un groupe mixte), -e (des filles).</p>
<h3>Former le participe passé</h3><p>On enlève la fin de l’infinitif. Il reste le radical.</p>
<table><tr><th>Verbe en</th><th>On ajoute</th><th>Exemple</th></tr><tr><td>-ARE</td><td><b>-ATO</b></td><td lang="it">andare → andato</td></tr><tr><td>-ERE</td><td><b>-UTO</b></td><td lang="it">ripetere → ripetuto</td></tr><tr><td>-IRE</td><td><b>-ITO</b></td><td lang="it">partire → partito</td></tr></table>
${conj('Essere au présent',['sono','sei','è','siamo','siete','sono'])}${conj('Avere au présent',['ho','hai','ha','abbiamo','avete','hanno'])}
${conj('Andare',['sono andato / andata','sei andato / andata','è andato / andata','siamo andati / andate','siete andati / andate','sono andati / andate'])}${conj('Partire',['sono partito / partita','sei partito / partita','è partito / partita','siamo partiti / partite','siete partiti / partite','sono partiti / partite'])}${conj('Ripetere',['ho ripetuto','hai ripetuto','ha ripetuto','abbiamo ripetuto','avete ripetuto','hanno ripetuto'])}
<h3>Attention</h3><p><span lang="it">Napoli mi è piaciuta.</span> Naples m’a plu. Ici, l’italien prend <b>essere</b>.</p>
<p>Certains participes sont irréguliers. Tu en as déjà vu en classe : <span lang="it">nascere → nato, scegliere → scelto</span>.</p>`;
const m=(q,v,e,k)=>({t:'mot',pro:1,q,v:[].concat(v),e,...(k&&{k})});
const ACTIVITES=[
{id:'a1',s:'Étape 1 : la règle',n:'Essere et avere au présent',i:'Choisis la bonne forme dans chaque menu.',q:[
 {t:'tri',menu:1,q:'ESSERE (être)',cats:['è','sei','siamo','siete','sono'],l:[['io (je)',4],['tu (tu)',1],['lui, lei (il, elle)',0],['noi (nous)',2],['voi (vous)',3],['loro (ils, elles)',4]],e:'« Sono » sert deux fois : « je suis » et « ils sont ».'},
 {t:'tri',menu:1,q:'AVERE (avoir)',cats:['abbiamo','avete','ha','hai','hanno','ho'],l:[['io (je)',5],['tu (tu)',3],['lui, lei (il, elle)',2],['noi (nous)',0],['voi (vous)',1],['loro (ils, elles)',4]],e:'Le h ne se prononce pas. Il ne s’écrit qu’à quatre formes : ho, hai, ha, hanno.'}]},
{id:'a2',s:'',n:'La règle : vrai ou faux ?',i:'',q:[
 vf('Le passé composé se forme avec un auxiliaire au présent et un participe passé.',1,'Par exemple : sono + andata.'),
 vf('En général, l’italien prend le même auxiliaire que le français.',1,'Je suis parti → sono partito. J’ai répété → ho ripetuto.'),
 vf('Avec essere, le participe passé ne change jamais.',0,'Il s’accorde avec le sujet : Luca è andato, Maria è andata.'),
 vf('« Maria ha ripetuta » est correct.',0,'Avec avere, le participe ne s’accorde pas avec le sujet : Maria ha ripetuto.')]},
{id:'a3',s:'Étape 2 : le participe passé',n:'Former le participe passé',i:'Écris le participe passé au masculin singulier (en -o).',q:[
 m('andare (aller)','andato','Verbe en -ARE : -ATO.'),m('partire (partir)','partito','Verbe en -IRE : -ITO.'),m('ripetere (répéter)','ripetuto','Verbe en -ERE : -UTO.'),
 m('mangiare (manger)','mangiato','Verbe en -ARE : -ATO. On garde le i.'),m('stampare (imprimer)','stampato','Verbe en -ARE : -ATO.'),m('regnare (régner)','regnato','Verbe en -ARE : -ATO.'),m('governare (gouverner)','governato','Verbe en -ARE : -ATO.')]},
{id:'a4',s:'',n:'Essere ou avere ?',i:'Pense à l’auxiliaire en français.',q:[
 {t:'tri',q:'Quel auxiliaire prend chaque verbe ?',cats:['essere','avere'],l:[['andare (aller)',0],['mangiare (manger)',1],['partire (partir)',0],['ripetere (répéter)',1],['stampare (imprimer)',1],['governare (gouverner)',1]],e:'Je <b>suis</b> allé, je <b>suis</b> parti : essere. J’<b>ai</b> mangé, j’<b>ai</b> répété : avere.'}]},
{id:'a5',s:'',n:'Accorder avec essere',i:'Regarde bien le sujet.',q:[
 {t:'tri',menu:1,q:'Choisis la fin du participe passé',cats:['-o','-a','-i','-e'],l:[['Maria è andat…',1],['Luca è partit…',0],['Maria e Giulia sono andat…',3],['Luca e Marco sono partit…',2],['Maria e Luca sono partit…',2]],e:'Un garçon : -o. Une fille : -a. Des filles : -e. Des garçons, ou un groupe mixte : -i.'}]},
{id:'a6',s:'Étape 3 : conjuguer et traduire',n:'Conjuguer',i:'Écris l’auxiliaire et le participe passé. Le pronom n’est pas obligatoire.',q:[
 m('andare, « io » (une fille)','sono andata','Sujet féminin : -a.'),m('andare, « noi » (des garçons)','siamo andati','Masculin pluriel : -i.'),m('andare, « lui »','è andato','N’oublie pas l’accent sur « è ».'),
 m('partire, « tu » (un garçon)','sei partito','Masculin singulier : -o.'),m('partire, « voi » (des filles)','siete partite','Féminin pluriel : -e.'),m('partire, « loro » (des garçons)','sono partiti','Masculin pluriel : -i.'),
 m('ripetere, « io »','ho ripetuto','Avec avere, pas d’accord avec le sujet.'),m('ripetere, « noi »','abbiamo ripetuto','Deux b à « abbiamo ».'),m('ripetere, « loro »','hanno ripetuto','Avec avere : ripetuto, même au pluriel.')]},
{id:'a7',s:'',n:'Traduire',i:'Écris la phrase en italien.',q:[
 m('Je suis allée en Italie. (une fille)','Sono andata in Italia','« En Italie » se dit « in Italia ».'),
 m('Valentino a mangé un bon risotto.',['Valentino ha mangiato un buon risotto','Valentino ha mangiato un risotto buono'],'« Bon » devient « buon » devant « risotto ».'),
 m('Nous sommes partis. (Luca et Maria)','Siamo partiti','Groupe mixte : -i.'),
 m('Vous avez répété.','Avete ripetuto','Avec avere, pas d’accord avec le sujet.'),
 m('Maria est partie.','Maria è partita','Une fille : -a.'),
 {t:'txt',q:'Raconte un voyage en trois phrases, avec andare, mangiare et partire au passé composé.',m:'Par exemple : « <span lang="it">Sono andata a Roma. Ho mangiato una pizza. Sono partita con la mia famiglia.</span> »',ck:['j’ai utilisé sono avec andare et partire','j’ai utilisé ho avec mangiare','j’ai accordé le participe avec essere'],r:5}]}];
const BILAN=[['Je sais…',[
 ['conjuguer essere et avere au présent','a1'],['expliquer comment on forme le passé composé','a2'],['former un participe passé en -ato, -uto, -ito','a3'],['choisir entre essere et avere','a4'],['accorder le participe passé avec essere','a5'],['conjuguer andare, partire et ripetere','a6'],['écrire des phrases au passé composé','a7']]]];
const ORAL='Récite andare, partire et ripetere au passé composé, sans regarder. Puis raconte ta journée d’hier en trois phrases.';
