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
# badges for 5, 10, 20, 30 and 50 good days
'b5':('#93b79c',f'<path d="M50 76V50" {st}/><path d="M50 54C36 56 27 48 27 35C41 34 50 41 50 54Z"/><path d="M50 50C50 36 59 28 74 29C74 43 65 51 50 50Z"/>'),
'b10':('#b39bd3','<path d="M48 48C44 32 27 27 25 38C23 49 36 54 48 51C38 54 31 61 36 69C41 75 48 64 49 54ZM52 48C56 32 73 27 75 38C77 49 64 54 52 51C62 54 69 61 64 69C59 75 52 64 51 54Z"/><path d="M50 43V66M49 41Q46 33 41 31M51 41Q54 33 59 31" stroke="C" stroke-width="2.4" fill="none" stroke-linecap="round"/>'),
'b20':('#eda669','<path fill-rule="evenodd" d="M31 27L43 36Q50 34 57 36L69 27Q73 41 71 53C69 65 60 70 50 70S31 65 29 53Q27 41 31 27ZM40 48a2.8 3.4 0 1 0 .01 0ZM60 48a2.8 3.4 0 1 0 .01 0ZM46.500 57.500Q50 55.500 53.500 57.500Q50 62 46.500 57.500Z"/>'),
'b30':('#c8696b','<path d="M50 25L76 46L72 50L50 33L28 50L24 46Z"/><path fill-rule="evenodd" d="M50 37L69 51V71H31V51ZM44 71V60a6 6 0 0 1 12 0V71ZM50 52.500C43 47.500 46 43.500 50 46.500C54 43.500 57 47.500 50 52.500Z"/><path d="M61 31V25H66V37Z"/>'),
'b50':('#e3b64c','<path d="M50.0 28.0L55.1 40.0L68.1 41.1L58.2 49.7L61.2 62.4L50.0 55.6L38.8 62.4L41.8 49.7L31.9 41.1L44.9 40.0Z"/>'),
}
