// [identifiant unique, paquet, recto, verso]. Ne pas changer les identifiants : la progression serait perdue.
{const P='Passé composé',c=(k,a,b)=>CARTES.push(['it-pc-'+k,P,a,b]);
c('form','Comment forme-t-on le passé composé en italien ?','Un auxiliaire au présent (essere ou avere) + un participe passé.');
c('aux','Essere ou avere : comment choisir l’auxiliaire ?','En général, on prend le même auxiliaire qu’en français.');
c('accord','Quand le participe passé s’accorde-t-il ?','Avec essere : il s’accorde en genre et en nombre avec le sujet.<br>Maria è andat<b>a</b>.');
c('are','Participe passé des verbes en -ARE ?','Radical + <b>-ATO</b><br>andare → andato');
c('ere','Participe passé des verbes en -ERE ?','Radical + <b>-UTO</b><br>ripetere → ripetuto');
c('ire','Participe passé des verbes en -IRE ?','Radical + <b>-ITO</b><br>partire → partito');
c('fin','Avec essere : les 4 terminaisons du participe passé ?','-o : un garçon<br>-a : une fille<br>-i : des garçons, ou un groupe mixte<br>-e : des filles');
[['je suis','sono'],['tu es','sei'],['il est, elle est','è'],['nous sommes','siamo'],['vous êtes','siete'],['ils sont, elles sont','sono']].forEach(([a,b],i)=>c('es'+i,'Essere au présent :<br>'+a,b));
[['j’ai','ho'],['tu as','hai'],['il a, elle a','ha'],['nous avons','abbiamo'],['vous avez','avete'],['ils ont, elles ont','hanno']].forEach(([a,b],i)=>c('av'+i,'Avere au présent :<br>'+a,b));
[['je suis allée (une fille)','sono andata'],['tu es allé (un garçon)','sei andato'],['elle est allée','è andata'],['nous sommes allés (des garçons)','siamo andati'],['vous êtes allées (des filles)','siete andate'],['ils sont allés','sono andati']].forEach(([a,b],i)=>c('an'+i,'ANDARE<br>'+a,b));
[['je suis parti (un garçon)','sono partito'],['tu es partie (une fille)','sei partita'],['il est parti','è partito'],['nous sommes parties (des filles)','siamo partite'],['vous êtes partis (des garçons)','siete partiti'],['elles sont parties','sono partite']].forEach(([a,b],i)=>c('pa'+i,'PARTIRE<br>'+a,b));
[['j’ai répété','ho ripetuto'],['tu as répété','hai ripetuto'],['il a répété','ha ripetuto'],['nous avons répété','abbiamo ripetuto'],['vous avez répété','avete ripetuto'],['ils ont répété','hanno ripetuto']].forEach(([a,b],i)=>c('ri'+i,'RIPETERE<br>'+a,b));
c('risotto','Valentino a mangé un bon risotto.','Valentino ha mangiato un buon risotto.');
c('italia','Je suis allée en Italie. (une fille)','Sono andata in Italia.');
c('napoli','Naples m’a plu.','Napoli mi è piaciuta.<br><small>Ici, l’italien prend essere, pas avere.</small>');
c('stampato','Que veut dire « ha stampato » ?','Il a imprimé, elle a imprimé. (verbe stampare)')}
