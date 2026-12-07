#!/bin/bash
# Assemble plans.js à partir des fichiers de plans/ (ordre alphabétique).
#   bash assemble.sh                         → plans.js complet (tous les fichiers de plans/)
#   bash assemble.sh essai-A 01-accroche 02-piege-1   → essai-A/plans.js avec l'en-tête + ces fichiers seulement
#     (pour contrôler ses propres chapitres : PAYSAGE=1 node ../../studio/render.js essai-A sheet)
cd "$(dirname "$0")"
if [ -n "$1" ]; then dest="$1"; shift; mkdir -p "$dest"; cp mots.json "$dest/"; files="plans/00-entete.js"; for f in "$@"; do files="$files plans/$f.js"; done
else dest="."; files=$(ls plans/*.js); fi
{ echo "/* FICHIER ASSEMBLÉ par assemble.sh à partir de plans/ : ne pas modifier à la main. */"; echo "(function () {"; for f in $files; do echo "/* ===== $f ===== */"; cat "$f"; echo; done; echo "})();"; } > "$dest/plans.js"
echo "$dest/plans.js assemblé ($(echo $files | wc -w) fichiers)"
