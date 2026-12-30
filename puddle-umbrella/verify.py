from pathlib import Path
from PIL import Image,ImageChops
from gpt_paint import Canvas
import hashlib,json
p=Path(__file__).parent
rows=json.loads((p/'pages.json').read_text())
projects=[]
for r in rows:
    c=Canvas.load(p/r['project']); projects.append(c)
    pix=Image.open(p/r['file']).convert('RGBA').tobytes()
    assert c.render(backend='numpy')==pix
    assert hashlib.sha256(pix).hexdigest()==r['rgba']
    assert [x['name'] for x in c.layers]==r['layers']
a,b=projects[2:]
assert len(a.layers)==len(b.layers)==6
for x,y in zip(a.layers[:-1],b.layers[:-1]):
    assert x['pixels']==y['pixels']
b.layers[-1]['visible']=False
assert b.render(backend='numpy')==a.render(backend='numpy')
i=Image.open(p/'panel-3.png').convert('RGB');j=Image.open(p/'panel-4.png').convert('RGB')
diff=ImageChops.difference(i,j)
assert diff.getbbox()==(365,234,527,354)
assert sum(px!=(0,0,0) for px in diff.get_flattened_data())==4419
print('four independent reopened NumPy renders, five identical lower layers, reversible visitors-only change, 4,419 pixels')
