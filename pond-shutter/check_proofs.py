"""Independent proof: map rectangle coverage to every physical SVG pixel.
No JS model imports. Verify the strip matrix by striding a flattened per-column stack.
"""
from pathlib import Path
import json
import xml.etree.ElementTree as ET
from collections import Counter
from hashlib import sha256
from PIL import Image
D=Path(__file__).parent
a=json.loads((D/'art/frog.json').read_text())
w,h,n=a['width'],a['height'],len(a['frames'])
p={**a['palette'],'#':'#182a2d'}
raw=json.loads((D/'proofs/strip.json').read_text())
assert raw['n']==n
assert len(raw['rows'])==h
for y,j in enumerate(raw['rows']):
    assert len(j)==w*n
    for k in range(n):assert j[k::n]==a['frames'][k][y]
# Verify no two pictures are identical and the art really changes
assert len({tuple(f) for f in a['frames']})==n
print('Frame difference counts:',[sum(q!=r for aa,bb in zip(a['frames'][k],a['frames'][(k+1)%n]) for q,r in zip(aa,bb)) for k in range(n)])
cases={'composite':raw['rows']}
for k in range(n):
    cases[f'frame-{k}']=a['frames'][k]
    cases[f'phase-{k}']=[''.join(c if j%n==k else '#' for j,c in enumerate(r)) for r in raw['rows']]
count=0
imgs=[]
for name,expected in cases.items():
    # Use the SVG geometry directly; independent of the horizontal-run generator.
    ww=len(expected[0]); sx=12 if name.startswith('frame') else 3;sy=12
    root=ET.parse(D/f'proofs/{name}.svg').getroot()
    assert int(root.attrib['width'])==ww*sx and int(root.attrib['height'])==h*sy
    pixels=[None]*(ww*sx*h*sy)
    for el in root:
        assert el.tag.endswith('rect')
        x,y,rw,rh=(int(el.attrib[q]) for q in ['x','y','width','height'])
        assert 0<=x<x+rw<=ww*sx and 0<=y<y+rh<=h*sy
        for yy in range(y,y+rh):
            for xx in range(x,x+rw):
                i=yy*ww*sx+xx
                assert pixels[i] is None
                pixels[i]=el.attrib['fill']
    for yy in range(h*sy):
        for xx in range(ww*sx):
            assert pixels[yy*ww*sx+xx]==p[expected[yy//sy][xx//sx]]
            count+=1
    im=Image.new('RGB',(ww*sx,h*sy))
    im.putdata([tuple(bytes.fromhex(col[1:])) for col in pixels])
    if name.startswith('frame'):imgs.append(im)
# contact sheet for visual inspection
sheet=Image.new('RGB',(w*12*2,h*12*2))
for k,im in enumerate(imgs):sheet.paste(im,((k%2)*im.width,(k//2)*im.height))
sheet.save(D/'proofs/poses.png')
print(f'{count:,} individually covered SVG pixels match the independent reference.')
