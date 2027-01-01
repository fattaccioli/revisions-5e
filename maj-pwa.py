#!/usr/bin/env python3
"""À lancer après chaque modification du site, avant de publier : python3 maj-pwa.py

Écrit fichiers.js : la liste des fichiers gardés hors connexion et une version calculée sur leur contenu.
Sans cela, les téléphones gardent l'ancienne version. Option --verifier : ne change rien, échoue si fichiers.js n'est pas à jour."""
import hashlib, json, pathlib, sys
R = pathlib.Path(__file__).resolve().parent
HORS = {'fichiers.js', 'sw.js', 'maj-pwa.py', '.nojekyll', '.gitignore'}
F = sorted(p.relative_to(R).as_posix() for p in R.rglob('*') if p.is_file() and '.git' not in p.relative_to(R).parts
           and p.name not in HORS and p.suffix != '.md' and not p.name.startswith('.'))
h = hashlib.sha256((R / 'sw.js').read_bytes())
for f in F:
    h.update(f.encode() + b'\0' + (R / f).read_bytes())
U = [('./' + f)[:-len('index.html')] if f.split('/')[-1] == 'index.html' else './' + f for f in F]
t = '// Fichier écrit par maj-pwa.py : ne pas modifier à la main.\nconst VERSION=' + json.dumps(h.hexdigest()[:12]) + ';\nconst FICHIERS=' + json.dumps(U, ensure_ascii=False, indent=1) + ';\n'
C = R / 'fichiers.js'
if '--verifier' in sys.argv:
    sys.exit(0 if C.exists() and C.read_text() == t else 'fichiers.js n\'est pas à jour : lance python3 maj-pwa.py')
C.write_text(t)
print(len(U), 'fichiers, version', h.hexdigest()[:12])
