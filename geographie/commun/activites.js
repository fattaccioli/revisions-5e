// Moteur des activités d'un chapitre. Le contenu est dans contenu.js, à côté de la page du chapitre.
{
const app=$('#app'),S=lire(CLE,{a:{},x:{},c:{}});
const save=()=>{S.fait=ACTIVITES.reduce((n,A)=>n+fait(A),0);S.total=ACTIVITES.reduce((n,A)=>n+A.q.length,0);ecrire(CLE,S)};
// --- progression ---
const fait=(A)=>A.q.filter((q,i)=>S.a[A.id+'.'+i]?.f).length;
const barre=(n,t)=>`<span class="pct ${n==t?'full':''}" role="img" aria-label="${n} sur ${t}"><i style="width:${n/t*100}%"></i></span>`;
// --- questions : chaque type dessine dans el ; fin(ok) enregistre ---
const T={
qcm(el,q,k,st,fin){el.innerHTML=q.o.map((o,i)=>`<button class="o" data-i="${i}">${o}</button>`).join('')+'<p class="e" aria-live="polite"></p>';
 const show=i=>{el.querySelectorAll('.o').forEach((b,j)=>{b.disabled=true;if(j==q.c)b.classList.add('good');else if(j==i)b.classList.add('bad')});$('.e',el).innerHTML=(i==q.c?'<b class="ok">Juste.</b> ':'<b class="no">Pas tout à fait.</b> ')+q.e};
 if(st)show(st.v);el.onclick=e=>{const b=e.target.closest('.o');if(!b||b.disabled)return;const i=+b.dataset.i;fin(i==q.c,i);show(i)}},
num(el,q,k,st,fin){el.innerHTML=`<form class="row" style="align-items:center"><input type="text" inputmode="decimal" id="${k}" aria-label="Réponse" autocomplete="off"> ${q.u} <button class="btn">Vérifier</button></form><p class="e" aria-live="polite"></p>`;
 const inp=$('input',el),out=(ok)=>$('.e',el).innerHTML=(ok?'<b class="ok">Juste.</b> ':'<b class="no">Pas tout à fait.</b> ')+q.e;
 if(st){inp.value=st.v;out(st.ok)}
 $('form',el).onsubmit=e=>{e.preventDefault();const v=parseFloat(inp.value.replace(',','.'));if(isNaN(v)){$('.e',el).textContent='Écris un nombre.';return}const ok=Math.abs(v-q.v)<=(q.u=='fois'?.5:.01);fin(ok,inp.value);out(ok);inp.blur()}},
txt(el,q,k,st,fin){el.innerHTML=`<textarea id="${k}" rows="${q.r}" aria-label="Ta réponse" placeholder="Écris ici…"></textarea>${q.mots?'<div class="w" aria-label="Mots à utiliser"></div>':''}<div class="row"><button class="btn v">Voir le corrigé</button>${q.r>6?'<button class="btn alt cp">Copier ma réponse</button>':''}</div><div class="s"></div>`;
 const ta=$('textarea',el);ta.value=S.x[k]||'';
 const mots=()=>{if(q.mots)$('.w',el).innerHTML=q.mots.map(m=>`<span class="${norm(ta.value).includes(norm(m))?'in1':''}">${m}</span>`).join('')};mots();
 ta.oninput=()=>{S.x[k]=ta.value;save();mots()};
 const voir=(st)=>{$('.v',el).hidden=true;$('.s',el).innerHTML=`<div class="model">${q.m}${(q.ck||[]).map((c,i)=>`<label class="c"><input type="checkbox" data-c="${k}.${i}" ${S.c[k+'.'+i]?'checked':''}><span>${c}</span></label>`).join('')}</div><p class="e">Ta réponse est :</p><div class="row"><button class="btn alt" data-r="1" aria-pressed="${st?.ok===true}">Juste</button><button class="btn alt" data-r="0" aria-pressed="${st?.ok===false}">À revoir</button></div><p class="e m" aria-live="polite">${st?(st.ok?'<b class="ok">Noté : juste.</b>':'<b class="no">Noté : à revoir.</b>'):''}</p>`};
 if(st)voir(st);
 el.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.matches('.v')){if(!ta.value.trim()){ta.focus();ta.placeholder='Essaie d’abord d’écrire une réponse, même courte.';return}voir()}
  else if(b.matches('.cp')){try{await navigator.clipboard.writeText(ta.value);b.textContent='Copié'}catch(x){ta.focus();ta.select()}}
  else if(b.dataset.r){const ok=b.dataset.r=='1';fin(ok,0);$('.m',el).innerHTML=ok?'<b class="ok">Noté : juste.</b>':'<b class="no">Noté : à revoir.</b>'}}},
tri(el,q,k,st,fin){const r=st?.v||[];
 const draw=()=>{el.innerHTML=q.l.map(([n,c],i)=>`<div style="margin:0 0 14px">${n}<div class="chips" style="margin:6px 0 0">${q.cats.map((t,j)=>`<button data-i="${i}" data-j="${j}" aria-pressed="${r[i]===j}">${t}</button>`).join('')}${st?(r[i]===c?'<b class="ok" style="align-self:center">Juste</b>':`<b class="no" style="align-self:center">${q.cats[c]}</b>`):''}</div></div>`).join('')+(st?`<p class="e">${q.e}</p>${q.fin?carte('med',{cls:n=>IDH_MED[n]>.8?'R':IDH_MED[n]>=.7?'O':IDH_MED[n]?'J':'x',limite:1}):''}`:'<button class="btn go">Vérifier</button><p class="e" aria-live="polite"></p>')};
 draw();el.onclick=e=>{const b=e.target.closest('button');if(!b||st)return;if(b.matches('.go')){if(q.l.some((_,i)=>r[i]==null)){$('.e',el).textContent='Réponds d’abord à toutes les lignes.';return}st={v:r};fin(q.l.every((l,i)=>r[i]===l[1]),r);draw()}else{r[b.dataset.i]=+b.dataset.j;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b))}}},
tap(el,q,k,st,fin){let i=0,err=0,bons=0;const villes=new Set(M[q.map].c.map(c=>c[0]));
 const fini=v=>{el.innerHTML=`<p class="e"><b class="ok">Terminé :</b> ${v} sur ${q.l.length} trouvés du premier coup.</p><button class="btn alt re">Recommencer la carte</button>`;$('.re',el).onclick=start};
 const start=()=>{i=err=bons=0;ok.length=0;el.innerHTML='<p class="ask" aria-live="polite"></p><div class="mm"></div><p class="e" aria-live="polite"></p>';phase()};
 const ok=[];
 const phase=()=>{const v=villes.has(q.l[i]);$('.mm',el).innerHTML=carte(q.map,{villes:v&&q.l,cls:n=>ok.includes(n)?'done':n?'':'x'});centre(el);$('.mm svg',el).onclick=tape;demande()};
 const demande=()=>$('.ask',el).textContent=`${q.l[i]} (${i+1} sur ${q.l.length})`;
 const tape=e=>{const t=e.target.closest('[data-n]');if(!t)return;const n=t.dataset.n,b=q.l[i],svg=$('.mm svg',el),out=$('.e',el);
  if(n==b){if(!err)bons++;ok.push(b);out.innerHTML='<b class="ok">Oui.</b>';const p=svg.querySelector(`path[data-n="${b}"]`)||t,bb=(villes.has(b)?t:p).getBBox();svg.querySelectorAll('.lit').forEach(x=>x.classList.remove('lit'));if(!villes.has(b))p.classList.add('done');
   const L=q.map=='med'&&GEO.ml[b];etiq(svg,b,L?L[0]:bb.x+bb.width/2,L?L[1]+5:villes.has(b)?bb.y+2:bb.y+bb.height/2+5);
   const av=villes.has(b);i++;err=0;if(i==q.l.length){fin(bons>=q.l.length*.7,bons);setTimeout(()=>fini(bons),1200);svg.onclick=null;return}
   if(villes.has(q.l[i])!=av){svg.onclick=null;setTimeout(phase,900)}else demande()}
  else{err++;out.innerHTML=`<b class="no">Non.</b> ${n&&!(!villes.has(b)&&villes.has(n))?'Tu as touché : '+n+'.':'Essaie encore.'}`;
   if(err==2){out.innerHTML+=' Regarde : c’est ici.';const p=[...svg.querySelectorAll(`[data-n="${b}"]`)].pop();if(villes.has(b)){p.setAttribute('fill','#d6452b99')}else svg.querySelector(`path[data-n="${b}"]`).classList.add('lit')}}};
 st?fini(st.v):start()},
peint(el,q,k,st,fin){const r=st?.v||{};let c=q.cols[0][0];const bon=v=>v>.8?'R':q.cols.length==2?'O':v>=.7?'O':'J';
 el.innerHTML=`<div class="idh">${Object.entries(q.idh).map(([n,v])=>`<div><span>${n}</span><b>${nf(v.toFixed(2))}</b></div>`).join('')}</div><p class="mut">Choisis une couleur, puis touche les pays.</p><div class="pal">${q.cols.map(([k,t],i)=>`<button data-k="${k}" style="background:var(--${k})" aria-pressed="${!i}">${t}</button>`).join('')}</div>${carte(q.map,{cls:n=>r[n]||(q.idh[n]?'':'x')})}<div class="row"><button class="btn go">Vérifier</button></div><p class="e" aria-live="polite">${st?.ok?'<b class="ok">Tout est juste.</b> '+q.e:''}</p>`;centre(el);
 el.onclick=e=>{const b=e.target.closest('.pal button'),p=e.target.closest('[data-n]'),out=$('.e',el);
  if(b){c=b.dataset.k;el.querySelectorAll('.pal button').forEach(x=>x.setAttribute('aria-pressed',x==b))}
  else if(p&&q.idh[p.dataset.n]){const n=p.dataset.n;r[n]=c;$(`path[data-n="${n}"]`,el).setAttribute('class',c);out.textContent=n}
  else if(e.target.matches('.go')){const m=Object.keys(q.idh),v=m.filter(n=>!r[n]),f=m.filter(n=>r[n]&&r[n]!=bon(q.idh[n]));
   if(v.length){out.textContent=`Il reste à colorier : ${v.join(', ')}.`;return}
   fin(!f.length,{...r});out.innerHTML=f.length?`<b class="no">À corriger :</b> ${f.join(', ')}. Compare leur IDH avec les couleurs.`:'<b class="ok">Tout est juste.</b> '+q.e}}},
points(el,q,k,st,fin){let i=st?q.l.length:0,ess=0,rat=0,g=null;
 const draw=(msg='')=>{const n=q.l.slice(0,i),F=i==q.l.length,pr=n.filter(p=>p[0]<=2025),pj=n.filter(p=>p[0]>=2025);
  const gr=graphe({x:[1960,2050],y:[0,400],xt:[1960,1980,2000,2020,2040],yt:[0,50,100,150,200,250,300,350,400],lab:'Repère : années et millions d’habitants',s:F?[{c:BL,p:pr},{c:BL,d:'5 5',p:pj}]:[],extra:(X,Y)=>n.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="${BL}"/>`).join('')+(g?`<path d="M${g[0]} ${Y(400)}V${Y(0)}M${X(1960)} ${g[1]}H${X(2050)}" stroke="var(--hot)" stroke-dasharray="3 3"/><circle cx="${g[0]}" cy="${g[1]}" r="7" fill="var(--hot)"/>`:'')});
  el.innerHTML=(F?'<p class="e"><b class="ok">Courbe terminée.</b> En pointillés : la projection.</p>':`<p class="ask">${q.l[i][0]} : ${nf(q.l[i][1])} millions</p>`)+gr.svg+`<p class="mut">Axe vertical : millions d’habitants. Axe horizontal : années.</p><div class="row">${F?'<button class="btn alt re">Recommencer</button>':'<button class="btn go">Valider le point</button>'}</div><p class="e" aria-live="polite">${msg}</p>`;
  if(F){$('.re',el).onclick=()=>{i=ess=rat=0;g=null;draw()};return}
  const svg=$('svg',el);svg.onclick=e=>{const b=svg.getBoundingClientRect(),z=gr.W/b.width;g=[Math.max(gr.L,Math.min(gr.W-gr.R,(e.clientX-b.left)*z)),Math.max(gr.T,Math.min(gr.H-gr.B,(e.clientY-b.top)*z))];draw()};
  $('.go',el).onclick=()=>{if(!g){draw('Touche d’abord le graphique pour poser ton point.');return}const[a,v]=q.l[i],dx=(g[0]-gr.X(a)),dy=(g[1]-gr.Y(v));
   if(Math.abs(dx)<=13&&Math.abs(dy)<=13){i++;ess=0;g=null;if(i==q.l.length)fin(rat<=2,1);draw('<b class="ok">Bien placé.</b>')}
   else{ess++;rat++;const h=[Math.abs(dx)>13?(dx>0?'plus à gauche':'plus à droite'):'',Math.abs(dy)>13?(dy>0?'plus haut':'plus bas'):''].filter(Boolean).join(' et ');draw(`<b class="no">Pas encore :</b> le point est ${h}.`)}}};
 draw()}};
// --- écrans ---
function accueil(){let s='';const tot=ACTIVITES.reduce((n,A)=>n+A.q.length,0),f=ACTIVITES.reduce((n,A)=>n+fait(A),0),nx=ACTIVITES.find(A=>fait(A)<A.q.length);
 app.innerHTML=`<div class="top"><div class="map" style="border-radius:0;pointer-events:none">${carte('med').replace(/^<div[^>]*>|<\/div>$/g,'')}</div><div class="in"><p style="margin:0"><a href="../../">Tous les chapitres</a></p><h1>${TITRE}</h1><p>${SOUS}</p><p style="margin:0">${f?`${f} questions faites sur ${tot}`:`${ACTIVITES.length} activités`}</p></div></div>
 <main><div class="row">${nx?`<a class="btn" style="text-decoration:none;text-align:center" href="#${nx.id}">${f?'Continuer':'Commencer'} : ${nx.n}</a>`:''}<a class="btn alt" style="text-decoration:none;text-align:center" href="../../flashcards/#${CHAPITRE}">Flashcards du chapitre</a></div>
 ${ACTIVITES.map((A,i)=>`${A.s?`${i?'</ul>':''}<h3>${A.s}</h3><ul class="list">`:''}<li><a href="#${A.id}"><span><b>${i+1}. ${A.n}</b></span>${barre(fait(A),A.q.length)}</a></li>`).join('')}</ul>
 <p class="mut" style="margin-top:24px">Tes réponses restent sur ce téléphone.</p>${PDF.length?`<h3>À imprimer</h3><ul class="list">${PDF.map(([f,n])=>`<li><a href="${f}"><span><b>${n}</b></span></a></li>`).join('')}</ul>`:''}</main>`}
function activite(A){const i=ACTIVITES.indexOf(A),nx=ACTIVITES[i+1];
 app.innerHTML=`<main><p class="mut" style="margin:0">Activité ${i+1} sur ${ACTIVITES.length}</p><h1>${A.n}</h1>${A.i?`<p>${A.i}</p>`:''}${A.h||''}${A.g?G[A.g]():''}<div id="qs"></div>
 <div class="row">${nx?`<a class="btn" style="text-decoration:none;text-align:center" href="#${nx.id}">Suite : ${nx.n}</a>`:'<a class="btn" style="text-decoration:none;text-align:center" href="#bilan">Faire le bilan</a>'}<button class="btn alt" id="raz">Refaire cette activité</button></div></main>`;
 A.q.forEach((q,j)=>{const k=A.id+'.'+j,d=document.createElement('section');d.className='q';d.innerHTML=`<p>${q.q}</p><div></div>`;$('#qs').append(d);T[q.t](d.lastChild,q,k,S.a[k],(ok,v)=>{S.a[k]={f:1,ok,v};save()})});
 $('#raz').onclick=()=>{A.q.forEach((q,j)=>{const k=A.id+'.'+j;delete S.a[k];delete S.x[k];for(const c in S.c)if(c.startsWith(k+'.'))delete S.c[c]});save();activite(A);scrollTo(0,0)}}
function bilan(){const rev=ACTIVITES.filter(A=>A.q.some((q,j)=>S.a[A.id+'.'+j]?.ok===false));
 app.innerHTML=`<main><h1>Est-ce que je sais… ?</h1>${BILAN.map(([t,l],i)=>`<h3>${t}</h3>`+l.map((x,j)=>`<label class="c"><input type="checkbox" data-c="b${i}.${j}" ${S.c[`b${i}.${j}`]?'checked':''}><span>${x}</span></label>`).join('')).join('')}
 <h3>À retravailler</h3>${rev.length?`<ul class="list">${rev.map(A=>`<li><a href="#${A.id}"><span><b>${A.n}</b></span></a></li>`).join('')}</ul>`:'<p>Les activités où tu as fait des erreurs s’afficheront ici.</p>'}
 <h3>Pour finir : 5 minutes à l’oral</h3><p>${ORAL}</p></main>`}
document.addEventListener('change',e=>{const c=e.target.dataset?.c;if(c){S.c[c]=e.target.checked;save()}});
function route(){const h=location.hash.slice(1),A=ACTIVITES.find(a=>a.id==h);if(A)activite(A);else if(h=='fiche')app.innerHTML=`<main>${FICHE}</main>`;else if(h=='bilan')bilan();else accueil();
 document.querySelectorAll('nav a[href^="#"]').forEach(a=>{const on=a.hash=='#'+(A||!['fiche','bilan'].includes(h)?'accueil':h);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});scrollTo(0,0)}
addEventListener('hashchange',route);route();
}
