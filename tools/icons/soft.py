# turns the drawings soft: each shape gets a thin edge in its own color, and colors get brighter
import re,colorsys
def _t(h,f):
  r,g,b=[int(h[i:i+2],16)/255 for i in(1,3,5)];a,l,s=colorsys.rgb_to_hls(r,g,b);l,s=f(l,s);return '#%02x%02x%02x'%tuple(round(max(0,min(1,x))*255) for x in colorsys.hls_to_rgb(a,max(0,min(1,l)),max(0,min(1,s))))
def vivid(h):return _t(h,lambda l,s:(l+(.075 if l<.35 else .05 if l<.7 else .01),min(.92,s*1.28+(.03 if s>.08 else 0))))
def edge(h):return _t(h,lambda l,s:(l*.80 if l<.8 else l-.17,s*.85 if l<.8 else s*.55))
def soften(s,k=.62):
  def el(m):
    t=m.group(0);f=re.search(r'fill="(#[0-9a-f]{6})"',t);st=re.search(r'stroke="(#[0-9a-f]{6})"',t)
    dark=st and st.group(1) in('#3a2416','#2a1219','#3d451d','#551410')
    if f:t=t.replace(f.group(0),f'fill="{vivid(f.group(1)) if f.group(1)!="#3a2416" else "#6b4a3a"}"')
    if st:
      if dark:
        t=t.replace(st.group(0),f'stroke="{edge(vivid(f.group(1))) if f else "#c49a7c"}"')
        if f:t=re.sub(r'stroke-width="([\d.]+)"',lambda w:f'stroke-width="{float(w.group(1))*k:.1f}"',t)
      else:t=t.replace(st.group(0),f'stroke="{vivid(st.group(1))}"')
    return t
  return re.sub(r'<(path|ellipse|rect|circle)\b[^>]*>',el,s)
