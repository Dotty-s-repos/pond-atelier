"""Independent Cartesian-state census for a fictional, timer-free garden."""
from itertools import product
from collections import deque
from pathlib import Path
import json
P=('bank','sill','alcove')
states=list(product(P,P,P,('clear','rain'),('folded','spread')))
initial=('sill','sill','alcove','clear','folded')
actions=list(product(('cushion','lantern','invite'),P))+[('weather','clear'),('weather','rain'),('awning','folded'),('awning','spread'),('pause','')]
def transition(s,a):
    who,mat,lamp,rain,roof=s
    kind,value=a
    if kind=='cushion':return who,value,lamp,rain,roof
    if kind=='lantern':return who,mat,value,rain,roof
    if kind=='weather':return who,mat,lamp,value,roof
    if kind=='awning':return who,mat,lamp,rain,value
    if kind=='pause':return s
    permitted={'sill',who}
    if rain!='rain' or roof!='folded':permitted.add('bank')
    if 'alcove' in (mat,lamp):permitted.add('alcove')
    if value in permitted:return value,mat,lamp,rain,roof
    return s
def distances(start):
    d={start:0};q=deque([start])
    while q:
        s=q.popleft()
        for a in actions:
            t=transition(s,a)
            if t not in d:d[t]=d[s]+1;q.append(t)
    return d
all_d=[distances(s) for s in states]
assert all(len(d)==len(states) for d in all_d)
direct={s:distances(initial)[s] for s in states}
noop=sum(transition(s,a)==s for s in states for a in actions)
decline=sum(a[0]=='invite' and a[1]!=s[0] and transition(s,a)==s for s in states for a in actions)
noncommuting=[]
for i,a in enumerate(actions):
    for b in actions[i+1:]:
        n=sum(transition(transition(s,a),b)!=transition(transition(s,b),a) for s in states)
        if n:noncommuting.append({'a':list(a),'b':list(b),'states':n})
report={'initial':initial,'actions':actions,'states':[{'at':s,'moves':[transition(s,a) for a in actions],'distance':direct[s]} for s in states],
        'summary':{'states':len(states),'transitions':len(states)*len(actions),'noops':noop,'distinctDeclines':decline,
                   'allPairs':sum(len(d) for d in all_d),'diameter':max(max(d.values()) for d in all_d),
                   'fromInitialMax':max(direct.values()),'noncommutingPairs':len(noncommuting)},
        'noncommuting':noncommuting}
Path('report.json').write_text(json.dumps(report,separators=(',',':'))+'\n')
print(report['summary'])
