"""Independent vectorized alpha-set and embedded overlay verification."""
from PIL import Image
from pathlib import Path
import numpy as np, json, re, base64, io, itertools, hashlib
d=json.loads(re.search(r'const DATA=(.*?);</script>',Path('view.html').read_text(),re.S)[1])
def img(uri):return Image.open(io.BytesIO(base64.b64decode(uri.split(',',1)[1]))).convert('RGBA')
m={};count=0
for c in d['cards']:
    a=Image.open(c['png']).convert('RGBA')
    assert a.tobytes()==img(c['src']).tobytes()
    mask=np.array(a)[:,:,3]
    assert hashlib.sha256(mask.tobytes()).hexdigest()==c['alphaHash']
    assert np.any(mask==0) and np.any(mask==255)
    assert np.array_equal(mask,np.array(img(d['masks'][c['form']]))[:,:,3])
    if c['form'] in m:assert np.array_equal(mask,m[c['form']])
    else:m[c['form']]=mask
for k,x in d['diff'].items():
    a,b=k.split('-');a=m[a]>0;b=m[b]>0
    x1=a&~b;x2=b&~a;s=a&b
    assert [int(t.sum()) for t in (x1,x2,s)]==[x['onlyA'],x['onlyB'],x['shared']]
    p=np.array(img(x['src']))
    for mask,v in [(x1,[217,129,98,255]),(x2,[113,137,188,255]),(s,[69,102,92,255]),(~(a|b),[0,0,0,0])]:
        assert np.all(p[mask]==v)
    count+=p.shape[0]*p.shape[1]
for a,b in itertools.combinations(m,2):assert not np.array_equal(m[a]>0,m[b]>0)
print('Verified 6 exact color images, 3 equal-alpha palette pairs and',count,'overlay pixels')
