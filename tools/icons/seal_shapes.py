import math,colorsys
def mix(h,t,a):
  r=[int(h[i:i+2],16) for i in(1,3,5)];q=[int(t[i:i+2],16) for i in(1,3,5)];return '#%02x%02x%02x'%tuple(round(x+(y-x)*a) for x,y in zip(r,q))
def blob(R,amp,ph):
  P=[]
  n=14
  for i in range(n):
    a=2*math.pi*i/n;r=R+amp*(math.sin(3*a+ph)*.6+math.sin(5*a+ph*2)*.5);P.append((50+r*math.cos(a),50+r*math.sin(a)))
  d='M%.1f %.1f'%((P[0][0]+P[-1][0])/2,(P[0][1]+P[-1][1])/2)
  for i in range(n):
    x,y=P[i];X,Y=P[(i+1)%n];d+='Q%.1f %.1f %.1f %.1f'%(x,y,(x+X)/2,(y+Y)/2)
  return d+'Z'
def petals(cx,cy,n,r1,r2,w):
  return ''.join(f'<ellipse cx="{cx}" cy="{cy-(r1+r2)/2}" rx="{w}" ry="{(r2-r1)/2}" transform="rotate({360/n*i} {cx} {cy})"/>' for i in range(n))
def leaf(x,y,a,l=13,w=4):return f'<path transform="translate({x} {y}) rotate({a})" d="M0 0C{l*.3} {-w} {l*.8} {-w} {l} 0C{l*.8} {w} {l*.3} {w} 0 0Z"/>'
st='fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke="C"'
M={
'food':('#f0a05f',f'<path d="M50 74V34" {st}/>'+''.join(leaf(50,y,a) for y,a in[(66,-35),(66,-145),(54,-35),(54,-145),(43,-40),(43,-140),(36,-90)])),
'sleep':('#6ea3dd','<path d="M56 28A23 23 0 1 0 72 60A19 19 0 0 1 56 28Z"/>'+petals(66,38,5,1,6,2)),
'crave':('#ab8bd8',f'<circle cx="40" cy="62" r="10"/><circle cx="61" cy="65" r="10"/><path d="M40 52Q44 38 56 30Q60 44 61 55" {st}/>'+leaf(56,31,-10,16,5)),
'period':('#e8798a','<path d="M50 25C61 41 67 49 67 58A17 17 0 0 1 33 58C33 49 39 41 50 25Z"/>'),
'poop':('#c0946c','<path d="M33 72a8 8 0 0 1 0-16h1a7.500 7.500 0 0 1 4-13h1c0-7 5-6 9-15c8 3 11 9 8 15h2a7.500 7.500 0 0 1 5 13h2a8 8 0 0 1 0 16Z"/>'),
'mood':('#f2bd4b',petals(50,42,12,6,18,3.2)+f'<circle cx="50" cy="42" r="5.500"/><path d="M50 60V77" {st}/>'+leaf(50,72,-30,12,3.5)+leaf(50,74,-150,12,3.5)),
'all':('#dcb68c',''.join(petals(50+dx,50+dy,5,2,8,2.6) for dx,dy in[(0,-13),(-13,9),(13,9)])),
'work':('#5a6b8c',f'<path d="M36 50H64" {st}/><rect x="28" y="36" width="8" height="28" rx="3"/><rect x="64" y="36" width="8" height="28" rx="3"/><rect x="21" y="42" width="5" height="16" rx="2"/><rect x="74" y="42" width="5" height="16" rx="2"/>'),
'move':('#66c0a0','<path d="M24 68L42 38L51 52L58 43L76 68Z"/><circle cx="64" cy="33" r="5"/>'),
}
for i,(k,(c,m)) in enumerate(M.items()):
  L=mix(c,'#ffffff',.42);D=mix(c,'#1c120a',.34);R=mix(c,'#ffffff',.14);I=mix(c,'#1c120a',.10)
  g=lambda col,dx,dy:f'<g transform="translate({dx} {dy})" fill="{col}">{m.replace(chr(34)+"C"+chr(34),chr(34)+col+chr(34))}</g>'
  s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{L}"/><stop offset=".45" stop-color="{R}"/><stop offset="1" stop-color="{D}"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{D}"/><stop offset=".5" stop-color="{I}"/><stop offset="1" stop-color="{L}"/></linearGradient></defs><path d="{blob(44,3.2,i*1.3)}" fill="url(#a)"/><circle cx="50" cy="50" r="35" fill="url(#b)"/><circle cx="50" cy="50" r="32.5" fill="{c}"/>{g(D,1.6,1.8)}{g(L,-1.0,-1.1)}{g(R,0,0)}</svg>'
  open(f'icons/s/{k}.svg','w').write(s)
