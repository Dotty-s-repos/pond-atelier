"""An original little voxel snail and its stamp-plinth; native geometry not a borrowed model."""
from pathlib import Path
from collections import Counter
import json, math
from PIL import Image,ImageDraw
D=Path(__file__).resolve().parent
# x points towards the snail's nose, y up, z sideways.
# A stepped shell, body and raised eye stalks, all made from full unit cubes.
plinth={(x,0,z):'pond' for x in range(11) for z in range(6)}
heights={}
for x in range(1,10):
 for z in range(1,5):
  if x in (1,9) and z in (1,4):continue
  h=2 if x in (7,8) else 1
  if 2<=x<=6:
   profile={2:3,3:4,4:5,5:4,6:3}
   h=profile[x]-(1 if z in (1,4) else 0)
  if x==8 and z in (1,4):h=3
  heights[x,z]=h
snail={}
for (x,z),h in heights.items():
 for y in range(1,h+1):
  snail[x,y,z]='shell' if 2<=x<=6 and y>=2 else 'leaf'
# Two bright shell surface colors along a hand-drawn stepped spiral.
spiral={(3,2),(4,2),(5,2),(5,3),(3,3),(3,4),(4,4),(4,5)}
colors={'pond':'#487c83','leaf':'#8abd70','shell':'#c58352','gold':'#f3ca77','eye':'#283c36','rim':'#d6ae74'}
# Outward CCW face corners, by direction.
faces=[
 ((1,0,0),[(1,0,0),(1,1,0),(1,1,1),(1,0,1)]),
 ((-1,0,0),[(0,0,0),(0,0,1),(0,1,1),(0,1,0)]),
 ((0,1,0),[(0,1,0),(0,1,1),(1,1,1),(1,1,0)]),
 ((0,-1,0),[(0,0,0),(1,0,0),(1,0,1),(0,0,1)]),
 ((0,0,1),[(0,0,1),(1,0,1),(1,1,1),(0,1,1)]),
 ((0,0,-1),[(0,0,0),(0,1,0),(1,1,0),(1,0,0)])]
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def surface(cells,shift=0):
 for c,m in sorted(cells.items()):
  for dr,corners in faces:
   if add(c,dr) in cells:continue
   x,y,z=c;paint=m
   if m=='shell' and dr[2] and (x,y-shift) in spiral:paint='gold'
   if m=='leaf' and x==8 and y-shift==3 and dr[0]==1:paint='eye'
   if m=='leaf' and dr[1]==1 and x in (1,9):paint='gold'
   if m=='pond' and dr[1]==1 and (x in (0,10) or z in (0,5)):paint='rim'
   yield (tuple(add(c,o) for o in corners),paint,dr)
def obj(name,groups):
 out=['# Original Stamp Snail, unit voxel surfaces, Y up.','mtllib snail.mtl']
 offset=0
 for group,cells,shift in groups:
  verts={}; lines=[];last=None
  for corners,m,_ in surface(cells,shift):
   ids=[]
   for p in corners:
    if p not in verts:verts[p]=offset+len(verts)+1
    ids.append(verts[p])
   if last!=m:lines.append('usemtl '+m);last=m
   lines.append('f '+' '.join(map(str,ids)))
  out+=['o '+group]+['v %d %d %d'%p for p in verts]+lines
  offset+=len(verts)
 (D/(name+'.obj')).write_text('\n'.join(out)+'\n')
mtl=[]
for n,c in colors.items():
 rgb=[int(c[i:i+2],16)/255 for i in (1,3,5)]
 mtl.extend([f'newmtl {n}','Kd '+' '.join(f'{x:.6f}' for x in rgb),'Ka 0.05 0.05 0.05','Ks 0 0 0','illum 1',''])
(D/'snail.mtl').write_text('\n'.join(mtl))
union={**plinth,**snail};hover={add(c,(0,1,0)):m for c,m in snail.items()}
assert not set(plinth)&set(snail) and not set(plinth)&set(hover)
for name,groups in [('resting',[('plinth',plinth,0),('snail',snail,0)]),('welded',[('snail_and_plinth',union,0)]),('hovering',[('plinth',plinth,0),('snail',hover,1)])]:obj(name,groups)
# Project the actual external union surfaces into independent stills. At contact,
# retaining or removing the buried faces cannot change the external union scene.
# Oblique orthographic camera; depth sorted visible voxel faces.
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(v):
 l=math.sqrt(dot(v,v));return tuple(x/l for x in v)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def render(name,cells,shift,angle):
 view=norm((math.cos(angle),.72,math.sin(angle)));right=norm(cross((0,1,0),view));up=cross(view,right)
 S=38;W,H=720,520;center=(5.5,2.95,3)
 def project(p):
  v=tuple(a-b for a,b in zip(p,center));return (W/2+dot(v,right)*S,H/2-dot(v,up)*S)
 im=Image.new('RGB',(W,H),'#e8e3d3');dr=ImageDraw.Draw(im)
 # Shadow substrate is not part of the OBJ; it acts as a ground cue for the still.
 dr.ellipse((130,382,590,436),fill='#d3d3bf')
 polys=[]
 for cs,m,n in surface(cells,shift):
  # Shift affects snail only. Plinth paint ignores y, so same surface is safe.
  if dot(n,view)<=1e-9:continue
  depth=sum(dot(p,view) for p in cs)/4
  polys.append((depth,cs,m,n))
 for _,cs,m,n in sorted(polys,key=lambda t:t[0]):
  shade={ (0,1,0):1.08,(0,0,1):.88,(0,0,-1):.88,(1,0,0):.74,(-1,0,0):.74}.get(n,.62)
  c=colors[m];rgb=tuple(min(255,round(int(c[i:i+2],16)*shade)) for i in (1,3,5))
  dr.polygon([project(p) for p in cs],fill=rgb,outline=tuple(max(0,round(v*.90)) for v in rgb))
 im.save(D/f'{name}-{round(angle*180/math.pi)%360:03d}.png')
for ang in (45,135,225,315):
 render('contact',union,0,math.radians(ang));render('hover',{**plinth,**hover},1,math.radians(ang))
(D/'cells.json').write_text(json.dumps({'plinth':[[*c,m] for c,m in sorted(plinth.items())],'snail':[[*c,m] for c,m in sorted(snail.items())]},indent=2)+'\n')
print('plinth',len(plinth),'snail',len(snail),'contact area',sum((x,0,z) in plinth for x,y,z in snail if y==1))
