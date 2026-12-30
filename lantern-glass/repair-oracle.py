"""Independent D4 classes from sorted absolute offsets; exhaustive 3^10 candidates."""
from itertools import product
from collections import defaultdict
from random import Random
import json
N=7
groups=defaultdict(list)
for i in range(49):
 r,c=divmod(i,N)
 groups[tuple(sorted((abs(r-3),abs(c-3))))].append(i)
keys=list(sorted(groups))
members=[groups[k] for k in keys]
bits=[sum(1<<i for i in g) for g in members]
def encode(b):
 return (sum(1<<i for i,c in enumerate(b) if c==1),sum(1<<i for i,c in enumerate(b) if c==2))
def board(colors):
 a=[0]*49
 for g,c in zip(members,colors):
  for i in g:a[i]=c
 return a
def string(b):return ''.join('CAT'[c] for c in b)
def decode(mask):
 a,b=mask
 return ''.join('A' if a>>i&1 else 'T' if b>>i&1 else 'C' for i in range(49))
candidates=[]
for colors in product(range(3),repeat=10):
 candidates.append((sum(b for b,c in zip(bits,colors) if c==1),sum(b for b,c in zip(bits,colors) if c==2)))
assert len(candidates)==len(set(candidates))==59049
original=board([1,2,1,0,0,1,2,0,2,1])
chipped=original.copy();chipped[2]=(chipped[2]+1)%3;chipped[39]=(chipped[39]+1)%3
tie=original.copy();g=next(g for g in members if len(g)==4)
for i in g[:2]:tie[i]=0
for i in g[2:]:tie[i]=1
many=original.copy()
for g in members:
 if len(g)==1:continue
 for i in g[:len(g)//2]:many[i]=1
 for i in g[len(g)//2:]:many[i]=2
rng=Random(1903)
presets=[('Whole window',original),('Two chips',chipped),('Split panes',tie),('Half and half',many)]
fixtures=presets+[(f'Random {i+1}',[rng.randrange(3) for _ in range(48)]+[rng.randrange(3)]) for i in range(32)]
def analyse(label,b):
 a,c=encode(b)
 best=50;solutions=[]
 for x,y in candidates:
  d=((a^x)|(c^y)).bit_count()
  if d<best:best=d;solutions=[(x,y)]
  elif d==best:solutions.append((x,y))
 return {'name':label,'board':string(b),'minimum':best,'count':len(solutions),'solutions':sorted(decode(z) for z in solutions)}
result=[analyse(label,b) for label,b in fixtures]
assert [x['minimum'] for x in result[:4]]==[0,2,2,24]
assert [x['count'] for x in result[:4]]==[1,1,2,512]
print(json.dumps({'candidate_count':len(candidates),'fixtures':result},separators=(',',':')))
