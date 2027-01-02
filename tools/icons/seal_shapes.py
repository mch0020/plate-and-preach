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
# badges for 5, 10, 20, 30 and 50 good days: star, medal, laurel, trophy, crown
'b5':('#93b79c','<path d="M50.0 27.0L56.3 42.3L72.8 43.6L60.3 54.3L64.1 70.4L50.0 61.8L35.9 70.4L39.7 54.3L27.2 43.6L43.7 42.3Z" stroke="C" stroke-width="2" stroke-linejoin="round"/>'),
'b10':('#7fa9cf','<path d="M39 54L32 77L41 73L46 79L50 64L54 79L59 73L68 77L61 54Z"/><path fill-rule="evenodd" d="M50 22a19 19 0 1 0 .01 0ZM50 27.5a13.5 13.5 0 1 1-.01 0Z"/><path d="M50.0 31.5L52.6 37.9L59.5 38.4L54.3 42.9L55.9 49.6L50.0 46.0L44.1 49.6L45.7 42.9L40.5 38.4L47.4 37.9Z"/>'),
'b20':('#b39bd3',''+leaf(56.2,69.0,10,8.5,2.5)+leaf(56.2,69.0,-46,8.5,2.5)+leaf(63.1,65.1,-13,8.2,2.5)+leaf(63.1,65.1,-69,8.2,2.5)+leaf(68.0,58.8,-36,7.8,2.5)+leaf(68.0,58.8,-92,7.8,2.5)+leaf(70.0,51.0,-59,7.5,2.5)+leaf(70.0,51.0,-115,7.5,2.5)+leaf(68.8,43.2,-82,7.1,2.5)+leaf(68.8,43.2,-138,7.1,2.5)+leaf(64.6,36.4,-105,6.8,2.5)+leaf(64.6,36.4,-161,6.8,2.5)+leaf(58.1,31.7,-128,6.4,2.5)+leaf(58.1,31.7,-184,6.4,2.5)+leaf(43.8,69.0,170,8.5,2.5)+leaf(43.8,69.0,226,8.5,2.5)+leaf(36.9,65.1,193,8.2,2.5)+leaf(36.9,65.1,249,8.2,2.5)+leaf(32.0,58.8,216,7.8,2.5)+leaf(32.0,58.8,272,7.8,2.5)+leaf(30.0,51.0,239,7.5,2.5)+leaf(30.0,51.0,295,7.5,2.5)+leaf(31.2,43.2,262,7.1,2.5)+leaf(31.2,43.2,318,7.1,2.5)+leaf(35.4,36.4,285,6.8,2.5)+leaf(35.4,36.4,341,6.8,2.5)+leaf(41.9,31.7,308,6.4,2.5)+leaf(41.9,31.7,364,6.4,2.5)+'<path d="M50.0 39.5L52.5 45.5L59.0 46.1L54.1 50.3L55.6 56.7L50.0 53.3L44.4 56.7L45.9 50.3L41.0 46.1L47.5 45.5Z"/>'),
'b30':('#eda669',f'<path d="M35 27H65V41C65 52 58 58 50 58S35 52 35 41Z"/><path d="M35 32H27C26 42 30 47 37 48M65 32H73C74 42 70 47 63 48" {st}/><path d="M47 56H53V66H47Z"/><path d="M38 66H62V73H38Z" stroke="C" stroke-width="1.5" stroke-linejoin="round"/>'),
'b50':('#e3b64c','<path d="M27 38L39 50L50 31L61 50L73 38L69 62H31Z" stroke="C" stroke-width="2.5" stroke-linejoin="round"/><path d="M31 66H69V72H31Z" stroke="C" stroke-width="1.5" stroke-linejoin="round"/><circle cx="27" cy="36" r="3.6"/><circle cx="50" cy="28.5" r="3.8"/><circle cx="73" cy="36" r="3.6"/>'),
}
