#!/bin/bash
# Assemble plans.js à partir des fichiers de plans/ (ordre alphabétique). Usage : bash assemble.sh (depuis ce dossier)
cd "$(dirname "$0")"
{ echo "/* FICHIER ASSEMBLÉ par assemble.sh à partir de plans/ : ne pas modifier à la main. */"; echo "(function () {"; for f in plans/*.js; do echo "/* ===== $f ===== */"; cat "$f"; echo; done; echo "})();"; } > plans.js
echo "plans.js assemblé ($(ls plans/*.js | wc -l) fichiers)"
