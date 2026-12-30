// Outils communs à toutes les pages
const $=(s,r=document)=>r.querySelector(s);
const lire=(c,d)=>{try{return{...d,...JSON.parse(localStorage.getItem(c)||'{}')}}catch(e){return d}};
const ecrire=(c,v)=>{try{localStorage.setItem(c,JSON.stringify(v))}catch(e){}};
const nf=v=>String(v).replace('.',','), jour=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-’'\s]+/g,' ');
const mel=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// --- cartes ---
const M={med:{p:GEO.med,c:GEO.mc,w:GEO.mw,h:GEO.mh,r:5,hit:15},monde:{p:GEO.wo,c:GEO.wc,w:GEO.ww,h:GEO.wh,r:4,hit:13}};
function carte(k,o={}){const m=M[k];
 let s=`<svg viewBox="0 0 ${m.w} ${m.h}" role="img" aria-label="Carte muette">`+m.p.map(([n,d])=>`<path d="${d}" data-n="${n}" class="${o.cls?.(n)||(n?'':'x')}"/>`).join('');
 if(k=='monde')s+=`<path d="M0 ${GEO.eq}H${m.w}" style="stroke:#0f6a80;stroke-dasharray:7 5;stroke-width:1.5;fill:none;pointer-events:none"/><text x="60" y="${GEO.eq-6}">Équateur</text>`+(o.villes?'':`<circle data-n="Italie" cx="${GEO.it[0]}" cy="${GEO.it[1]}" r="14" fill="transparent"/>`);
 if(o.limite)s+=`<path d="${GEO.line}" style="fill:none;stroke:#1d5c2e;stroke-width:4;pointer-events:none"/><text x="318" y="124" style="font-size:22px">NORD</text><text x="370" y="196" style="font-size:22px">SUD</text>`;
 if(o.villes)s+=m.c.filter(c=>o.villes.includes(c[0])).map(([n,x,y])=>`<circle cx="${x}" cy="${y}" r="${m.r}" fill="#10262e"/><circle data-n="${n}" cx="${x}" cy="${y}" r="${m.hit}" fill="transparent"/>`).join('');
 return `<div class="map ${k=='monde'?'big':''}">${s}</svg></div>`}
function centre(el){const m=$('.map.big',el);if(m)m.scrollLeft=(m.scrollWidth-m.clientWidth)*.68}
function etiq(svg,n,x,y){const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.textContent=n;t.setAttribute('x',Math.max(38,Math.min(svg.viewBox.baseVal.width-38,x)));t.setAttribute('y',y);svg.append(t)}
// --- courbes ---
function graphe({x,y,xt,yt,s,extra='',lab=''}){const W=360,H=250,L=40,B=26,T=16,R=20,X=v=>L+(v-x[0])/(x[1]-x[0])*(W-L-R),Y=v=>H-B-(v-y[0])/(y[1]-y[0])*(H-B-T);
 return {X,Y,W,H,L,B,T,R,svg:`<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${lab}">`+yt.map(v=>`<path d="M${L} ${Y(v)}H${W-R}" stroke="var(--line)"/><text x="${L-6}" y="${Y(v)+5}" text-anchor="end">${v}</text>`).join('')+xt.map(v=>`<path d="M${X(v)} ${T}V${H-B}" stroke="var(--line)"/><text x="${X(v)}" y="${H-7}" text-anchor="middle">${v}</text>`).join('')+s.map(l=>`<path d="M${l.p.map(p=>X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join('L')}" fill="none" stroke="${l.c}" stroke-width="3" ${l.d?`stroke-dasharray="${l.d}"`:''}/>`).join('')+(typeof extra=='function'?extra(X,Y):extra)+'</svg>'}}
const BL='var(--bl)',RO='var(--ro)';
const G={transition(){const t=[...Array(101).keys()],f=(c,w)=>v=>1/(1+Math.exp((v-c)/w)),n=f(62,6),m=f(35,6);
 return graphe({x:[0,100],y:[0,50],xt:[],yt:[0,10,20,30,40],lab:'Deux courbes : la courbe 1 baisse après la courbe 2',s:[{c:RO,p:t.map(v=>[v,10+30*n(v)])},{c:BL,d:'8 5',p:t.map(v=>[v,9+29*m(v)])}],extra:(X,Y)=>`<path d="M${X(20)} 12V${Y(0)}M${X(80)} 12V${Y(0)}" stroke="currentColor" stroke-dasharray="2 4"/><text x="${X(10)}" y="22" text-anchor="middle">Avant</text><text x="${X(50)}" y="22" text-anchor="middle">Pendant</text><text x="${X(90)}" y="22" text-anchor="middle">Après</text><text x="${X(66)}" y="${Y(33)}" style="fill:${RO};font-weight:800">Courbe 1</text><text x="${X(1)}" y="${Y(24)}" style="fill:${BL};font-weight:800">Courbe 2</text><text x="${X(50)}" y="243" text-anchor="middle">Temps</text>`}).svg+'<p class="mut">Taux pour 1 000 habitants (‰)</p>'},
ueus(){return graphe({x:[1950,2100],y:[100,600],xt:[1950,2000,2050,2100],yt:[100,200,300,400,500,600],lab:'Population de deux territoires de 1950 à 2100',s:[{c:BL,p:[[1950,375],[1965,428],[1980,462],[2000,488],[2015,520]]},{c:BL,d:'2 5',p:[[2015,520],[2030,531],[2050,520],[2070,495],[2100,485]]},{c:RO,p:[[1950,158],[1965,200],[1980,230],[2000,283],[2015,325]]},{c:RO,d:'2 5',p:[[2015,325],[2030,360],[2050,400],[2070,428],[2100,457]]}],extra:(X,Y)=>`<text x="${X(1957)}" y="${Y(490)}" style="fill:${BL};font-weight:800">Courbe A</text><text x="${X(1985)}" y="${Y(190)}" style="fill:${RO};font-weight:800">Courbe B</text>`}).svg+'<p class="mut">Population en millions d’habitants</p>'}};
