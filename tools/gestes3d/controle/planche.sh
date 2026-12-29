# planche.sh sortie id… : départ, milieu, fin, autre angle
cd /tmp/w; o=$1; shift; A=""; n=0; for i in "$@"; do A="$A _${LOT}_$n.jpg $i P"; n=$((n+1)); done
G=${G:-330,330,5} node dev.mjs $A | grep -v 404
LOT=$LOT python3 - $o $n <<'P'
import sys;from PIL import Image
o,n=sys.argv[1],int(sys.argv[2]);a=[Image.open(f'/tmp/w/shots/_{__import__("os").environ.get("LOT","")}_{i}.jpg') for i in range(n)];w,h=a[0].size;c=int(__import__('os').environ.get('COL','1'));r=-(-n//c)
O=Image.new('RGB',(w*c,h*r));[O.paste(x,(w*(i%c),h*(i//c))) for i,x in enumerate(a)];O.save(f'/tmp/w/shots/{o}',quality=88)
P
