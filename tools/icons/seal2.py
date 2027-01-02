# wax seals: thick smooth rim, pressed-in centre, cream relief with small sprigs. Run: python3 tools/icons/seal2.py
import os
H=os.path.dirname(os.path.abspath(__file__));exec(open(H+'/seal_shapes.py').read())
def sprig(x,y,a,f=1):
  return f'<g transform="translate({x} {y}) rotate({a}) scale({f} 1)"><path d="M0 0C-3 -8 -3 -17 2 -26" fill="none" stroke="C" stroke-width="1.5" stroke-linecap="round"/>'+leaf(-1.5,-6,-150,8,2.4)+leaf(-2,-11,-30,8,2.4)+leaf(-2,-15,-145,7,2.2)+leaf(-.5,-20,-35,7,2.2)+'</g>'
def daisy(x,y,r):return petals(x,y,10,r*.3,r,r*.2)
SP=sprig(27,67,-14)+sprig(73,67,14,-1)
# extra flowers per seal: (x,y,size)
FL={'sleep':[(69,40,8),(77,54,5)],'mood':[(50,41,16),(33,55,7),(68,57,7)],'period':[],'ovulate':[(50,43,19)],'move':[(30,38,6)]}
for i,(k,(c,m)) in enumerate(M.items()):
  if k=='mood':m=f'<path d="M50 56C50 66 49 72 50 80M34 60C37 70 44 74 50 78M67 62C64 71 56 75 50 79" {st}/>'.replace('width="3"','width="2.2"')+leaf(50,70,-35,11,3)+leaf(50,72,-145,11,3)
  if k=='sleep':m='<path d="M56 28A23 23 0 1 0 72 60A19 19 0 0 1 56 28Z"/>'
  fl=FL.get(k,[]);m+=''.join(daisy(*f) for f in fl)
  dk=mix(c,'#6b3524',.34);d2=mix(c,'#6b3524',.16);lt=mix(c,'#ffffff',.5);l2=mix(c,'#ffffff',.2);cr=mix(c,'#fffaf0',.84);col=lambda t,q:t.replace('"C"','"'+q+'"')
  g=lambda t,q,dx,dy,o=1:f'<g transform="translate({dx} {dy})" fill="{q}" opacity="{o}">{col(t,q)}</g>'
  sp=SP if k in('sweet','crave','period','poop','b50') else ''
  b=blob(45,2.6,i*1.3)
  s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="a" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="{lt}"/><stop offset=".4" stop-color="{c}"/><stop offset="1" stop-color="{dk}"/></linearGradient><linearGradient id="b" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="{dk}"/><stop offset=".55" stop-color="{c}"/><stop offset="1" stop-color="{lt}"/></linearGradient><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{mix(c,"#6b3524",.07)}"/><stop offset="1" stop-color="{l2}"/></linearGradient></defs><path d="{b}" fill="url(#a)"/><path d="{b}" fill="{c}" transform="translate(4 4) scale(.92)"/><circle cx="50" cy="50" r="35.5" fill="url(#b)"/><circle cx="50" cy="50" r="33" fill="url(#c)"/>'
  if sp:s+=g(sp,d2,.7,.8)+g(sp,l2 if k!='poop' else lt,0,0)
  s+=g(m,dk,1.3,1.5,.75)+g(m,cr,0,0)+''.join(f'<circle cx="{x}" cy="{y}" r="{r*.3:.1f}" fill="#eeb21f"/>' for x,y,r in fl)
  s+='<path d="M12 40C15 27 24 17 37 12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/></svg>'
  open(H+f'/../../icons/s/{k}.svg','w').write(s)
