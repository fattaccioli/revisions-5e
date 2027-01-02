// Cartes d'Italie et listes communes. À charger après outils.js et geo-italie.js.
const REGIONS=['Lombardia','Veneto','Emilia-Romagna','Toscana','Marche','Lazio'];
// [famille avec son article, ville, région, « in » ou « nelle » devant la région]
const FAMILLES=[['I Borgia','Roma','Lazio'],['I Colonna','Roma','Lazio'],['I Visconti','Milano','Lombardia'],['Gli Sforza','Milano','Lombardia'],['I Gonzaga','Mantova','Lombardia'],['I Medici','Firenze','Toscana'],['Gli Este','Ferrara','Emilia-Romagna'],['I Malatesta','Rimini','Emilia-Romagna'],['I della Scala','Verona','Veneto'],['I da Carrara','Padova','Veneto'],['I Montefeltro','Urbino','Marche']];
const en=r=>(r=='Marche'?'nelle ':'in ')+r;
const VILLES={};for(const[,v,r]of FAMILLES)VILLES[v]=r;
// La carte « nord » est un agrandissement de la carte « italie » : même tracé, calculé ici
{const X=88,Y=50,Z=2.1,t=(x,y)=>[+((x-X)*Z).toFixed(1),+((y-Y)*Z).toFixed(1)];
M.italie={cl:'it',p:ITA.p,c:ITA.c,w:ITA.w,h:ITA.h,r:6,hit:18,pos:{Lombardia:[160,112],Veneto:[262,92]}};
M.nord={cl:'it',p:ITA.p.map(([n,d])=>[n,d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>t(+x,+y).join(' '))]),c:ITA.c.map(([n,x,y])=>[n,...t(x,y)]),w:600,h:690,r:7,hit:26,
 lab:{Mantova:[-16,32],Ferrara:[20,32],Verona:[-10,-14],Padova:[22,-14],Urbino:[-6,32],Rimini:[14,-14],Roma:[0,-16],Milano:[0,-16],Firenze:[0,-16]}}}
const pts=(k,l)=>M[k].c.filter(c=>l.includes(c[0])).map(c=>`<circle cx="${c[1]}" cy="${c[2]}" r="${M[k].r}" fill="#10262e"/>`).join('');
const noms=(k,l)=>l.map(n=>mot(n,...place(k,n),23)).join('');
const plus=(s,x)=>s.replace('</svg>',x+'</svg>');
const TEINTE={Lombardia:'O',Veneto:'V',Toscana:'J',Lazio:'R','Emilia-Romagna':'done',Marche:'lilas'};
const teinte=n=>TEINTE[n]||'x';
Object.assign(G,{
 // les 6 régions du cours, numérotées
 numeros:()=>plus(carte('italie',{cls:teinte}),REGIONS_NUM.map((n,i)=>{const[x,y]=place('italie',n);return mot(i+1,x,y+4,34)}).join('')),
 // les villes avec leur nom, les régions en couleurs mais sans nom
 villes_noms:()=>plus(carte('nord',{cls:teinte}),pts('nord',Object.keys(VILLES))+noms('nord',Object.keys(VILLES))),
 regions_noms:()=>plus(carte('italie',{cls:teinte}),noms('italie',REGIONS)),
 rien:()=>''});
const REGIONS_NUM=['Toscana','Lombardia','Lazio','Veneto','Marche','Emilia-Romagna'];
for(const r of REGIONS)G['reg-'+r]=()=>carte('italie',{cls:n=>n==r?'lit':'x'});
for(const v in VILLES)G['vil-'+v]=()=>plus(carte('nord',{cls:teinte}),pts('nord',Object.keys(VILLES))+(([,x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="#d6452b" stroke="#fff" stroke-width="4"/>`)(M.nord.c.find(c=>c[0]==v)));
