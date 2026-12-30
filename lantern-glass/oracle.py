"""Independent group orbit construction via generator closure rather than explicit rotation list."""
import json
from collections import Counter
def closure(n,i,mode):
    def mirror(k):
        r,c=divmod(k,n)
        return r*n+n-1-c
    def turn(k):
        r,c=divmod(k,n)
        return c*n+n-1-r
    funcs={'single':[],'mirror':[mirror],'quarter':[turn],'eight':[mirror,turn]}[mode]
    found={i}; q=[i]
    for k in q:
        for f in funcs:
            x=f(k)
            if x not in found:found.add(x);q.append(x)
    return sorted(found)
out=[]
for n in range(3,10):
    for mode in ('single','mirror','quarter','eight'):
        orbits=[closure(n,i,mode) for i in range(n*n)]
        groups={tuple(x) for x in orbits}
        assert sum(map(len,groups))==n*n
        out.append(dict(n=n,mode=mode,orbits=orbits,groups=len(groups),sizes=dict(sorted(Counter(map(len,groups)).items()))))
print(json.dumps(out,separators=(',',':')))
