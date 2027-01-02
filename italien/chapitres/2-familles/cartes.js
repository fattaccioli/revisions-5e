// [identifiant unique, paquet, recto, verso]. Les cartes it-reg-… et it-vil-… affichent une carte d'Italie (voir flashcards/index.html).
{const P='Familles',c=(k,a,b)=>CARTES.push(['it-'+k,P,a,b]);
c('casato','Que veut dire « un casato » ?','Une grande famille noble. Au pluriel : i casati.');
c('stemma','Que veut dire « lo stemma » ?','Le blason d’une famille.');
for(const[f,v,r]of FAMILLES)c('fam-'+v+'-'+f.split(' ').pop(),f+' : quelle ville et quelle région ?',`${v}, ${en(r)}`);
for(const r of REGIONS)c('reg-'+r,'Quelle est cette région ?',`${r}<br><small>${Object.keys(VILLES).filter(v=>VILLES[v]==r).join(', ')}</small>`);
for(const v in VILLES)c('vil-'+v,'Quelle est cette ville ?',`${v}, ${en(VILLES[v])}<br><small>${FAMILLES.filter(f=>f[1]==v).map(f=>f[0]).join(', ')}</small>`);
c('deux-roma','Quelles deux familles sont à Roma ?','I Borgia e i Colonna.');
c('deux-milano','Quelles deux familles sont à Milano ?','I Visconti e gli Sforza.');
c('marche','Comment dit-on « dans les Marches » ?','Nelle Marche.<br><small>Pour les autres régions du cours, on dit « in » : in Toscana.</small>')}
