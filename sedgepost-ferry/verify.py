from pathlib import Path
from PIL import Image
from gpt_paint import Canvas
import numpy as np
import hashlib, json, base64, re
D=Path(__file__).parent
src=D.parent/'sedgepost'/'ferry-moss.gpaint'
if not src.exists():src=D.parent/'sedgepost-prepared'/'ferry-moss.gpaint'
s=Canvas.load(src); c=Canvas.load(D/'ferry-motion.gpaint'); d=json.loads((D/'poses.json').read_text());a=Image.open(D/'ferry-motion.apng')
html=(D/'study.html').read_text();embedded=json.loads(re.search(r'const DATA=(.*?);\n',html).group(1))
assert len(c.frames)==a.n_frames==len(d['poses'])==8
assert a.info['loop']==0
assert sum(p['even'] for p in d['poses'])==sum(p['stroke'] for p in d['poses'])==1440
matches=0; overlap=[]
for i,p in enumerate(d['poses']):
 a.seek(i);f=Image.open(D/p['image']).convert('RGBA');assert a.info['duration']==p['stroke'];assert a.convert('RGBA').tobytes()==f.tobytes()==c.frame_image(i);assert hashlib.sha256(f.tobytes()).hexdigest()==p['rgba']
 assert base64.b64decode(embedded['poses'][i]['src'].split(',')[1])==(D/p['image']).read_bytes()
 cf=c.open_frame(i)
 x,y=100+p['offset'][0],31+p['offset'][1]
 # Independently reconstruct expected translated layers using NumPy instead of Pillow placement.
 for j in range(2,6):
  z=np.zeros((440,640,4),np.uint8);src_arr=np.frombuffer(s.layers[j]['pixels'],np.uint8).reshape(360,440,4)
  z[y:y+360,x:x+440]=src_arr
  assert np.array_equal(z,np.frombuffer(cf.layers[j+2]['pixels'],np.uint8).reshape(440,640,4))
  matches+=640*440
 tail=np.frombuffer(cf.layers[3]['pixels'],np.uint8).reshape(440,640,4)[:,:,3]>0
 body=np.frombuffer(cf.layers[4]['pixels'],np.uint8).reshape(440,640,4)[:,:,3]>0
 overlap.append(int(np.sum(tail&body)));assert overlap[-1]>100
assert len(set(p['rgba'] for p in d['poses']))==8
print('APNG and native frames identical; independent translated-layer pixels:',matches,'paddle/body overlap:',overlap)
