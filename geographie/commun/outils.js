// Outils communs à toutes les pages
const $=(s,r=document)=>r.querySelector(s);
const lire=(c,d)=>{try{return{...d,...JSON.parse(localStorage.getItem(c)||'{}')}}catch(e){return d}};
const ecrire=(c,v)=>{try{localStorage.setItem(c,JSON.stringify(v))}catch(e){}};
const nf=v=>String(v).replace('.',','), jour=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-’'\s]+/g,' ');
const mel=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// Espaces insécables : la ponctuation et les unités ne passent pas seules à la ligne
const typo=s=>s.replace(/ ([?!:;»%‰€$])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u00a0');
const typos=o=>{for(const k in o)if(typeof o[k]=='string')o[k]=typo(o[k]);else if(o[k]&&typeof o[k]=='object')typos(o[k]);return o};
const pl=(n,m)=>n+' '+m.split(' ').map(x=>n>1?x+'s':x).join(' ');
// Bouton à confirmer : le premier appui demande, le second efface
const arme=(b,t,f)=>{const a=b.textContent;let z;b.onclick=()=>{if(z){clearTimeout(z);z=0;f()}else{b.textContent=t;b.classList.add('sur');z=setTimeout(()=>{z=0;b.textContent=a;b.classList.remove('sur')},4000)}}};
// --- cartes ---
const M={med:{p:GEO.med,c:GEO.mc,w:GEO.mw,h:GEO.mh,r:5,hit:15},monde:{p:GEO.wo,c:GEO.wc,w:GEO.ww,h:GEO.wh,r:4,hit:13}};
function carte(k,o={}){const m=M[k];
 let s=`<svg viewBox="0 0 ${m.w} ${m.h}" role="img" aria-label="Carte muette">`+m.p.map(([n,d],i)=>{const r=n;if(o.cont)n=CONT[GEO.wk[i]];return`<path d="${d}" data-n="${n}" ${r=='Russie'?'data-r':''} class="${o.cls?.(n)||(n?'':'x')}"/>`}).join('');
 if(k=='monde')s+=`<path d="M0 ${GEO.eq}H${m.w}" style="stroke:#0f6a80;stroke-dasharray:7 5;stroke-width:1.5;fill:none;pointer-events:none"/><text x="60" y="${GEO.eq-6}">Équateur</text>`+(o.villes||o.cont?'':`<circle data-n="Italie" cx="${GEO.it[0]}" cy="${GEO.it[1]}" r="14" fill="transparent"/>`);
 if(o.limite)s+=`<path d="${GEO.line}" style="fill:none;stroke:#1d5c2e;stroke-width:4;pointer-events:none"/><text x="318" y="124" style="font-size:22px">NORD</text><text x="370" y="196" style="font-size:22px">SUD</text>`;
 if(o.villes)s+=m.c.filter(c=>o.villes.includes(c[0])).map(([n,x,y])=>`<circle cx="${x}" cy="${y}" r="${m.r}" fill="#10262e"/><circle data-n="${n}" cx="${x}" cy="${y}" r="${m.hit}" fill="transparent"/>`).join('');
 return `<div class="map ${k=='monde'?'big':''}">${s}</svg></div>`}
const CONT={E:'Europe',F:'Afrique',A:'Asie',N:'Amérique',S:'Amérique',O:'Océanie'},OU={Europe:[641,72],Afrique:[654,262],Asie:[800,135]};
// Où écrire le nom d'un lieu : au milieu de la plus grande partie du pays (la France, pas la Guyane)
function place(k,n){const m=M[k],v=m.c.find(c=>c[0]==n);if(v)return[v[1],v[2]-m.hit+2];if(OU[n])return OU[n];if(k=='med'&&GEO.ml[n])return[GEO.ml[n][0],GEO.ml[n][1]+5];
 let g=0,r;for(const s of m.p.find(p=>p[0]==n)[1].split('M').slice(1)){const q=s.match(/-?[\d.]+/g).map(Number),x=q.filter((_,i)=>i%2==0),y=q.filter((_,i)=>i%2),a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),d=Math.max(...y);if((b-a)*(d-c)>g){g=(b-a)*(d-c);r=[(a+b)/2,(c+d)/2+5]}}return r}
function montrer(el,k,n){const m=$('.map.big',el);if(!m)return;const z=$('svg',m).getBoundingClientRect().width/M[k].w;m.scrollLeft=place(k,n)[0]*z-m.clientWidth/2}
function centre(el){const m=$('.map.big',el);if(m)m.scrollLeft=(m.scrollWidth-m.clientWidth)*.68}
function etiq(svg,n,x,y){const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.textContent=n;t.setAttribute('x',Math.max(38,Math.min(svg.viewBox.baseVal.width-38,x)));t.setAttribute('y',y);svg.append(t)}
// --- courbes ---
function graphe({x,y,xt,yt,s,extra='',lab=''}){const W=360,H=250,L=40,B=26,T=16,R=20,X=v=>L+(v-x[0])/(x[1]-x[0])*(W-L-R),Y=v=>H-B-(v-y[0])/(y[1]-y[0])*(H-B-T);
 return {X,Y,W,H,L,B,T,R,svg:`<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${lab}">`+yt.map(v=>`<path d="M${L} ${Y(v)}H${W-R}" stroke="var(--line)"/><text x="${L-6}" y="${Y(v)+5}" text-anchor="end">${v}</text>`).join('')+xt.map(v=>`<path d="M${X(v)} ${T}V${H-B}" stroke="var(--line)"/><text x="${X(v)}" y="${H-7}" text-anchor="middle">${v}</text>`).join('')+s.map(l=>`<path d="M${l.p.map(p=>X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L')}" fill="none" stroke="${l.c}" stroke-width="3" ${l.d?`stroke-dasharray="${l.d}"`:''}/>`).join('')+(typeof extra=='function'?extra(X,Y):extra)+'</svg>'}}
const BL='var(--bl)',RO='var(--ro)';
// Cartes à lire, avec leur légende. Textes en taille t pour rester lisibles sur un téléphone.
const leg=(t,l)=>`<p class="leg"><b>${t}</b>${l.map(([c,n])=>`<span><i style="background:var(--${c})"></i>${n}</span>`).join('')}</p>`;
const mot=(n,x,y,t)=>`<text x="${x}" y="${y}" style="font-size:${t}px;stroke-width:${t/5}px">${n}</text>`;
const COUL=['R','O','J','V','x'];
const region=(k,lab,titre,l,plus='')=>{const c=GEO.cartes[k],t=c.w/22;return`<div class="map"><svg viewBox="0 0 ${c.w} ${c.h}" role="img" aria-label="${lab}">`+c.r.map(([i,d])=>`<path d="${d}" class="${COUL[i]}"/>`).join('')+c.v.map(([n,x,y,a,b])=>`<circle cx="${x}" cy="${y}" r="7" fill="#10262e"/>`+mot(n,x+a,y+b,t)).join('')+plus+`</svg></div>`+leg(titre,l.map((n,i)=>[COUL[i],n]))};
// Planisphère entier, sans glisser (GEO.plan.l : continent, développement, Inde, contour)
const DN={'France':[0,2],'États-Unis':[0,8],'Égypte':[0,10],'Japon':[0,-22]},DL={'Marseille':[-20,-14],'Le Caire':[42,-14],'Lagos':[-16,36],'Mumbai':[-20,36]};
function planis(lab,cls,o={}){const g=GEO.plan,v=g.b,t=31;return`<div class="map"><svg viewBox="${v.join(' ')}" role="img" aria-label="${lab}">`+g.l.map(l=>`<path d="${l[3]}" class="${cls(l)}"/>`).join('')+`<path d="M${v[0]} ${g.eq}H${v[0]+v[2]}" style="stroke:#0f6a80;stroke-dasharray:12 8;stroke-width:3;fill:none"/>`+mot('Équateur',v[0]+80,g.eq-9,t-3)+(o.noms||[]).map(n=>mot(n,g.n[n][0]+(DN[n]||[0])[0],g.n[n][1]+(DN[n]||[0,10])[1],t)).join('')+(o.villes?Object.entries(g.v).map(([n,[x,y]])=>`<circle cx="${x}" cy="${y}" r="8" fill="#10262e"/>`+mot(n,x+DL[n][0],y+DL[n][1],t)).join(''):'')+'</svg></div>'}
const dev=l=>l[1],LDEV=[['R','pays développés (IDH de plus de 0,8)'],['O','pays émergents ou en développement'],['x','pas de données']];
const nomsMed=()=>Object.keys(IDH_MED).map(n=>mot(n,GEO.ml[n][0],GEO.ml[n][1]+6,21)).join('');
const med=(o,plus)=>carte('med',o).replace('</svg>',plus+'</svg>');
const G={aire:()=>G.transition({aire:1}),mesures:()=>G.transition({aire:1,mes:1}),
inde:()=>region('inde','Carte de la fécondité par État en Inde','Nombre moyen d’enfants par femme, en 2012',['plus de 3,2','de 2,4 à 3,2','de 1,8 à 2,4','moins de 1,8','pas de données']),
italie:()=>region('italie','Carte du PIB par habitant des régions d’Italie','PIB par habitant et par an, en 2012',['de 28\u00a0800 à 33\u00a0700 euros','de 25\u00a0500 à 28\u00a0800 euros','de 17\u00a0800 à 25\u00a0500 euros','de 14\u00a0000 à 17\u00a0800 euros']),
marseille:()=>region('marseille','Carte simplifiée du taux de pauvreté par arrondissement à Marseille','Taux de pauvreté par arrondissement, en 2014',['plus de 40\u00a0%','de 20 à 40\u00a0%','moins de 20\u00a0%'])+'<p class="mut">Le nord est en haut. Contours simplifiés.</p>',
nordsud:()=>planis('Planisphère : les pays selon leur IDH',dev,{noms:['États-Unis','France','Égypte','Nigéria','Inde','Japon','Australie']})+leg('Le développement des pays (IDH de 2014)',LDEV),
villes:()=>planis('Planisphère : les pays selon leur IDH et quatre villes',dev,{villes:1})+leg('Le développement des pays (IDH de 2014)',LDEV),
equateur:()=>planis('Planisphère avec l’équateur, l’Inde en orange',l=>l[2]?'O':'',{noms:['Inde']}),
continents:()=>{const c={E:'V',F:'J',A:'O',N:'R',S:'R',O:'x'};return planis('Planisphère : les continents en couleurs',l=>c[l[0]],{noms:['États-Unis','France','Nigéria','Inde','Chine']})+leg('Les continents',[['V','Europe'],['J','Afrique'],['O','Asie'],['R','Amérique'],['x','Océanie']])},
medit:()=>med({cls:n=>IDH_MED[n]?'':'x'},nomsMed()),
limite:()=>med({cls:n=>IDH_MED[n]>.8?'R':IDH_MED[n]>=.7?'O':IDH_MED[n]?'J':'x',limite:1},'')+leg('IDH des pays étudiés (carte du cahier, 2015)',[['R','plus de 0,8'],['O','de 0,7 à 0,8'],['J','de 0,5 à 0,7'],['x','pays non étudiés']])+'<p class="mut">Ligne verte : la limite entre le Nord et le Sud.</p>',
turquie(){const c={'Marmara':'R','Égée':'R','Anatolie orientale':'J','Anatolie du Sud-Est':'J'};
 return `<div class="map"><svg viewBox="0 0 700 ${GEO.th}" role="img" aria-label="Carte des régions de Turquie en trois couleurs">`+GEO.tr.map(([n,d])=>`<path d="${d}" class="${c[n]||'O'}"/>`).join('')+GEO.tv.map(([n,x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#10262e"/><text x="${x+(n=='Istanbul'?58:0)}" y="${y-(n=='Istanbul'?14:16)}" style="font-size:26px;stroke-width:5px">${n}</text>`).join('')+`</svg></div><p class="leg"><b>PIB par habitant et par an, en 2013</b><span><i style="background:var(--R)"></i>plus de 18\u00a0000 dollars</span><span><i style="background:var(--O)"></i>de 9\u00a0000 à 18\u00a0000 dollars</span><span><i style="background:var(--J)"></i>moins de 9\u00a0000 dollars</span></p>`},
transition(o={}){const t=[...Array(101).keys()],f=(c,w)=>v=>1/(1+Math.exp((v-c)/w)),n=f(62,6),m=f(35,6);
 return graphe({x:[0,100],y:[0,50],xt:[],yt:[0,10,20,30,40],lab:'Deux courbes : la courbe 1 baisse après la courbe 2',s:[{c:RO,p:t.map(v=>[v,10+30*n(v)])},{c:BL,d:'8 5',p:t.map(v=>[v,9+29*m(v)])}],extra:(X,Y)=>(o.aire?`<path d="M${t.map(v=>X(v).toFixed(1)+' '+Y(10+30*n(v)).toFixed(1)).join('L')}L${[...t].reverse().map(v=>X(v).toFixed(1)+' '+Y(9+29*m(v)).toFixed(1)).join('L')}Z" style="fill:var(--O);opacity:.45"/>`:'')+(o.mes?[[10,40,38],[50,36,11],[90,10,9]].map(([v,a,b])=>`<path d="M${X(v)} ${Y(a)}V${Y(b)}" stroke="currentColor" stroke-width="2"/><text x="${X(v)}" y="${Y(a)-7}" text-anchor="middle" style="fill:${RO};font-weight:800">${a}</text><text x="${X(v)}" y="${Y(b)+17}" text-anchor="middle" style="fill:${BL};font-weight:800">${b}</text>`).join(''):o.aire?`<text x="${X(51)}" y="${Y(23)}" text-anchor="middle" style="font-size:26px;font-weight:800">?</text>`:'')+`<path d="M${X(20)} 12V${Y(0)}M${X(80)} 12V${Y(0)}" stroke="currentColor" stroke-dasharray="2 4"/><text x="${X(10)}" y="22" text-anchor="middle">Avant</text><text x="${X(50)}" y="22" text-anchor="middle">Pendant</text><text x="${X(90)}" y="22" text-anchor="middle">Après</text><text x="${X(66)}" y="${Y(33)}" style="fill:${RO};font-weight:800">Courbe 1</text><text x="${X(1)}" y="${Y(24)}" style="fill:${BL};font-weight:800">Courbe 2</text><text x="${X(50)}" y="243" text-anchor="middle">Temps</text>`}).svg+`<p class="mut">Taux pour 1\u00a0000 habitants (‰)${o.mes?'. En rouge\u00a0: natalité. En bleu\u00a0: mortalité.':''}</p>`},
ueus(){return graphe({x:[1950,2100],y:[100,600],xt:[1950,2000,2050,2100],yt:[100,200,300,400,500,600],lab:'Population de deux territoires de 1950 à 2100',s:[{c:BL,p:[[1950,375],[1965,428],[1980,462],[2000,488],[2015,520]]},{c:BL,d:'2 5',p:[[2015,520],[2030,531],[2050,520],[2070,495],[2100,485]]},{c:RO,p:[[1950,158],[1965,200],[1980,230],[2000,283],[2015,325]]},{c:RO,d:'2 5',p:[[2015,325],[2030,360],[2050,400],[2070,428],[2100,457]]}],extra:(X,Y)=>`<text x="${X(1957)}" y="${Y(490)}" style="fill:${BL};font-weight:800">Courbe A</text><text x="${X(1985)}" y="${Y(190)}" style="fill:${RO};font-weight:800">Courbe B</text>`}).svg+'<p class="mut">Population en millions d’habitants</p>'}};
