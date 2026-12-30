import sys;sys.path.insert(0,''+__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'')
from lib import *
src=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'seal_shapes.py')).read().split("for i,(k,(c,m)) in enumerate")[0];exec(src)
O='#3a2416'
for i,(k,(c,m)) in enumerate(M.items()):
  if k=='work':continue
  D=mix(c,'#7a3b2a',.26);L_=mix(c,'#fffaf2',.86);I_=mix(c,'#ffffff',.16);O=mix(c,'#7a3b2a',.22)
  g=lambda col,dx,dy:f'<g transform="translate({dx} {dy})" fill="{col}">{m.replace(chr(34)+"C"+chr(34),chr(34)+col+chr(34))}</g>'
  b=blob(43,3.4,i*1.3)
  s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="{b}" fill="{c}"/><clipPath id="c"><path d="{b}"/></clipPath><g clip-path="url(#c)"><circle cx="44" cy="43" r="47" fill="none" stroke="{D}" stroke-width="9" opacity=".4"/></g><path d="{b}" fill="none" stroke="{O}" stroke-width="1.4"/><circle cx="50" cy="50" r="33" fill="{I_}" stroke="{D}" stroke-width="1.4"/>{g(D,1.8,2)}{g(L_,0,0)}<path d="M16 38C19 28 26 20 35 16" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".65"/></svg>'
  open(f'/home/claude/plate-and-preach/icons/s/{k}.svg','w').write(s)
