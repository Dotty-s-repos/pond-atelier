"""Independent string-based raster reference and reproducible fixtures."""
from pathlib import Path
import json,random
ROOT=Path(__file__).resolve().parent
glyphs={}
for line in (ROOT/'font-source.txt').read_text().splitlines():
    if not line or line.startswith('#'):continue
    a,*rows=line.split()
    k=' ' if a=='SPACE' else a
    assert k not in glyphs and len(rows)==7 and all(len(r)==5 and set(r)<=set('01') for r in rows)
    glyphs[k]=rows
keys="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789?!.,-:/+ "
assert set(glyphs)==set(keys)
font={'version':1,'glyphs':{k:glyphs[k] for k in keys}}
(ROOT/'font.json').write_text(json.dumps(font,indent=2)+'\n')
def render(text,gap,line_gap,align):
    lines=text.replace('\r\n','\n').replace('\r','\n').split('\n')
    mapped=[[c.upper() if 'a'<=c<='z' else c for c in line] for line in lines]
    widths=[len(line)*5+max(0,len(line)-1)*gap for line in mapped]
    width=max([1]+widths);rows=[];replacements=0
    for i,line in enumerate(mapped):
        if i:rows.extend(['0'*width]*line_gap)
        replacements+=sum(c not in glyphs for c in line)
        pad=width-widths[i]
        left=pad if align=='right' else pad//2 if align=='center' else 0
        for y in range(7):
            s=('0'*gap).join(glyphs.get(c,glyphs['?'])[y] for c in line)
            rows.append('0'*left+s+'0'*(pad-left))
    return dict(width=width,height=len(rows),rows=rows,replacements=replacements,widths=widths)
cases=[]
def add(t,g=1,l=2,a='left'):
    cases.append(dict(text=t,gap=g,lineGap=l,align=a,expected=render(t,g,l,a)))
for c in keys:
    add(c)
for t in ['','\n','A\nBB','A\r\nBC\r','frog!','FROG 🐸','é & @','A B  ','  A','A'*240,'\n'*11]:
    for align in ['left','center','right']:add(t,1,2,align)
rng=random.Random(2763)
for _ in range(256):
    t='\n'.join(''.join(rng.choice(keys+'abc🐸é@') for _ in range(rng.randrange(14))) for _ in range(rng.randrange(1,7)))
    add(t,rng.randrange(6),rng.randrange(6),rng.choice(['left','center','right']))
(ROOT/'fixtures.json').write_text(json.dumps(cases,ensure_ascii=False,separators=(',',':'))+'\n')
print('Glyphs:',len(glyphs),'fixtures:',len(cases))
