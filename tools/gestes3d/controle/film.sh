# film.sh LOT N : bandes de N images réparties sur tout le geste, 8 gestes par planche
L=$1; i=0; cut -d'|' -f1 lots/$L.txt | xargs -n 8 | while read -r ids; do i=$((i+1)); A=""; n=0; for g in $ids; do A="$A _${L}_$n.jpg $g -8"; n=$((n+1)); done
G=190,190,8 LOT=$L node dev.mjs $A </dev/null | grep -v 404; LOT=$L COL=1 python3 - F_${L}_$i.jpg $n <<'P'
import sys,os;from PIL import Image
o,n=sys.argv[1],int(sys.argv[2]);a=[Image.open(f'/tmp/w/shots/_{os.environ["LOT"]}_{i}.jpg') for i in range(n)];w,h=a[0].size
O=Image.new('RGB',(w,h*n));[O.paste(x,(0,h*i)) for i,x in enumerate(a)];O.save(f'/tmp/w/shots/{o}',quality=85)
P
done
