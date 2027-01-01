// Flashcards avec répétition espacée. Par défaut : toute la géographie.
// Une autre matière définit window.FLASH avant ce script : {cle, titre, retour, texte, sources:[fichiers cartes.js, dans l'ordre], paquet, cartes:{identifiant: nom d'une carte de outils.js à montrer}}
const CARTES=[];
{
const F=window.FLASH||{cle:'geo5e-cartes',titre:'Flashcards',cartes:{frac:'nordsud',piege:'equateur',ita:'italie',tur:'turquie',mar:'marseille',cai:'caire'},retour:'../',texte:'Tous les chapitres',sources:ANNEE.map(c=>'../chapitres/'+c.dossier+'/cartes.js'),paquet:(ANNEE.find(c=>c.id==location.hash.slice(1))||{}).paquet};
// B : pour chaque carte, b = niveau (0 à 4) et d = jour du retour
const app=$('#app'),lu=lire(F.cle,{}),JOURS=[0,1,3,7,15];let B={};for(const k in lu)if(lu[k]&&typeof lu[k]=='object')B[k]=lu[k];
let paq=F.paquet||'Tout';
function cartes(){typos(CARTES);const P=['Tout',...new Set(CARTES.map(c=>c[1]))];if(!P.includes(paq))paq='Tout';let tous=false,file,dos=false,n=0,t0=0;
 const due=c=>(B[c[0]]?.d??0)<=jour(),choix=()=>CARTES.filter(c=>paq=='Tout'||c[1]==paq);
 const prep=()=>{file=mel(choix().filter(c=>tous||due(c)));n=file.length;dos=false};
 // Un double appui ne doit pas répondre à la carte suivante
 const sur=f=>()=>{const t=Date.now();if(t-t0<400)return;t0=t;f()};
 const draw=()=>{const c=file[0],img=c&&c[2].pays,L=choix(),su=L.filter(c=>B[c[0]]?.b>0).length;
  app.innerHTML=`<main><a class="retour" href="${F.retour}">${F.texte}</a><h1>${F.titre}</h1>${P.length>2?`<div class="chips">${P.map(p=>`<button data-p="${p}" aria-pressed="${p==paq}">${p}</button>`).join('')}</div>`:''}`+(c?`<p class="mut">${pl(file.length,'carte')} à voir maintenant. Sues\u00a0: ${su} sur ${L.length}.</p><button class="fc ${dos?'back':''}" id="fc">${dos?(img?`<span style="font-size:32px;font-weight:800">${c[3]}</span>`:c[3]):img?`${carte('med',{cls:x=>x==img?'lit':'x'})}<span style="margin-top:14px">Quel est ce pays\u00a0?</span>`:c[2]}${dos?'':'<small>Réponds dans ta tête, puis touche la carte</small>'}</button>${F.cartes&&F.cartes[c[0]]?`<div style="margin-top:14px">${G[F.cartes[c[0]]]()}</div>`:''}<div class="row">${dos?'<button class="btn alt" id="non">À revoir</button><button class="btn" id="oui">Je savais</button>':'<button class="btn" id="ret">Retourner la carte</button>'}</div>`
  :`<h2>${n?'Paquet terminé.':'Rien à revoir aujourd’hui.'}</h2><p>Cartes sues\u00a0: ${su} sur ${L.length}. Elles reviennent après 1, 3, 7 puis 15 jours, pour bien les retenir.</p><button class="btn" id="enc">Tout revoir quand même</button>`)+`<p style="margin-top:36px"><button class="btn alt" id="eff">Effacer ma progression</button></p></main>`;
  const r=sur(()=>{dos=!dos;draw()});
  if(c){$('#fc').onclick=r;if(dos){
   $('#oui').onclick=sur(()=>{if(due(c)){const b=Math.min(4,(c.rate?0:B[c[0]]?.b??0)+1);B[c[0]]={b,d:jour()+JOURS[b]}}delete c.rate;ecrire(F.cle,B);file.shift();dos=false;draw()});
   $('#non').onclick=sur(()=>{B[c[0]]={b:0,d:jour()};c.rate=1;ecrire(F.cle,B);file.push(file.shift());dos=false;draw()})}else $('#ret').onclick=r}
  else $('#enc').onclick=sur(()=>{tous=true;prep();draw()});
  arme($('#eff'),'Oui, effacer toutes les cartes sues',()=>{CARTES.forEach(c=>{delete B[c[0]];delete c.rate});ecrire(F.cle,B);tous=false;prep();draw()});
  app.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{paq=b.dataset.p;tous=false;prep();draw()})};
 prep();draw()}
Promise.all(F.sources.map(u=>new Promise(r=>{const s=document.createElement('script');s.src=u;s.async=false;s.onload=s.onerror=r;document.head.append(s)}))).then(cartes);
}
