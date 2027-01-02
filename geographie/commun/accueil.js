// Page d'accueil : la liste des chapitres
if($('#carte'))$('#carte').innerHTML=carte('med').replace('class="map "','class="map" style="border-radius:0;pointer-events:none"');
$('#chap').innerHTML=ANNEE.map(c=>{const u='chapitres/'+c.dossier+'/',S=lire(c.cle,{});
 return `<section class="chap"><p class="mut" style="margin:0">${c.paquet}${S.fait?`\u00a0: ${pl(S.fait,'question faite')} sur ${S.total}`:''}${S.sur?`, ${pl(S.bon,'bonne réponse')} sur ${S.sur}`:''}</p><h2><a href="${u}">${c.titre}</a></h2><div class="row"><a class="btn alt" href="${u}#fiche">Fiche</a><a class="btn alt" href="${u}">Activités</a><a class="btn alt" href="flashcards/#${c.id}">Flashcards</a></div></section>`}).join('');
