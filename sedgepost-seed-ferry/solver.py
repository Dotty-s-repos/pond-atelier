"""Independent tuple-coordinate reference and level generator for Seed Ferry."""
from collections import deque,defaultdict
from pathlib import Path
import json,random
D=Path(__file__).parent
MOVES={'N':(0,-1),'E':(1,0),'S':(0,1),'W':(-1,0),'Wait':(0,0)}
ARROW={'^':(0,-1),'>':(1,0),'v':(0,1),'<':(-1,0)}
def get(l):
 return {c:(x,y) for y,row in enumerate(l['grid']) for x,c in enumerate(row) if c in 'FSG'}
def start(l):
 x,y=get(l)['F'];return x,y,0,False
def transition(l,s,a):
 x,y,t,c=s;dx,dy=MOVES[a];g=l['grid'];w,h=len(g[0]),len(g)
 def valid(x,y):return 0<=x<w and 0<=y<h and g[y][x]!='#'
 u,v=x+dx,y+dy
 if not valid(u,v):return None
 mx,my=u,v;arrow=g[v][u]
 if arrow in ARROW:
  px,py=ARROW[arrow]
  if t: px,py=-px,-py
  if valid(u+px,v+py):u+=px;v+=py
 loaded=c or g[v][u]=='S'
 return (u,v,1-t,loaded),(mx,my)
def done(l,s):return s[3] and s[:2]==get(l)['G']
def graph(l):
 q=deque([start(l)]);dist={start(l):0};count={start(l):1};path={start(l):[]};adj={};rev=defaultdict(set)
 while q:
  s=q.popleft();adj[s]={}
  if done(l,s):continue
  for a in MOVES:
   r=transition(l,s,a)
   if r is None:continue
   v,_=r;adj[s][a]=v;rev[v].add(s)
   if v not in dist:dist[v]=dist[s]+1;count[v]=0;path[v]=path[s]+[a];q.append(v)
   if dist[v]==dist[s]+1:count[v]+=count[s]
 goals=[s for s in dist if done(l,s)]
 reachable=set(goals);q=deque(goals)
 while q:
  for p in rev[q.popleft()]:
   if p not in reachable:reachable.add(p);q.append(p)
 if not goals:return None
 n=min(dist[g] for g in goals);best=[g for g in goals if dist[g]==n];return {'min':n,'ways':sum(count[g] for g in best),'route':path[best[0]],'states':len(dist),'dead':len(dist)-len(reachable),'actions':sum(map(len,adj.values()))}
def generate():
 rng=random.Random(56120);found={}
 for size,kind,lo,hi in [(4,'practice',5,7),(6,'main',12,19)]:
  for k in range(40000):
   a=['#' if rng.random()<.20 else rng.choice('..^>v<') for _ in range(size*size)]
   i,j,m=rng.sample(range(size*size),3)
   a[i]='F';a[j]='S';a[m]='G'
   l={'id':kind,'title':'Shallow Bend' if kind=='practice' else 'Lantern Channel','grid':[''.join(a[x:x+size]) for x in range(0,len(a),size)]}
   r=graph(l)
   if r and lo<=r['min']<=hi and r['ways']==1 and r['dead']==0 and (kind!='main' or 'Wait'in r['route']):
    s=start(l);drifts=0
    for act in r['route']:
     v,mid=transition(l,s,act);drifts+=mid!=v[:2];s=v
    if drifts<2:continue
    if kind=='practice' and 'Wait' in r['route']:continue
    found[kind]=(l,r);print(k,l,r,drifts);break
  else:raise Exception('no board')
 (D/'levels.json').write_text(json.dumps([v[0] for v in found.values()],indent=2)+'\n')
 (D/'answers.json').write_text(json.dumps({k:v[1] for k,v in found.items()},indent=2)+'\n')
if __name__=='__main__':generate()
