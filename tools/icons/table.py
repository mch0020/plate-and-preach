# the plate, fork and spoon. Run: python3 tools/icons/table.py
import os,re,math
H=os.path.dirname(os.path.abspath(__file__))+'/../../icons/'
# plate: keep the scalloped edge, a wide flat middle (radius 81) and a fine champagne line
s=open(H+'plate.svg').read();edge=re.search(r'<path d="(M192[^"]+)"',s).group(1)
open(H+'plate.svg','w').write(f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="a" cx=".4" cy=".34" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".72" stop-color="#fdfcf9"/><stop offset="1" stop-color="#ebe6dc"/></radialGradient><radialGradient id="b" cx=".55" cy=".6" r=".62"><stop offset="0" stop-color="#fff"/><stop offset=".86" stop-color="#fffefc"/><stop offset="1" stop-color="#f1ede4"/></radialGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6d3ae"/><stop offset=".5" stop-color="#c3a572"/><stop offset="1" stop-color="#e2cda4"/></linearGradient></defs><path d="{edge}" fill="url(#a)" stroke="url(#g)" stroke-width="1.5"/><circle cx="100" cy="100" r="81" fill="url(#b)" stroke="url(#g)" stroke-width=".8"/><path d="M100 28V84M100 116V172M28 100H60M140 100H172" stroke="#e3dccd" stroke-width="1" stroke-linecap="round"/></svg>''')
# cutlery: slim modern champagne set
def handle(x,y=70):return f'M{x-1.5} {y}C{x-1.7} 120 {x-2.6} 180 {x-3} 224C{x-3} 232 {x+3} 232 {x+3} 224C{x+2.6} 180 {x+1.7} 120 {x+1.5} {y}Z'
def fork(x):
  t=2.3;g=1.9;L=x-(4*t+3*g)/2;R=2*x-L;d=f'M{L:.2f} 12'
  for i in range(4):
    a=L+i*(t+g);d+=f'C{a:.2f} 8.6 {a+t:.2f} 8.6 {a+t:.2f} 12'
    if i<3:d+=f'V41C{a+t:.2f} 43.6 {a+t+g:.2f} 43.6 {a+t+g:.2f} 41V12'
  return d+f'V46C{R:.2f} 59 {x+1.8} 58 {x+1.5} 71H{x-1.5}C{x-1.8} 58 {L:.2f} 59 {L:.2f} 46Z'
def spoon(x,k=1,dy=0):
  f=lambda a:round(x+a*k,2);y=lambda b:round(30+(b-30)*k+dy,2)
  return f'M{x} {y(8)}C{f(7.5)} {y(8)} {f(10.8)} {y(20)} {f(10.4)} {y(32)}C{f(10)} {y(45)} {f(3)} {y(52)} {f(1.5)} {y(71 if k==1 else 53)}H{f(-1.5)}C{f(-3)} {y(52)} {f(-10)} {y(45)} {f(-10.4)} {y(32)}C{f(-10.8)} {y(20)} {f(-7.5)} {y(8)} {x} {y(8)}Z'
hl=lambda x:f'<path d="M{x-.5} 84C{x-.7} 130 {x-1.1} 180 {x-1.3} 220" stroke="#fff8e8" stroke-width=".9" fill="none" stroke-linecap="round" opacity=".75"/>'
lg=lambda i,x:f'<linearGradient id="{i}" gradientUnits="userSpaceOnUse" x1="{x-9}" y1="0" x2="{x+9}" y2="30"><stop offset="0" stop-color="#f1e2c2"/><stop offset=".5" stop-color="#d3b785"/><stop offset="1" stop-color="#b8976a"/></linearGradient><linearGradient id="{i}h" gradientUnits="userSpaceOnUse" x1="{x-3}" y1="0" x2="{x+3}" y2="0"><stop offset="0" stop-color="#e9d6b0"/><stop offset=".55" stop-color="#cfb27f"/><stop offset="1" stop-color="#b49264"/></linearGradient>'
open(H+'cutlery.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 236"><defs>{lg("f",15)}{lg("s",45)}<linearGradient id="c" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#b99a6c"/><stop offset=".6" stop-color="#dcc497"/><stop offset="1" stop-color="#f3e6ca"/></linearGradient></defs><path d="{handle(15)}" fill="url(#fh)"/><path d="{fork(15)}" fill="url(#f)"/><path d="{handle(45)}" fill="url(#sh)"/><path d="{spoon(45)}" fill="url(#s)"/><path d="{spoon(45,.8,-1)}" fill="url(#c)" opacity=".75"/>{hl(15)}{hl(45)}</svg>')
