// À inclure dans chaque page : enregistre le service worker, qui garde le site en mémoire pour l'utiliser sans réseau.
if('serviceWorker'in navigator)navigator.serviceWorker.register(new URL('sw.js',document.currentScript.src),{updateViaCache:'none'}).catch(()=>{});
// Demande au navigateur de ne pas effacer la progression quand la place manque
navigator.storage?.persist?.().catch(()=>{});
