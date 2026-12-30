"""Verify decoded native and APNG cels, timing, layer separation and stills."""
from pathlib import Path
from hashlib import sha256
from PIL import Image
from gpt_paint import Canvas
import json
D=Path(__file__).parent
data=json.loads((D/'frames.json').read_text())
c=Canvas.load(D/'night-signal.gpaint')
a=Image.open(D/'night-signal.apng')
assert a.n_frames==len(c.frames)==16 and a.info['loop']==0
assert tuple(data['size'])==a.size==(480,300)
hashes=set()
for f in data['frames']:
    i=f['frame'];a.seek(i)
    rgba=c.frame_image(i)
    hashes.add(sha256(rgba).hexdigest())
    assert sha256(rgba).hexdigest()==f['rgba']
    assert Image.open(D/f['image']).convert('RGBA').tobytes()==rgba==a.convert('RGBA').tobytes()
    assert c.frames[i]['duration']==f['duration']==a.info['duration']
    o=c.open_frame(i)
    assert [l['name'] for l in o.layers]==f['layers']
    assert len(o.layers)>=10
    # Turning off the three beam layers changes only that sandwich, leaving other layers intact.
    changed=0
    for l in o.layers:
        if l['name'].startswith('Beam '):
            l['visible']=False;changed+=1
    assert changed==3
    without=o.render()
    visible=sum(without[k:k+4]!=rgba[k:k+4] for k in range(0,len(rgba),4))
    if i not in (4,12): assert visible>500, (i,visible)
    else: assert visible<500, (i,visible)  # end-on projection reduced to a narrow glint
    if i==0:
        assert rgba[4*(52*480+70)+3]==255
assert len(hashes)==16
assert sum(f['duration'] for f in data['frames'])==data['total_ms']==2080
sheet=Image.open(D/'poses.png').convert('RGBA')
assert sheet.size==(1920,1200)
for i in range(16):
    x=i%4*480;y=i//4*300
    assert sheet.crop((x,y,x+480,y+300)).tobytes()==c.frame_image(i)
print('16 exact decoded cels, 16 distinct, 2.080 seconds, all layers reopen, all contact-sheet tiles exact')
