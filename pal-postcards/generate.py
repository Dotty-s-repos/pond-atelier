"""Choose three deterministic, uniquely solvable tracking cards."""
import random,itertools,json,pathlib
R=random.Random(826)
# 0 water, 1 stone, 2 leaf, 3 cup, 4 lamp
A=[(0,1),(2,3),(3,4),(0,2)]
names=['Rillcap','Cupwinkle','Wickflutter','Siltseed']
def tall(s,axis): return [sum((x//4 if axis==0 else x%4)==r for x in s) for r in range(4)]
def check(s,c):
    a,b=s[c[1]],s[c[2]]
    ar,ac=divmod(a,4);br,bc=divmod(b,4)
    return {'north':ar<br,'west':ac<bc,'row':ar==br,'column':ac==bc,'adjacent':abs(ar-br)+abs(ac-bc)==1,'diagonal':abs(ar-br)==1 and abs(ac-bc)==1}[c[0]]
def pool(g):
    return [s for s in itertools.product(*[[i for i,v in enumerate(g) if v in a] for a in A]) if len(set(s))==4]
def run():
    out=[]
    wanted=[(6,17,1),(18,42,2),(28,80,3)]
    for k,(lo,hi,n) in enumerate(wanted):
        for _ in range(15000):
            g=[0]*4+[1]*3+[2]*3+[3]*3+[4]*3;R.shuffle(g)
            all_s=pool(g); target=R.choice(all_s); rows=tall(target,0);cols=tall(target,1)
            # All cards have at least three different occupied lines on each axis.
            if rows.count(0)>1 or cols.count(0)>1: continue
            cand=[s for s in all_s if tall(s,0)==rows and tall(s,1)==cols]
            if not lo<=len(cand)<=hi: continue
            clues=[(t,a,b) for t in ('north','west','row','column','adjacent','diagonal') for a in range(4) for b in range(a+1 if t in ('row','column','adjacent','diagonal') else 0,4) if a!=b and check(target,(t,a,b))]
            R.shuffle(clues)
            for cs in itertools.combinations(clues,n):
                if [s for s in cand if all(check(s,c) for c in cs)]!=[target]: continue
                removal=[sum(all(check(s,c) for c in cs if c!=d) for s in cand) for d in cs]
                if min(removal)<2:continue
                if n>1 and len(set(c[0] for c in cs))<2: continue
                # Every creature should have multiple habitat-compatible positions after tallies alone.
                if min(len({s[i] for s in cand}) for i in range(4))<2:continue
                out.append(dict(title=['Rain Barrel','Window Garden','Twilight Courtyard'][k],grid=g,rows=rows,cols=cols,clues=cs,solution=target,base=len(cand),removal=removal,pool=len(all_s)))
                break
            else:continue
            break
        else:raise ValueError('search exhausted')
    return out
if __name__=='__main__':
    out=run(); pathlib.Path(__file__).with_name('cards.json').write_text(json.dumps(out,indent=2)+'\n')
    print(json.dumps(out))
