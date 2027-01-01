// Moteur de « Je décris ». Contenu dans personnages.js.
// Données gardées (S), par personnage : n = niveau ouvert (5 : tout fait), x = textes en cours, v = critères cochés, e = nombre d'essais,
// b et d = répétition espacée, h = textes terminés [jour, niveau, texte]
{
typos(PERSONNAGES);
const CLE='fr5e-yvain-decrire',app=$('#app'),S=lire(CLE,{}),JOURS=[0,1,3,7,15];
const save=()=>ecrire(CLE,S);
const etat=p=>{const s=S[p.id];return S[p.id]=s&&typeof s=='object'?{n:1,x:{},v:{},e:{},h:[],...s}:{n:1,x:{},v:{},e:{},h:[]}};
const NIV=['Mettre dans l’ordre','Compléter','Écrire avec les questions','Écrire de mémoire'];
const questions=p=>['Qui est-ce ?',`Comment est-${p.f?'elle':'il'} ? (son caractère)`,'Quelle action le prouve ?',`Quel est son rôle dans l’histoire ?`].map(typo);
const NOMS=['qui c’est','le caractère','la preuve','le rôle'];
const CRIT=p=>['J’ai dit qui c’est.',`J’ai dit comment ${p.f?'elle':'il'} est.`,'J’ai raconté une action qui le prouve.','J’ai dit ce que cela change dans l’histoire.'].map(typo);
const debuts=p=>[p.nom+' est…',(p.f?'Elle':'Il')+' est…','Par exemple, '+(p.f?'elle':'il')+'…','Grâce à '+(p.f?'elle':'lui')+', …'].map(typo);
const METHODE=[
['Qui est-ce ?','Keu est le sénéchal du roi Arthur.','Dis son métier, sa famille ou son lien avec un autre personnage.'],
['Comment est-il ?','Il est moqueur.','Choisis un seul mot précis. Évite « gentil » ou « méchant » : ils ne disent pas grand-chose.'],
['Quelle action le prouve ?','Par exemple, il se moque d’Yvain quand celui-ci veut venger son cousin.','Cherche une scène où l’on voit ce caractère. Demande-toi : « Qu’est-ce qu’il fait pour que je dise ça ? »'],
['Quel est son rôle dans l’histoire ?','À cause de ses moqueries, Yvain veut une preuve de sa victoire.','Demande-toi : « Sans ce personnage, qu’est-ce qui serait différent ? »']
].map(l=>l.map(typo));
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const duJour=p=>{const s=etat(p);return s.n>4&&(s.d??0)<=jour()};
// --- écrans ---
const barre=s=>{const n=s.n-1;return`<span class="pct ${n==4?'full':''}" role="img" aria-label="${n} niveaux sur 4"><i style="width:${n*25}%"></i></span>`};
function accueil(){const rev=PERSONNAGES.filter(duJour);
 const sous=p=>{const s=etat(p);return s.n<5?`Niveau ${s.n} : ${NIV[s.n-1].toLowerCase()}`:duJour(p)?'À refaire aujourd’hui, de mémoire':`Réussi. Revient dans ${pl(s.d-jour(),'jour')}`};
 app.innerHTML=`<div class="top"><div class="in"><a class="retour" href="../">Sommaire d’Yvain</a><h1>Je décris</h1><p style="margin:0">Apprends à présenter un personnage en quatre phrases.</p></div></div>
 <main>${rev.length?`<p><b>À refaire aujourd’hui :</b> ${rev.map(p=>p.nom).join(', ')}.</p>`:''}
 <details class="meth" ${PERSONNAGES.some(p=>S[p.id]?.n>1)?'':'open'}><summary>La méthode</summary>
 <p>Pour chaque personnage, réponds à quatre questions, toujours dans le même ordre. Une question, une phrase. Voici un exemple avec Keu.</p>
 ${METHODE.map(([q,x,c],i)=>`<div class="pas"><b>${i+1}. ${q}</b><p class="model">${x}</p><p class="mut">${c}</p></div>`).join('')}
 <p><b>Avant d’écrire, parle.</b> Dis ta phrase à voix haute. Si elle est claire à l’oral, écris-la.</p></details>
 <h3>Choisis un personnage</h3>
 <ul class="list">${PERSONNAGES.map(p=>`<li><a href="#${p.id}"><span><b>${p.nom}</b><span class="mut">${typo(sous(p))}</span></span>${barre(etat(p))}</a></li>`).join('')}</ul>
 <p class="mut" style="margin-top:24px">Tes textes restent sur ton téléphone.</p>
 <p style="margin-top:28px"><button class="btn alt" id="eff">Effacer ma progression</button></p></main>`;
 arme($('#eff'),'Oui, effacer aussi mes textes',()=>{PERSONNAGES.forEach(p=>delete S[p.id]);save();accueil()})}
function page(p,n){const s=etat(p),max=Math.min(4,s.n);n=Math.min(n||max,max);
 app.innerHTML=`<main><a class="retour" href="#">Tous les personnages</a><h1>${p.nom}</h1>
 <div class="niv" role="group" aria-label="Niveaux">${NIV.map((t,i)=>`<a ${i<max?`href="#${p.id}-${i+1}"`:'aria-disabled="true"'} ${i+1==n?'aria-current="step"':''} aria-label="Niveau ${i+1} : ${t}${i<max?'':', pas encore ouvert'}">${i+1}</a>`).join('')}</div>
 <h2>${NIV[n-1]}</h2><div id="ex"></div>${s.h.length?`<details class="mes"><summary>Mes textes sur ${p.nom=='Le lion'?'le lion':p.nom}</summary>${s.h.map(h=>`<p class="mut" style="margin:14px 0 2px">${new Date(h[0]*864e5).toLocaleDateString('fr-FR',{day:'numeric',month:'long',timeZone:'UTC'})}, niveau ${h[1]}</p><p class="txt">${esc(h[2])}</p>`).join('')}</details>`:''}</main>`;
 [ordre,trous,ecrire3,ecrire4][n-1]($('#ex'),p,s,n)}
function gagne(el,p,s,n,msg){if(s.n==n){s.n=n+1;if(n==4){s.b=2;s.d=jour()+JOURS[2]}}save();
 const suite=n<4?`<a class="btn" href="#${p.id}-${n+1}">Niveau ${n+1} : ${NIV[n].toLowerCase()}</a>`:'<a class="btn" href="#">Choisir un autre personnage</a>';
 const d=document.createElement('div');d.className='fin';d.tabIndex=-1;d.innerHTML=`<p><b class="ok">${typo(msg)}</b>${n==4?typo(` ${p.nom} revient dans ${pl(s.d-jour(),'jour')}.`):''}</p><div class="row">${suite}</div>`;
 el.append(d);d.focus({preventScroll:true});d.scrollIntoView({block:'nearest',behavior:'smooth'});
 document.querySelectorAll('.niv a').forEach((a,i)=>{if(i<Math.min(4,s.n)){a.href=`#${p.id}-${i+1}`;a.removeAttribute('aria-disabled')}})}
// Niveau 1 : chaque question attend sa phrase
function ordre(el,p,s,n){const Q=questions(p),L=mel([0,1,2,3]);let i=0;
 el.innerHTML=`<p>Touche la phrase qui répond à la question.</p><div class="deja"></div><p class="ask" aria-live="polite"></p><div class="ch4"></div><p class="e" aria-live="polite"></p>`;
 const draw=()=>{$('.deja',el).innerHTML=p.ordre.slice(0,i).map((t,j)=>`<p class="lg"><small>${Q[j]}</small>${t}</p>`).join('');
  $('.ask',el).textContent=i<4?`${i+1}. ${Q[i]}`:'';$('.ask',el).hidden=i>3;
  $('.ch4',el).innerHTML=L.filter(j=>j>=i).map(j=>`<button class="o" data-j="${j}">${p.ordre[j]}</button>`).join('')};
 draw();el.onclick=e=>{const b=e.target.closest('.o');if(!b)return;const j=+b.dataset.j;
  if(j==i){i++;draw();$('.e',el).innerHTML='';if(i>3)gagne(el,p,s,n,'Voilà une description complète. Lis-la à voix haute.')}
  else $('.e',el).innerHTML=typo(`<b class="no">Pas celle-ci.</b> Cette phrase répond à : « ${Q[j]} »`)}}
// Niveau 2 : toucher un début, puis sa suite
function trous(el,p,s,n){const B=mel([...p.trous.map(t=>t[1]),...p.pieges]),r=[null,null,null,null],Q=questions(p);let i=0,ok=false;
 const draw=(msg='')=>{el.innerHTML=`<p>Touche la bonne suite pour chaque phrase.</p>${p.trous.map((t,j)=>`<button class="trou" data-t="${j}" aria-pressed="${!ok&&j==i}" ${ok?'disabled':''}><small>${Q[j]}</small>${t[0].replace(/…$/,'')} ${r[j]==null?'<i>…</i>':`<b>${B[r[j]]}</b>`}</button>`).join('')}
  ${ok?'':`<div class="chips">${B.map((t,j)=>r.includes(j)?'':`<button data-b="${j}">${t}</button>`).join('')}</div><button class="btn go" ${r.includes(null)?'disabled':''}>Vérifier</button>`}<p class="e" aria-live="polite">${msg}</p>`};
 draw();el.onclick=e=>{const b=e.target.closest('button');if(!b||ok)return;
  if(b.dataset.t){i=+b.dataset.t;r[i]=null;draw()}
  else if(b.dataset.b){r[i]=+b.dataset.b;const v=r.indexOf(null);if(v>-1)i=v;draw()}
  else if(b.matches('.go')){const f=[0,1,2,3].filter(j=>B[r[j]]!=p.trous[j][1]);if(!f.length){ok=true;draw();gagne(el,p,s,n,'Tout est juste. Lis la description à voix haute.')}
   else{f.forEach(j=>r[j]=null);i=f[0];draw(typo(`<b class="no">Presque.</b> ${f.length>1?`${f.length} phrases sont à refaire`:'Une phrase est à refaire'} : ${f.map(j=>NOMS[j]).join(', ')}.`))}}}}
// Niveaux 3 et 4 : écrire, relire, comparer
const ecrire3=(el,p,s,n)=>ecriture(el,p,s,n,questions(p)),ecrire4=(el,p,s,n)=>ecriture(el,p,s,n,null);
function ecriture(el,p,s,n,Q){const nbc=Q?4:1;let T=s.x[n];if(!Array.isArray(T)||T.length!=nbc)T=s.x[n]=Array(nbc).fill('');
 const refait=n==4&&s.n>4,attendu=refait&&duJour(p);
 const texte=()=>T.map(t=>t.trim()).filter(Boolean).join(' ');
 const manque=()=>s.v[n]?[0,1,2,3].filter(i=>!s.v[n][i]):[];
 const poser=()=>{const m=manque();
  el.innerHTML=`<p>${Q?'Réponds à chaque question par une phrase.':`Présente ${p.nom=='Le lion'?'le lion':p.nom} en quatre phrases, sans aide.`} ${Q?'Dis-la':'Dis-les'} d’abord à voix haute. Ensuite, écris, ou dicte avec le micro du clavier.</p>`
  +(m.length?`<p><b class="no">À reprendre :</b> ${m.map(i=>NOMS[i]).join(', ')}.</p>`:'')
  +T.map((t,i)=>`<div class="ec ${Q&&m.includes(i)?'rep':''}">${Q?`<label for="t${i}">${i+1}. ${Q[i]}</label>`:''}<textarea id="t${i}" data-i="${i}" rows="${Q?2:7}" ${Q?'':`aria-label="Ta description"`} lang="fr" autocapitalize="sentences" placeholder="Écris ici…">${esc(t)}</textarea></div>`).join('')
  +(Q?`<details class="aide"><summary>Un coup de pouce</summary><p>Tu peux commencer ainsi :</p><ul>${debuts(p).map(d=>`<li>${d}</li>`).join('')}</ul><p>Des mots pour le caractère :</p><div class="w">${p.mots.map(m=>`<span>${m}</span>`).join('')}</div><p>Des scènes pour la preuve :</p><div class="w">${p.scenes.map(m=>`<span>${m}</span>`).join('')}</div></details>`:'')
  +'<div class="row"><button class="btn fini">Comparer avec un exemple</button></div><p class="e" aria-live="polite"></p><div class="suite"></div>';
 el.oninput=e=>{const i=e.target.dataset.i;if(i!=null){T[i]=e.target.value;save();$('.e',el).textContent=''}};
  $('.fini',el).onclick=()=>{const v=T.findIndex(t=>!t.trim());if(v>-1){$('.e',el).textContent=Q?`Écris d’abord une phrase pour la question ${v+1}.`:'Écris d’abord ta description, même courte.';$('#t'+v).focus();return}comparer()}};
 // L'élève compare avec un modèle et coche elle-même : l'appli ne corrige pas ses phrases
 const comparer=()=>{s.e[n]=(s.e[n]||0)+1;save();
  el.innerHTML=`<h3>Ton texte</h3><p class="txt model">${esc(texte())}</p><h3>Un exemple</h3><p class="mut">Ton texte peut être différent et juste.</p><p class="model">${p.modele.join(' ')}</p>
  <h3>Vérifie ton texte</h3><p class="mut">Coche seulement ce que tu retrouves dans ton texte.</p>${CRIT(p).map((c,i)=>`<label class="c"><input type="checkbox" data-v="${i}"><span>${c}</span></label>`).join('')}<div class="row"><button class="btn ok4">Valider</button></div>`;
  scrollTo(0,0);$('.ok4',el).onclick=()=>verdict([...el.querySelectorAll('[data-v]')].map(x=>x.checked))};
 const verdict=v=>{s.v[n]=v;save();if(v.every(Boolean))return reussi();poser();scrollTo(0,0)};
 const reussi=()=>{const t=texte();s.h=[[jour(),n,t],...s.h].slice(0,8);
  if(attendu){s.b=Math.min(4,(s.b||1)+(s.e[n]>1?0:1));s.d=jour()+JOURS[s.b]}
  delete s.v[n];delete s.e[n];delete s.x[n];save();
  el.innerHTML=`<p class="txt model">${esc(t)}</p><div class="row"><button class="btn alt env">Envoyer mon texte à un parent</button></div>`;
  $('.env',el).onclick=async e=>{const b=e.target,m=`${p.nom}, niveau ${n} :\n${t}`;try{if(navigator.share)await navigator.share({text:m});else{await navigator.clipboard.writeText(m);b.textContent='Texte copié'}}catch(x){if(x.name!='AbortError')b.textContent='Envoi impossible ici'}};
  gagne(el,p,s,n,'Ta description est complète.');scrollTo(0,0)};
 poser()}
function route(){const[,id,n]=location.hash.match(/^#([a-z]+)(?:-([1-4]))?$/)||[],p=PERSONNAGES.find(x=>x.id==id);p?page(p,+n):accueil();scrollTo(0,0)}
addEventListener('hashchange',route);route();
}
