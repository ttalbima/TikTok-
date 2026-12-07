# final.sh <dossier> <version> : rendu complet, son, puis les deux cadrages
cd /home/user/TikTok-; n=$1; ver=$2; d=videos/$n
node studio/render.js $d all > $d/build/render.log 2>&1; tail -1 $d/build/render.log
(cd $d && python3 ../../studio/audio.py . $ver 2>&1 | tail -4)
for f in "tiktok-shorts:0.85:-45:-40:1330" "reels:0.92:-20:0:1400"; do fmt=${f%%:*}
  CADRE="$f" node studio/render.js $d all > $d/build-$fmt.log 2>&1
  out=$d/livraison/$n-$ver-$fmt.mp4
  ffmpeg -v error -y -i $d/build-$fmt/image-muette.mp4 -i $d/livraison/$n-$ver.mp4 -map 0:v -map 1:a -c copy -movflags +faststart $out && echo "OK $n $fmt $(ffprobe -v error -show_entries format=duration -of csv=p=0 $out)" || echo "ECHEC $n $fmt"
  mkdir -p /tmp/planche-$n-$fmt; ffmpeg -v error -y -i $out -vf "fps=1/2.2,scale=270:480" /tmp/planche-$n-$fmt/%02d.jpg
  ffmpeg -v error -y -i /tmp/planche-$n-$fmt/%02d.jpg -frames:v 1 -vf "tile=9x4:padding=4:color=white" comptes/controle-cadrage/$n-$ver-$fmt.jpg
  rm -rf $d/build-$fmt/scenes /tmp/planche-$n-$fmt
done; echo FINI $n
