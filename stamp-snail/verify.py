"""Read OBJ outputs independently; check indexed topology and exact surface counts."""
from pathlib import Path
from collections import Counter,defaultdict
import json,math
D=Path(__file__).resolve().parent
cell=json.loads((D/'cells.json').read_text())
base={tuple(x[:3]) for x in cell['plinth']};body={tuple(x[:3]) for x in cell['snail']}
assert len(base)==66 and len(body)==88 and not base&body
contact=sum((x,y-1,z) in base for x,y,z in body)
assert contact==32
def read(name):
 vertices=[]; groups={};material=None
 for line in (D/(name+'.obj')).read_text().splitlines():
  op,*args=line.split()
  if op=='o':g=groups[args[0]]=[]
  if op=='v':vertices.append(tuple(map(int,args)))
  if op=='usemtl':material=args[0]
  if op=='f':g.append((tuple(int(i)-1 for i in args),material))
 return vertices,groups
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def minus(a,b):return tuple(x-y for x,y in zip(a,b))
def check_group(v,g):
 E=Counter();dirE=Counter();use=set();fan=defaultdict(list);vol6=0;surface=0
 for f,m in g:
  assert len(f)==4 and len(set(f))==4 and all(0<=i<len(v) for i in f)
  for i,b in enumerate(f):
   a=f[i-1];E[tuple(sorted((a,b)))]+=1;dirE[a,b]+=1
   fan[b].append((a,f[(i+1)%4]))
  use.update(f);a,b,c,d=[v[i] for i in f]
  n=cross(minus(b,a),minus(c,b));assert sum(abs(q) for q in n)==1
  assert cross(minus(c,b),minus(d,c))==n and cross(minus(d,c),minus(a,d))==n
  vol6+=dot(a,cross(b,c))+dot(a,cross(c,d));surface+=1
 assert set(E.values())=={2}
 assert all(dirE[a,b]==dirE[b,a]==1 for a,b in E)
 # At a manifold vertex, the link is one cycle, not two solids touching a point.
 for k,L in fan.items():
  adj=defaultdict(list)
  for a,b in L:adj[a].append(b);adj[b].append(a)
  assert all(len(N)==2 for N in adj.values())
  seen=set();stack=[next(iter(adj))]
  while stack:
   i=stack.pop()
   if i not in seen:seen.add(i);stack.extend(adj[i])
  assert len(seen)==len(adj),('pinched vertex',v[k])
 # Single edge-connected vertex component within this group.
 adj=defaultdict(set)
 for a,b in E:adj[a].add(b);adj[b].add(a)
 seen=set();stack=[next(iter(use))]
 while stack:
  i=stack.pop()
  if i not in seen:seen.add(i);stack.extend(adj[i])
 assert seen==use and len(use)-len(E)+len(g)==2
 assert vol6>0 and vol6%6==0
 return {'vertices':len(use),'edges':len(E),'quads':surface,'volume':vol6//6,'euler':2,'vertex_links':'single cycle'}
def facekey(v,f):return tuple(sorted(v[i] for i in f))
def occupancy_faces(cells):
 # Independent cube face incidence via all six axis planes; shared faces cancel.
 counts=Counter()
 for x,y,z in cells:
  for i in range(3):
   other=[j for j in range(3) if j!=i]
   for s in (0,1):
    pts=[]
    for p,q in ((0,0),(1,0),(1,1),(0,1)):
     a=[x,y,z];a[i]+=s;a[other[0]]+=p;a[other[1]]+=q;pts.append(tuple(a))
    counts[tuple(sorted(pts))]+=1
 return Counter(k for k,n in counts.items() if n==1)
def geometry(v,g):return Counter(facekey(v,f) for group in g.values() for f,m in group)
stats={}
for name,cells in [('resting',[base,body]),('welded',[base|body]),('hovering',[base,{(x,y+1,z) for x,y,z in body}])]:
 v,g=read(name);assert len(g)==len(cells)
 observed=[];expected=Counter()
 for group,c in zip(g.values(),cells):
  a=check_group(v,group);assert a['volume']==len(c)
  observed.append(a);expected+=occupancy_faces(c)
 actual=geometry(v,g);assert actual==expected
 stats[name]={'pieces':observed,'total_vertices':len(v),'total_quads':sum(actual.values()),'coincident_face_pairs':sum(n==2 for n in actual.values()),'volume':sum(x['volume'] for x in observed)}
 assert all(n<=2 for n in actual.values())
 if name=='resting':assert stats[name]['coincident_face_pairs']==contact;rest=actual
 if name=='welded':assert actual==Counter(k for k,n in rest.items() if n==1);assert stats['resting']['total_quads']-stats[name]['total_quads']==2*contact
 if name=='hovering':assert stats[name]['coincident_face_pairs']==0
report={'contact_area':contact,'removed_faces':2*contact,'models':stats,'same_exterior_at_contact':True}
(D/'check.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
