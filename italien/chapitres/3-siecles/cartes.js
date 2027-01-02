// [identifiant unique, paquet, recto, verso]
{const P='Siècles',c=(k,a,b)=>CARTES.push(['it-si-'+k,P,a,b]);
['primo','secondo','terzo','quarto','quinto','sesto','settimo','ottavo','nono','decimo'].forEach((o,i)=>c('o'+(i+1),`${i+1}${i?'e':'er'} en italien ?`,o));
c('esimo','Comment forme-t-on les ordinaux à partir de 11 ?','Nombre sans sa dernière voyelle + <b>-esimo</b><br>undici → undicesimo');
[[11,'undicesimo'],[12,'dodicesimo'],[13,'tredicesimo'],[15,'quindicesimo'],[16,'sedicesimo'],[18,'diciottesimo'],[19,'diciannovesimo'],[20,'ventesimo'],[21,'ventunesimo']].forEach(([n,o])=>c('o'+n,n+'e en italien ?',o));
c('acc','« La première fois » : primo ou prima ?','La <b>prima</b> volta.<br><small>L’ordinal s’accorde avec le nom.</small>');
c('regle','Comment dire le siècle avec les centaines ?','À partir du 13e siècle, on regarde la centaine.<br>1209 → 200 → il Duecento');
SIECLES.forEach(([n,r,o,a])=>{c('s'+n,`${maj(avecArt(n))} : quelles années et quel siècle ?`,`Les années ${a} à ${a+99} : le ${r}e siècle.`);c('r'+n,`Le ${r}e siècle, avec les centaines ?`,`${maj(avecArt(n))}<br><small>ou : il ${o} secolo</small>`)});
c('nel','« Au 20e siècle » en italien ?','Nel Novecento.');
c('tra','« Entre le 15e et le 16e siècle » en italien ?','Tra il Quattrocento e il Cinquecento.');
c('vissuto','« Il a vécu » en italien ?','È vissuto.');
c('leonardo','Leonardo da Vinci (1452-1519) : quand a-t-il vécu ?','È vissuto tra il Quattrocento e il Cinquecento.');
c('calvino','Italo Calvino (1923-1985) : quand a-t-il vécu ?','È vissuto nel Novecento.');
c('manzoni','Alessandro Manzoni (1785-1873) : quand a-t-il vécu ?','È vissuto tra il Settecento e l’Ottocento.');
c('bernini','Gian Lorenzo Bernini (1598-1680) : quand a-t-il vécu ?','È vissuto tra il Cinquecento e il Seicento.')}
