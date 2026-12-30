from pathlib import Path
from PIL import Image,ImageChops
import hashlib,json,re,base64
p=Path(__file__).parent
d=json.loads((p/'cels.json').read_text())
a=Image.open(p/'snail-painter.apng');assert a.n_frames==12 and d['duration']==sum(c['duration'] for c in d['cels'])
frames=[]
for i,c in enumerate(d['cels']):
 a.seek(i); im=Image.open(p/f'cel-{i:02}.png').convert('RGBA')
 assert a.convert('RGBA').tobytes()==im.tobytes()
 assert a.info['duration']==c['duration']
 assert hashlib.sha256(im.tobytes()).hexdigest()==c['rgba']
 frames.append(im.convert('RGB'))
page=(p/'watch.html').read_text()
embedded=re.findall(r'data:image/png;base64,([A-Za-z0-9+/=]+)',page)
assert len(embedded)==12
for i,e in enumerate(embedded):assert base64.b64decode(e)==(p/f'cel-{i:02}.png').read_bytes()
print('12 APNG frames, authored timings, RGBA hashes and exact embedded PNGs verified')
for i in range(1,len(frames)):
 assert ImageChops.difference(frames[i-1],frames[i]).getbbox()
 assert frames[0].crop((0,0,320,49)).tobytes()==frames[i].crop((0,0,320,49)).tobytes()
def pond(im):
 return sum(rgb in [(55,129,140),(74,154,160),(125,180,168)] for rgb in im.crop((163,100,278,134)).getdata())
counts=[pond(im) for im in frames]
assert counts[0]==0 and counts[-1]>200
assert all(a<=b for a,b in zip(counts[:10],counts[1:11]))
print('All successive cels differ, upper wall holds still, pond blue pixel counts:',counts)
