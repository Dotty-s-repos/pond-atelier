"""Separate tuple-based reference enumerates finite UI/clock states."""
import itertools,json,hashlib
starts=(0,5,8,14,18,25)
ranges=('full','start','none')
actions=[('page',x) for x in range(6)]+[('follow',False),('follow',True)]+[('range',x) for x in ranges]+[('play',None),('tick',None),('sync',None),('reset',None)]+[('seek',x) for x in range(31)]
def at(t):
    for i in reversed(range(6)):
        if t>=starts[i]:return i
def transition(state,action):
    p,t,f,r,b=state;a,v=action
    if a=='reset':return 0,0,True,'full',False
    if a=='page':return v,t,False,r,b
    if a=='range':return p,t,f,v,b
    if a=='follow':return at(t) if v else p,t,v,r,b
    if a=='play':return p,t,f,r,(not b and t!=30)
    if a=='tick':
        if not b:return state
        t+=1
        return at(t) if f else p,t,f,r,t<30
    target=starts[p] if a=='sync' else v
    if (r=='full') or (r=='start' and target==0):
        return at(target) if f else p,target,f,r,b and target!=30
    return state
def states():
    for p,t,f,r,b in itertools.product(range(6),range(31),(False,True),ranges,(False,True)):
        if f and p!=at(t) or b and t==30:continue
        yield p,t,f,r,b
def main():
    h=hashlib.sha256();count=0;rejected=0
    for s in states():
        for a in actions:
            n=transition(s,a)
            h.update((json.dumps(n,separators=(',',':'))+'\n').encode())
            count+=1
            rejected+=a[0] in ('seek','sync') and (s[3]=='none' or (s[3]=='start' and (starts[s[0]] if a[0]=='sync' else a[1])!=0))
    print(json.dumps({'states':sum(1 for _ in states()),'actions':len(actions),'transitions':count,'rejected_seeks':rejected,'sha256':h.hexdigest()},indent=2))
if __name__=='__main__':main()
