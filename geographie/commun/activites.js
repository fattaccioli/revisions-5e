// Moteur des activités d'un chapitre. Le contenu est dans contenu.js, à côté de la page du chapitre.
// Données gardées dans le navigateur (S) : a = réponses validées, p = travail en cours, x = textes écrits, c = cases cochées, s = scores.
{
typos(ACTIVITES);typos(BILAN);
const app=$('#app'),S=lire(CLE,{});
for(const n of 'apxcs')if(!S[n]||typeof S[n]!='object'||Array.isArray(S[n]))S[n]={};
// Clé de chaque question : son numéro, ou son nom k, ou cle si elle vient d'une autre activité. Une question ajoutée reçoit toujours un k, pour ne pas décaler les réponses déjà enregistrées.
const Q={};
for(const A of ACTIVITES){let n=0;A.q.forEach(q=>{q.key=q.cle||A.id+'.'+(q.k||n++);Q[q.key]=q})}
// --- scores : [bonnes réponses, total] ---
const juste=(q,n)=>q.cols.length==2?(q.idh[n]>.8?'R':'O'):q.idh[n]>.8?'R':q.idh[n]>=.7?'O':'J';
const points=(q,st)=>{const v=st.v;switch(q.t){
 case'tri':return[q.l.filter((l,i)=>v?.[i]===l[1]).length,q.l.length];
 case'tap':return[Math.min(+v||0,q.l.length),q.l.length];
 case'peint':{const n=Object.keys(q.idh);return[n.filter(x=>v?.[x]==juste(q,x)).length,n.length]}
 case'points':return[v?.b??(st.ok?q.l.length:0),q.l.length];
 default:return[st.ok?1:0,1]}};
const total=q=>({tri:1,tap:1,points:1}[q.t]?q.l.length:q.t=='peint'?Object.keys(q.idh).length:1);
for(const k in S.a)if(Q[k]&&S.a[k]?.f&&!S.s[k])S.s[k]=points(Q[k],S.a[k]);
const somme=ks=>{let g=0,t=0,reste=0;for(const k of ks)if(S.s[k]){g+=S.s[k][0];t+=S.s[k][1]}else reste++;return{g,t,reste}};
const phrase=ks=>{const r=somme(ks);return(r.t?`<b>${r.g} sur ${r.t}</b> ${r.g>1?'bonnes réponses':'bonne réponse'}`:'Pas encore de réponse')+(r.t&&r.reste?`, ${pl(r.reste,'question')} à faire`:'')};
const cles=A=>A.q.map(q=>q.key);
const save=()=>{S.fait=ACTIVITES.reduce((n,A)=>n+fait(A),0);S.total=Object.keys(Q).length;const r=somme(Object.keys(Q));S.bon=r.g;S.sur=r.t;ecrire(CLE,S)};
// --- progression ---
const fait=A=>A.q.filter(q=>S.a[q.key]?.f).length;
const barre=(n,t)=>`<span class="pct ${n==t?'full':''}" role="img" aria-label="${n} sur ${t}"><i style="width:${n/t*100}%"></i></span>`;
const OUI='<b class="ok">Juste.</b> ',NON='<b class="no">Pas tout à fait.</b> ';
// --- questions : chaque type dessine dans el. fin(ok,v) enregistre la réponse, cours(v) garde le travail en cours ---
const T={
qcm(el,q,k,st,fin){el.innerHTML=q.o.map((o,i)=>`<button class="o" data-i="${i}">${o}</button>`).join('')+'<p class="e" aria-live="polite"></p>';
 const show=i=>{el.querySelectorAll('.o').forEach((b,j)=>{b.disabled=true;if(j==q.c)b.classList.add('good');else if(j==i)b.classList.add('bad')});$('.e',el).innerHTML=(i==q.c?OUI:NON)+q.e};
 if(st)show(st.v);el.onclick=e=>{const b=e.target.closest('.o');if(!b||b.disabled)return;const i=+b.dataset.i;fin(i==q.c,i);show(i)}},
num(el,q,k,st,fin){el.innerHTML=`<form class="row" style="align-items:center"><input type="text" inputmode="decimal" id="${k}" aria-label="Réponse" autocomplete="off"> ${q.u} <button class="btn">Vérifier</button></form><p class="e" aria-live="polite"></p>`;
 const inp=$('input',el),out=ok=>$('.e',el).innerHTML=(ok?OUI:NON)+q.e;
 if(st){inp.value=st.v;out(st.ok)}if(S.x[k]!=null){inp.value=S.x[k];$('.e',el).innerHTML=''}
 inp.oninput=()=>{S.x[k]=inp.value;save();$('.e',el).innerHTML=''};
 $('form',el).onsubmit=e=>{e.preventDefault();const v=parseFloat(inp.value.replace(',','.'));if(isNaN(v)){$('.e',el).textContent='Écris un nombre.';return}const ok=v>=q.v-.01&&v<=(q.max||q.v)+.01;delete S.x[k];fin(ok,inp.value);out(ok);inp.blur()}},
// mot : réponse courte écrite, corrigée toute seule. q.v = réponses acceptées, la première est le modèle ; q.pro = pronoms sujets facultatifs
mot(el,q,k,st,fin){el.innerHTML=`<form class="row" style="align-items:center"><input type="text" class="mot" id="${k}" lang="it" aria-label="Réponse" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"> <button class="btn">Vérifier</button></form><p class="e" aria-live="polite"></p>`;
 const inp=$('input',el),net=s=>s.toLowerCase().replace(/[’‘`]/g,"'").replace(/[.!?,;]/g,' ').replace(/e'(?= |$)/g,'è').replace(/\s+/g,' ').trim(),pro=s=>q.pro?s.replace(/^(io|tu|lui|lei|noi|voi|loro) /,''):s;
 const juge=v=>{const a=pro(net(v));return q.v.some(x=>pro(net(x))==a)?2:q.v.some(x=>norm(pro(net(x)))==norm(a))?1:0};
 const out=v=>{const j=juge(v);$('.e',el).innerHTML=(j?OUI:NON)+(j==2?'':(j?'Attention à l’accent\u00a0: ':'Réponse\u00a0: ')+`<b lang="it">${q.v[0]}</b>. `)+(q.e||'')};
 if(st){inp.value=st.v;out(st.v)}if(S.x[k]!=null){inp.value=S.x[k];$('.e',el).innerHTML=''}
 inp.oninput=()=>{S.x[k]=inp.value;save();$('.e',el).innerHTML=''};
 $('form',el).onsubmit=e=>{e.preventDefault();const v=inp.value;if(!v.trim()){$('.e',el).textContent='Écris ta réponse.';return}delete S.x[k];fin(juge(v)>0,v);out(v);inp.blur()}},
txt(el,q,k,st,fin,cours){el.innerHTML=`<textarea id="${k}" rows="${q.r}" aria-label="Ta réponse" placeholder="Écris ici…"></textarea>${q.mots?'<div class="w" aria-label="Mots à utiliser"></div>':''}<div class="row"><button class="btn v">Voir le corrigé</button>${q.r>6?'<button class="btn alt cp">Copier ma réponse</button>':''}</div><div class="s"></div>`;
 const ta=$('textarea',el);ta.value=S.x[k]||'';
 const mots=()=>{if(q.mots)$('.w',el).innerHTML=q.mots.map(m=>`<span class="${norm(ta.value).includes(norm(m))?'in1':''}">${m}</span>`).join('')};mots();
 ta.oninput=()=>{S.x[k]=ta.value;save();mots()};
 const note=ok=>ok==null?'Choisis pour enregistrer ta réponse.':ok?'<b class="ok">Noté : juste.</b>':'<b class="no">Noté : à revoir.</b>';
 const voir=st=>{$('.v',el).hidden=true;$('.s',el).innerHTML=`<div class="model">${q.m}${(q.ck||[]).map((c,i)=>`<label class="c"><input type="checkbox" data-c="${k}.${i}" ${S.c[k+'.'+i]?'checked':''}><span>${c}</span></label>`).join('')}</div><p class="e">Compare avec le corrigé. Ta réponse est :</p><div class="row"><button class="btn alt" data-r="1" aria-pressed="${st?.ok===true}">Juste</button><button class="btn alt" data-r="0" aria-pressed="${st?.ok===false}">À revoir</button></div><p class="e m" aria-live="polite">${note(st?.ok)}</p>`};
 if(st||S.p[k])voir(st);
 el.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.matches('.v')){if(!ta.value.trim()){ta.focus();ta.placeholder='Essaie d’abord d’écrire une réponse, même courte.';return}cours(1);voir()}
  else if(b.matches('.cp')){try{await navigator.clipboard.writeText(ta.value);b.textContent='Copié'}catch(x){ta.focus();ta.select()}}
  else if(b.dataset.r){const ok=b.dataset.r=='1';fin(ok,0);el.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x==b));$('.m',el).innerHTML=note(ok)}}},
tri(el,q,k,st,fin,cours){const r=[...(st?.v||S.p[k]||[])];
 const menu=()=>q.l.map(([n,c],i)=>`<div class="lig"><span>${n}</span><select data-i="${i}" aria-label="${n}" ${st?'disabled':''}><option value="">Choisis…</option>${q.cats.map((t,j)=>`<option value="${j}" ${r[i]===j?'selected':''}>${t}</option>`).join('')}</select>${st?(r[i]===c?'<b class="ok">Juste</b>':`<b class="no">Réponse\u00a0: ${q.cats[c]}</b>`):''}</div>`).join('');
 const draw=()=>{el.innerHTML=(q.menu?menu():q.l.map(([n,c],i)=>`<div style="margin:0 0 14px">${n}<div class="chips" style="margin:6px 0 0">${q.cats.map((t,j)=>`<button data-i="${i}" data-j="${j}" aria-pressed="${r[i]===j}">${t}</button>`).join('')}${st?(r[i]===c?'<b class="ok" style="align-self:center">Juste</b>':`<b class="no" style="align-self:center">Réponse : ${q.cats[c]}</b>`):''}</div></div>`).join(''))+(st?`<p class="e">${q.e}</p>${q.fin?G[q.fin]():''}`:'<button class="btn go">Vérifier</button><p class="e" aria-live="polite"></p>')};
 draw();if(q.menu)el.onchange=e=>{const s=e.target;if(st||s.tagName!='SELECT')return;if(s.value==='')delete r[s.dataset.i];else r[s.dataset.i]=+s.value;cours([...r])};
 el.onclick=e=>{const b=e.target.closest('button');if(!b||st)return;if(b.matches('.go')){if(q.l.some((_,i)=>r[i]==null)){$('.e',el).textContent='Réponds d’abord à toutes les lignes.';return}st={v:[...r]};fin(q.l.every((l,i)=>r[i]===l[1]),st.v);draw()}else{r[b.dataset.i]=+b.dataset.j;cours([...r]);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b))}}},
// tap : q.cible = {ce qui est demandé : lieu à toucher} quand les deux diffèrent ; q.dit = {ce qui est demandé : phrase après une bonne réponse}
tap(el,q,k,st,fin,cours){const lieu=i=>q.cible?.[q.l[i]]||q.l[i],tous=q.l.map((_,i)=>lieu(i));let p,t0=0;const nb=q.l.length,villes=new Set(q.cont?[]:M[q.map].c.map(c=>c[0])),svg=()=>$('.mm svg',el);
 const re=()=>{const b=$('.re',el);b.hidden=false;b.onclick=()=>{p={i:0,err:0,bons:0};cours(p);cadre();phase()}};
 const bilan=v=>`<b class="ok">Terminé :</b> ${v} sur ${nb} du premier coup.`;
 const cadre=()=>el.innerHTML='<p class="ask" aria-live="polite"></p><div class="mm"></div><p class="e" aria-live="polite"></p><button class="btn alt re" hidden>Recommencer la carte</button>';
 const nom=n=>{const[x,y]=place(q.map,n);etiq(svg(),n,x,y)};
 const lieux=n=>svg().querySelectorAll(`path[data-n="${n}"]`);
 const phase=()=>{const b=lieu(p.i),v=villes.has(b),vus=[...new Set(tous.slice(0,p.i))];
  $('.mm',el).innerHTML=carte(q.map,{villes:v&&tous,cont:q.cont,cls:n=>vus.includes(n)?'done':n?'':'x'});centre(el);vus.filter(n=>villes.has(n)==v).forEach(nom);svg().onclick=tape;demande();if(p.err>1)indice()};
 const demande=()=>$('.ask',el).textContent=`${q.l[p.i]} (${p.i+1} sur ${nb})`;
 const indice=()=>{const b=lieu(p.i);if(villes.has(b))[...svg().querySelectorAll(`[data-n="${b}"]`)].pop().setAttribute('fill','#d6452b99');else lieux(b).forEach(x=>x.classList.add('lit'));montrer(el,q.map,b)};
 const vise=e=>{// ville la plus proche du doigt, ou pays touché
  if(!villes.has(lieu(p.i)))return e.target.closest('[data-n]');
  let m=24,r;svg().querySelectorAll('circle[data-n]').forEach(c=>{const b=c.getBoundingClientRect(),d=Math.hypot(e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2);if(d<m){m=d;r=c}});return r};
 const tape=e=>{const now=Date.now();if(now-t0<450)return;const b=lieu(p.i),v=villes.has(b),t=vise(e),out=$('.e',el);
  if(!t){if(v)out.textContent='Touche un des points noirs.';return}
  const n=t.dataset.n;
  if(n==b||(q.cont&&t.hasAttribute('data-r')&&b=='Asie')){t0=now;const su=tous.slice(0,p.i).includes(b);if(!p.err)p.bons++;p.i++;p.err=0;out.innerHTML='<b class="ok">Oui.</b> '+(q.dit?.[q.l[p.i-1]]||'');
   svg().querySelectorAll('.lit').forEach(x=>x.classList.remove('lit'));if(v)svg().querySelectorAll('circle[fill^="#d6452b"]').forEach(x=>x.setAttribute('fill','transparent'));else lieux(b).forEach(x=>x.classList.add('done'));if(!su)nom(b);
   if(p.i==nb){svg().onclick=null;fin(p.bons>=nb*.7,p.bons);$('.ask',el).innerHTML=bilan(p.bons);if(q.e)out.innerHTML+=' '+q.e;re();return}
   cours(p);if(villes.has(lieu(p.i))!=v){svg().onclick=null;setTimeout(()=>{if(el.isConnected)phase()},900)}else demande()}
  else{t0=now;p.err++;cours(p);out.innerHTML=`<b class="no">Non.</b> ${n?'Tu as touché : '+n+'.':'Essaie encore.'}`;if(p.err>1){out.innerHTML+=' Regarde : c’est ici, en rouge.';indice()}}};
 if(S.p[k]?.i<nb){p={...S.p[k]};cadre();phase()}
 else if(st){cadre();$('.ask',el).innerHTML=bilan(points(q,st)[0]);re()}
 else{p={i:0,err:0,bons:0};cadre();phase()}},
peint(el,q,k,st,fin,cours){const r={...(S.p[k]||st?.v)};let c=q.cols[0][0];const noms=Object.keys(q.idh);
 const avis=()=>{const f=noms.filter(n=>r[n]!=juste(q,n));return f.length?`<b class="no">À corriger :</b> ${f.join(', ')}. Compare leur IDH avec les couleurs.`:'<b class="ok">Tout est juste.</b> '+q.e};
 el.innerHTML=`<div class="idh">${Object.entries(q.idh).map(([n,v])=>`<div><span>${n}</span><b>${nf(v.toFixed(2))}</b></div>`).join('')}</div><p class="mut">Choisis une couleur, puis touche les pays.</p><div class="pal">${q.cols.map(([k,t],i)=>`<button data-k="${k}" style="background:var(--${k})" aria-pressed="${!i}">${t}</button>`).join('')}</div>${carte(q.map,{cls:n=>r[n]||(q.idh[n]?'':'x')})}<div class="row"><button class="btn go">Vérifier</button></div><p class="e" aria-live="polite">${st&&!S.p[k]?avis():''}</p>`;centre(el);
 el.onclick=e=>{const b=e.target.closest('.pal button'),p=e.target.closest('[data-n]'),out=$('.e',el);
  if(b){c=b.dataset.k;el.querySelectorAll('.pal button').forEach(x=>x.setAttribute('aria-pressed',x==b))}
  else if(p&&q.idh[p.dataset.n]){const n=p.dataset.n;r[n]=c;cours({...r});$(`path[data-n="${n}"]`,el).setAttribute('class',c);out.textContent=n}
  else if(e.target.matches('.go')){const v=noms.filter(n=>!r[n]);if(v.length){out.textContent=`Il reste à colorier : ${v.join(', ')}.`;return}
   fin(noms.every(n=>r[n]==juste(q,n)),{...r});out.innerHTML=avis()}}},
points(el,q,k,st,fin,cours){const n0=q.l.length,d=S.p[k],o=d?.i<n0?d:st?{i:n0}:{i:0};let i=o.i,ess=o.ess||0,bons=o.bons||0,rat=o.rat||0,g=null;
 const garde=()=>cours({i,ess,bons,rat});
 const draw=(msg='')=>{const n=q.l.slice(0,i),F=i==n0,pr=n.filter(p=>p[0]<=2025),pj=n.filter(p=>p[0]>=2025);
  const gr=graphe({x:[1960,2050],y:[0,400],xt:[1960,1980,2000,2020,2040],yt:[0,50,100,150,200,250,300,350,400],lab:'Repère : années et millions d’habitants',s:F?[{c:BL,p:pr},{c:BL,d:'5 5',p:pj}]:[],extra:(X,Y)=>n.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="${BL}"/>`).join('')+(g?`<path d="M${g[0]} ${Y(400)}V${Y(0)}M${X(1960)} ${g[1]}H${X(2050)}" stroke="var(--hot)" stroke-dasharray="3 3"/><circle cx="${g[0]}" cy="${g[1]}" r="7" fill="var(--hot)"/>`:'')});
  el.innerHTML=(F?'<p class="e"><b class="ok">Courbe terminée.</b> En pointillés : la projection.</p>':`<p class="ask">${q.l[i][0]} : ${nf(q.l[i][1])} millions</p>`)+gr.svg+`<p class="mut">Axe vertical : millions d’habitants. Axe horizontal : années.</p><div class="row">${F?'<button class="btn alt re">Recommencer</button>':'<button class="btn go">Valider le point</button>'}</div><p class="e" aria-live="polite">${msg}</p>`;
  if(F){$('.re',el).onclick=()=>{i=ess=bons=rat=0;g=null;garde();draw()};return}
  const svg=$('svg',el);svg.onclick=e=>{const b=svg.getBoundingClientRect(),z=gr.W/b.width;g=[Math.max(gr.L,Math.min(gr.W-gr.R,(e.clientX-b.left)*z)),Math.max(gr.T,Math.min(gr.H-gr.B,(e.clientY-b.top)*z))];draw()};
  $('.go',el).onclick=()=>{if(!g){draw('Touche d’abord le graphique pour poser ton point.');return}const[a,v]=q.l[i],dx=(g[0]-gr.X(a)),dy=(g[1]-gr.Y(v));
   if(Math.abs(dx)<=13&&Math.abs(dy)<=13){if(!ess)bons++;i++;ess=0;g=null;if(i==n0)fin(rat<=2,{b:bons});else garde();draw('<b class="ok">Bien placé.</b>')}
   else{ess++;rat++;garde();const h=[Math.abs(dx)>13?(dx>0?'plus à gauche':'plus à droite'):'',Math.abs(dy)>13?(dy>0?'plus haut':'plus bas'):''].filter(Boolean).join(' et ');draw(`<b class="no">Pas encore :</b> le point est ${h}.`)}}};
 draw()}};
// --- écrans ---
const ETAT=()=>{const f=ACTIVITES.reduce((n,A)=>n+fait(A),0),t=Object.keys(Q).length;return{f,t,txt:f?`${pl(f,'question faite')} sur ${t}`:`${ACTIVITES.length} activités`}};
function accueil(){const E=ETAT(),nx=ACTIVITES.find(A=>fait(A)<A.q.length);
 app.innerHTML=`<div class="top">${typeof SANS_CARTE=='undefined'?`<div class="map" style="border-radius:0;pointer-events:none">${carte('med').replace(/^<div[^>]*>|<\/div>$/g,'')}</div>`:''}<div class="in"><a class="retour" href="../../">Tous les chapitres</a><h1>${TITRE}</h1><p>${typo(SOUS)}</p><p style="margin:0">${E.txt}</p></div></div>
 <main><div class="row">${nx?`<a class="btn" href="#${nx.id}">${E.f?'Continuer':'Commencer'}\u00a0: ${nx.n}</a>`:''}<a class="btn alt" href="../../flashcards/#${CHAPITRE}">Flashcards du chapitre</a>${PDF.some(f=>f[0]=='controle-blanc.pdf')?'<a class="btn alt" href="controle-blanc.pdf" target="_blank" rel="noopener">Contrôle blanc (PDF)</a>':''}</div>
 ${ACTIVITES.map((A,i)=>`${A.s?`${i?'</ul>':''}<h3>${A.s}</h3><ul class="list">`:''}<li><a href="#${A.id}"><span><b>${i+1}. ${A.n}</b>${somme(cles(A)).t?`<span class="sc">${phrase(cles(A))}</span>`:''}</span>${barre(fait(A),A.q.length)}</a></li>`).join('')}</ul>
 <p class="mut" style="margin-top:24px">Tes réponses restent sur ce téléphone.</p>${PDF.length?`<h3>À imprimer</h3><ul class="list">${PDF.map(([f,n])=>`<li><a href="${f}" target="_blank" rel="noopener"><span><b>${n}</b></span></a></li>`).join('')}</ul>`:''}</main>`}
function activite(A){const i=ACTIVITES.indexOf(A),nx=ACTIVITES[i+1];
 app.innerHTML=`<main><p class="mut" style="margin:0">Activité ${i+1} sur ${ACTIVITES.length}</p><h1>${A.n}</h1>${A.i?`<p>${A.i}</p>`:''}${A.h||''}${A.g?G[A.g]():''}<div id="qs"></div>
 <p class="sc" id="score"></p><div class="row">${nx?`<a class="btn" href="#${nx.id}">Suite\u00a0: ${nx.n}</a>`:'<a class="btn" href="#bilan">Faire le bilan</a>'}<button class="btn alt" id="raz">Refaire cette activité</button></div></main>`;
 const score=()=>$('#score').innerHTML='Cette activité : '+phrase(cles(A));score();
 for(const q of A.q){const k=q.key,d=document.createElement('section');d.className='q';d.dataset.k=k;d.innerHTML=`<p>${q.q}</p>${q.g?G[q.g]():''}<div></div>`;$('#qs').append(d);
  T[q.t](d.lastChild,q,k,S.a[k],(ok,v)=>{S.a[k]={f:1,ok,v};S.s[k]=points(q,S.a[k]);delete S.p[k];save();if($('#score'))score()},v=>{S.p[k]=v;save()})}
 const raz=()=>{for(const k of cles(A)){delete S.a[k];delete S.p[k];delete S.x[k];for(const c in S.c)if(c.startsWith(k+'.'))delete S.c[c]}save();activite(A);scrollTo(0,0)};
 $('#raz').onclick=raz;if(A.q.some(q=>q.t=='txt')){const b=$('#raz');arme(b,'Effacer aussi mes textes ?',raz);const f=b.onclick;b.onclick=()=>A.q.some(q=>q.t=='txt'&&S.x[q.key]?.trim())?f():raz()}}
// Questions d'une ligne du bilan : 'a1' désigne toute l'activité, 'a1.0' une seule question
const vises=t=>t.split(' ').filter(Boolean).flatMap(x=>Q[x]?[x]:cles(ACTIVITES.find(A=>A.id==x)));
function bilan(){const rev=ACTIVITES.filter(A=>{const r=somme(cles(A));return r.g<r.t}),tout=Object.keys(Q);
 app.innerHTML=`<main><h1>Est-ce que je sais… ?</h1><p>En tout : ${phrase(tout)}.</p><p class="mut">Coche ce que tu penses savoir, puis compare avec ton score.</p>${BILAN.map(([t,l],i)=>`<h3>${t}</h3>`+l.map(([x,ks,rem],j)=>`<div class="item"><label class="c"><input type="checkbox" data-c="b${i}.${j}" ${S.c[`b${i}.${j}`]?'checked':''}><span>${x}</span></label><span class="sc">${ks?phrase(vises(ks)):rem}</span></div>`).join('')).join('')}
 <p class="mut" style="margin-top:16px">Pour les réponses rédigées, le score suit la note que tu t’es donnée. Si tu refais une activité, l’ancien score reste jusqu’à ta nouvelle réponse.</p>
 <h3>À retravailler</h3>${rev.length?`<ul class="list">${rev.map(A=>`<li><a href="#${A.id}"><span><b>${A.n}</b><span class="sc">${phrase(cles(A))}</span></span></a></li>`).join('')}</ul>`:'<p>Les activités où tu as fait des erreurs s’afficheront ici.</p>'}
 <h3>Pour finir : 5 minutes à l’oral</h3><p>${typo(ORAL)}</p>
 <h3>Repartir de zéro</h3><p>Efface les scores et les réponses de ce chapitre. Tes textes rédigés et les flashcards sont gardés.</p><button class="btn alt" id="eff">Effacer mes scores</button><p class="e" id="effm" aria-live="polite"></p></main>`;
 arme($('#eff'),'Oui, tout effacer',()=>{S.a={};S.p={};S.s={};save();bilan();$('#effm').textContent='Scores effacés.'})}
document.addEventListener('change',e=>{const c=e.target.dataset?.c;if(c){S.c[c]=e.target.checked;save()}});
function route(){const h=location.hash.slice(1),A=ACTIVITES.find(a=>a.id==h);if(A)activite(A);else if(h=='fiche')app.innerHTML=`<main>${typo(FICHE)}</main>`;else if(h=='bilan')bilan();else accueil();
 document.querySelectorAll('nav a[href^="#"]').forEach(a=>{const on=a.hash=='#'+(A||!['fiche','bilan'].includes(h)?'accueil':h);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});scrollTo(0,0)}
addEventListener('hashchange',route);route();
}
