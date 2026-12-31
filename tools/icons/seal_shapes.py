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
'food':('#eda669',f'<path d="M50 74V34" {st}/>'+''.join(leaf(50,y,a) for y,a in[(66,-35),(66,-145),(54,-35),(54,-145),(43,-40),(43,-140),(36,-90)])),
'sleep':('#7fa9cf','<path d="M56 28A23 23 0 1 0 72 60A19 19 0 0 1 56 28Z"/>'+petals(66,38,5,1,6,2)),
'crave':('#b39bd3',f'<circle cx="40" cy="62" r="10"/><circle cx="61" cy="65" r="10"/><path d="M40 52Q44 38 56 30Q60 44 61 55" {st}/>'+leaf(56,31,-10,16,5)),
'period':('#de7480','<path d="M50 25C61 41 67 49 67 58A17 17 0 0 1 33 58C33 49 39 41 50 25Z"/>'),
'poop':('#d3b08c','<path d="M33 72a8 8 0 0 1 0-16h1a7.500 7.500 0 0 1 4-13h1c0-7 5-6 9-15c8 3 11 9 8 15h2a7.500 7.500 0 0 1 5 13h2a8 8 0 0 1 0 16Z"/>'),
'mood':('#edb93f',petals(50,42,12,6,18,3.2)+f'<circle cx="50" cy="42" r="5.500"/><path d="M50 60V77" {st}/>'+leaf(50,72,-30,12,3.5)+leaf(50,74,-150,12,3.5)),
'sweet':('#f0a3b6','<rect x="36" y="37" width="28" height="26" rx="11"/><path d="M37 50L22 38L25 50L22 62Z"/><path d="M63 50L78 38L75 50L78 62Z"/>'),
'move':('#93b79c','<path d="M24 68L42 38L51 52L58 43L76 68Z"/><circle cx="64" cy="33" r="5"/>'),
'fertile':('#f0b9bd','<path d="M50 24C58 31 61 39 58 47C56 52 53 54 50 54C47 54 44 52 42 47C39 39 42 31 50 24Z"/><path d="M50 54V78M50 70C43 70 37 66 35 58C43 58 49 62 50 70ZM50 66C57 66 63 62 65 54C57 54 51 58 50 66Z" stroke="C" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>'),
'ovulate':('#f0b9bd','<path d="M50 60V79M50 76C45 76 40 73 38 68C44 68 49 70 50 76ZM50 74C55 74 60 71 62 66C56 66 51 68 50 74Z" stroke="C" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>'),
}
