import sys,os;D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D)
from lib import *;import a;from soft import soften
I=dict(a.I)
for m in ('b','c','d'):
  if os.path.exists(D+f'/{m}.py'):I.update(__import__(m).I)
out=os.path.join(D,'../../icons/d');os.makedirs(out,exist_ok=True)
for k,s in I.items():open(f'{out}/{k}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">{soften(s)}</svg>')
import cairosvg,io
from PIL import Image,ImageDraw
only=sys.argv[1:] and __import__(sys.argv[1]).I or I
n=len(only);W=12;im=Image.new('RGB',(W*118,((n+W-1)//W)*136),'#faf6ee');d=ImageDraw.Draw(im)
for i,k in enumerate(only):
  p=Image.open(io.BytesIO(cairosvg.svg2png(url=f'{out}/{k}.svg',output_width=104))).convert('RGBA');x,y=i%W*118+7,i//W*136+4;im.paste(p,(x,y),p);d.text((x,y+108),k,fill='black')
im.save('/tmp/sheet.png');print(n)
