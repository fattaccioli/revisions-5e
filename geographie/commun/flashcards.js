// Flashcards de toute l'année : charge le fichier cartes.js de chaque chapitre
const CARTES=[];
{
const app=$('#app'),B=lire('geo5e-cartes',{});
let paq=(ANNEE.find(c=>c.id==location.hash.slice(1))||{}).paquet||'Tout';const JOURS=[0,1,3,7,15];
function cartes(){const P=['Tout',...new Set(CARTES.map(c=>c[1]))];let tous=false,file,dos=false,n=0;
 const prep=()=>{const L=CARTES.filter(c=>paq=='Tout'||c[1]==paq);file=mel(L.filter(c=>tous||(B[c[0]]?.d??0)<=jour()));n=file.length;dos=false};
 const draw=()=>{const c=file[0],img=c&&c[2].pays;
  app.innerHTML=`<main><p style="margin:0"><a href="../" style="color:inherit">Tous les chapitres</a></p><h1>Flashcards</h1><div class="chips">${P.map(p=>`<button data-p="${p}" aria-pressed="${p==paq}">${p}</button>`).join('')}</div>`+(c?`<p class="mut">${n-file.length} sur ${n} cartes sues</p><button class="fc ${dos?'back':''}" id="fc">${dos?(img?`<span style="font-size:32px;font-weight:800">${c[3]}</span>`:c[3]):img?`${carte('med',{cls:x=>x==img?'lit':'x'})}<span style="margin-top:14px">Quel est ce pays ?</span>`:c[2]}${dos?'':'<small>Réponds dans ta tête, puis touche la carte</small>'}</button><div class="row">${dos?'<button class="btn alt" id="non">À revoir</button><button class="btn" id="oui">Je savais</button>':'<button class="btn" id="ret">Retourner la carte</button>'}</div>`
  :`<h2>${n?'Paquet terminé.':'Rien à revoir aujourd’hui.'}</h2><p>Les cartes sues reviennent après 1, 3, 7 puis 15 jours, pour bien les retenir.</p><button class="btn" id="enc">Tout revoir quand même</button>`)+'</main>';
  const r=()=>{dos=!dos;draw()};if(c){$('#fc').onclick=r;if(dos){$('#oui').onclick=()=>{const b=Math.min(4,(c.rate?0:B[c[0]]?.b??0)+1);B[c[0]]={b,d:jour()+JOURS[b]};delete c.rate;ecrire('geo5e-cartes',B);file.shift();dos=false;draw()};$('#non').onclick=()=>{B[c[0]]={b:0,d:jour()};c.rate=1;ecrire('geo5e-cartes',B);file.push(file.shift());dos=false;draw()}}else $('#ret').onclick=r}
  else $('#enc').onclick=()=>{tous=true;prep();draw()};
  app.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{paq=b.dataset.p;tous=false;prep();draw()})};
 prep();draw()}

Promise.all(ANNEE.map(c=>new Promise(r=>{const s=document.createElement('script');s.src='../chapitres/'+c.dossier+'/cartes.js';s.onload=s.onerror=r;document.head.append(s)}))).then(cartes);
}
