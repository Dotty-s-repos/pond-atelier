"""Exhaustive independent reference fixtures for all board cells, phase and cargo combinations."""
from solver import *
from PIL import Image
from pathlib import Path
import base64,hashlib,re
levels=json.loads((D/'levels.json').read_text());rows=[];stats=[];remain=[]
for l in levels:
 g=l['grid'];w=len(g[0]);h=len(g)
 # All walkable state possibilities, including synthetic non-initial cargo/position pairs.
 for y in range(h):
  for x in range(w):
   if g[y][x]=='#':continue
   for t in (0,1):
    for c in (False,True):
     s=(x,y,t,c)
     for a in MOVES:
      r=None if done(l,s) else transition(l,s,a)
      if r:
       after,mid=r;mx,my=mid;dr='^>v<'.find(g[my][mx]);dr=(dr+2*t)%4 if dr>=0 else -1
       exp=dict(mid=my*w+mx,dr=dr,blocked=dr>=0 and mid==after[:2],after=dict(p=after[1]*w+after[0],t=after[2],c=after[3]))
      else:exp=None
      rows.append([l['id'],dict(p=y*w+x,t=t,c=c),a,exp])
 # Independent reverse multi-source distance for each reachable state.
 initial=start(l);frontier=deque([initial]);reachable={initial};reverse=defaultdict(set);goals=[]
 while frontier:
  u=frontier.popleft()
  if done(l,u):goals.append(u);continue
  for a in MOVES:
   v=transition(l,u,a)
   if v is None:continue
   v=v[0];reverse[v].add(u)
   if v not in reachable:reachable.add(v);frontier.append(v)
 distance={x:0 for x in goals};frontier=deque(goals)
 while frontier:
  v=frontier.popleft()
  for u in reverse[v]:
   if u not in distance:distance[u]=distance[v]+1;frontier.append(u)
 assert len(distance)==len(reachable)
 for x,y,t,c in sorted(reachable):remain.append([l['id'],dict(p=y*w+x,t=t,c=c),distance[x,y,t,c]])
 r=graph(l);s=start(l);stages=[]
 for a in r['route']:
  v,mid=transition(l,s,a);stages.append({'act':a,'mid':mid[1]*w+mid[0],'end':v[1]*w+v[0],'t':v[2],'c':v[3]});s=v
 stats.append(dict(id=l['id'],**r,stages=stages))
 assert done(l,s)
# Every reachable state can reach goal, so no reachable softlock.
assert all(s['ways']==1 and s['dead']==0 for s in stats)
(D/'fixtures.json').write_text(json.dumps({'rows':rows,'stats':stats,'remain':remain},separators=(',',':'))+'\n')
p=D/'play.html';data=json.loads(re.search(r'const DATA=(.*?);\n',p.read_text()).group(1));b=base64.b64decode(data['sprite'].split(',')[1]);assert hashlib.sha256(b).hexdigest()=='70ea2674e931b291372397cf538636a4056cac689bff1baf0ad145fb4d56a1d4'
print(len(rows),'all-state preview decisions;',sum(s['states'] for s in stats),'reachable states;',sum(s['actions'] for s in stats),'legal actions; no reachable dead ends')
