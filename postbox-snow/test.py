from pathlib import Path
from PIL import Image
import hashlib,json,re,base64
p=Path(__file__).parent
d=json.loads((p/'cels.json').read_text())
a=Image.open(p/'postbox-snow.apng')
assert a.n_frames==12 and d['duration']==sum(c['duration'] for c in d['cels'])
for i,c in enumerate(d['cels']):
 a.seek(i); im=Image.open(p/f'cel-{i:02}.png').convert('RGBA')
 assert a.convert('RGBA').tobytes()==im.tobytes()
 assert a.info['duration']==c['duration']
 assert hashlib.sha256(im.tobytes()).hexdigest()==c['rgba']
page=(p/'watch.html').read_text()
embedded=re.findall(r'data:image/png;base64,([A-Za-z0-9+/=]+)',page)
assert len(embedded)==12
for i,e in enumerate(embedded):
 assert base64.b64decode(e)==(p/f'cel-{i:02}.png').read_bytes()
print('12 APNG frames, timings, RGBA hashes and exact embedded PNGs verified')
# Ensure every successive authored cel is visually distinct and the moon/upper sky hold still.
from PIL import ImageChops
frames=[Image.open(p/f'cel-{i:02}.png').convert('RGB') for i in range(12)]
for i in range(1,len(frames)):
 assert ImageChops.difference(frames[i-1],frames[i]).getbbox()
 assert frames[0].crop((0,0,300,38)).tobytes()==frames[i].crop((0,0,300,38)).tobytes()
print('All eleven successive frames differ; top 38 rows stable.')
