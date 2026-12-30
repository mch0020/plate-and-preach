import math,random
O='#3a2416'
def P(d,f,w=3.2,x=''):return f'<path d="{d}" fill="{f}" stroke="{O}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"{x}/>'
def L(d,c=O,w=3,o=1):return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"'+(f' opacity="{o}"' if o!=1 else '')+'/>'
def F(d,f,o=1):return f'<path d="{d}" fill="{f}"'+(f' opacity="{o}"' if o!=1 else '')+'/>'
def E(x,y,a,b,f,r=0,w=3.2):return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}"'+(f' stroke="{O}" stroke-width="{w}"' if w else '')+(f' transform="rotate({r} {x} {y})"' if r else '')+'/>'
def R(x,y,w,h,r,f,rot=0,s=3.2):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}"'+(f' stroke="{O}" stroke-width="{s}" stroke-linejoin="round"' if s else '')+(f' transform="rotate({rot} {x+w/2} {y+h/2})"' if rot else '')+'/>'
def G(s,x=0,y=0,r=0,k=1):return f'<g transform="translate({x} {y}) rotate({r}) scale({k})">{s}</g>'
def T(s,r,cx=60,cy=60):return f'<g transform="rotate({r} {cx} {cy})">{s}</g>'
def bowl(top,c='#f4ead6',c2='#ddcaa6',inside='#fff8ea',band=None):
  s=E(60,58,47,17,inside)+top+P('M13 58C15 88 34 104 60 104C86 104 105 88 107 58C98 78 22 78 13 58Z',c)
  s+=F('M88 78C82 92 70 99 56 101C78 104 98 94 104 70C99 74 94 76 88 78Z',c2)
  if band:s+=L('M19 80C40 93 80 93 101 80',band,4)
  return s+L('M22 74C25 84 31 91 38 95','#ffffff',3.5,.7)
def bbowl(top,inside='#fff8ea'):return bowl(top,'#4a5a70','#33414f',inside,'#e9dcc0')
def plate(top):return E(60,82,52,19,'#fbf4e4')+E(60,79,38,11.5,'#eee1c6',0,0)+top
def bottle(body,cap,label='#fbf4e4',extra=''):
  return R(50,10,20,14,4,cap)+P('M51 24H69V36C82 42 86 50 86 62V100Q86 108 78 108H42Q34 108 34 100V62C34 50 38 42 51 36Z',body)+R(34,62,52,30,2,label)+L('M43 52C44 47 48 44 52 42','#ffffff',4,.65)+extra
def jar(fill,lid,label):return R(30,18,60,17,5,lid)+P('M34 35H86Q96 42 96 54V94Q96 106 84 106H36Q24 106 24 94V54Q24 42 34 35Z',fill)+R(24,56,72,32,1,'#fbf4e4')+label+L('M33 48C34 44 37 42 41 41','#ffffff',4,.6)
def bag(c,c2,mid):return P('M26 20L34 14L42 20L51 14L60 20L69 14L78 20L86 14L94 20L90 60L96 102L86 107L77 102L69 107L60 102L51 107L43 102L34 107L24 102L30 60Z',c)+F('M80 22L92 24L88 60L93 98L80 100C84 70 84 50 80 22Z',c2,.7)+mid+L('M35 28C34 40 36 50 35 60','#ffffff',4,.45)
def wrap(c,c2,mid='',r=-14):
  return T(P('M30 60L8 42L14 60L8 78Z',c2)+P('M90 60L112 42L106 60L112 78Z',c2)+R(28,40,64,40,16,c)+mid+L('M38 50C44 46 54 46 62 46','#ffffff',4,.6),r)
def bar(c,c2,cr='#d8cfc0',bite=True):
  # chocolate bar, foil lower half
  s=R(30,12,60,84,5,c)
  for y in(18,38,58):
    for x in(35,62):s+=R(x,y,23,16,3,c2,0,0)+L(f'M{x+4} {y+4}H{x+13}','#ffffff',2.6,.35)
  s+=P('M26 62L36 56L46 63L56 56L66 63L76 56L94 62V104Q94 109 88 109H32Q26 109 26 104Z',cr)+L('M34 72V98','#ffffff',4,.6)
  return T(s,10)
def cookie(c='#d9a562',c2='#bd8340',chips='#4a2716',top=''):
  return P('M60 14C74 11 88 18 97 30C107 42 108 60 104 74C98 92 82 106 62 106C40 107 22 95 16 76C11 58 14 40 26 28C35 18 47 16 60 14Z',c)+F('M100 46C104 80 80 102 44 98C58 110 88 104 100 86C108 74 107 56 100 46Z',c2,.75)+''.join(P(f'M{x-6} {y+2}L{x-3} {y-6}L{x+5} {y-4}L{x+6} {y+4}L{x} {y+7}Z',chips,2) for x,y in([(44,40),(72,34),(84,60),(58,64),(36,72),(68,88)] if chips else []))+top+L('M26 46C29 38 35 32 42 28','#ffffff',4,.5)
def cakes(sp,cr,top,inner=None):
  s=P('M14 58L72 30L108 50V88L50 104L14 86Z',sp)+P('M14 58L72 30L108 50L50 68Z',cr)+P('M14 58L50 68V104L14 86Z',sp)+P('M50 68L108 50V88L50 104Z',sp)+F('M50 82L108 66V72L50 88Z',inner or cr)+F('M14 70L50 82V88L14 76Z',inner or cr)+L('M50 68V104')+L('M14 58L50 68L108 50')
  return s+top
def pie(crust,fill,top=''):
  return P('M16 82L60 28C78 26 98 38 106 56L104 72L24 98Z',crust)+P('M16 80L62 34C76 32 92 42 100 54L22 88Z',fill)+P('M62 34C62 24 72 22 76 28C84 24 91 31 90 37C99 37 104 46 99 54C108 56 109 66 103 72L100 54C92 42 76 32 62 34Z',crust)+top
def leafy(c,c2):return c
