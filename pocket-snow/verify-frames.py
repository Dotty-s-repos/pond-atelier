"""Independent render of the recorded sprite translations, checking every pixel."""
from pathlib import Path
from PIL import Image,ImageDraw
import json,math
D=Path(__file__).resolve().parent
read=lambda n:Image.open(D/n).convert("RGBA")
base,mask,glass,still=map(read,["base.png","flakes.png","glass.png","pocket-snow.png"])
spec=json.loads((D/"snow.json").read_text());report=json.loads((D/"motion-report.json").read_text())
sprites=[]
for f in spec["flakes"]:
 x,y,r=f["x"],f["y"],f["radius"]
 sprites.append(mask.crop((x-r,y-r,x+r+1,y+r+1)))
# Verify sprite extraction is lossless, including transparent pixels in each crop.
reassembled=Image.new("RGBA",base.size)
for f,s in zip(spec["flakes"],sprites):
 reassembled.alpha_composite(s,(f["x"]-f["radius"],f["y"]-f["radius"]))
assert reassembled.tobytes()==mask.tobytes()
frames=report["frames"];checks=0;distinct=set();thumbs=[]
import hashlib
for n,points in enumerate(frames):
 assert len(points)==27
 layer=Image.new("RGBA",base.size)
 for i,((x,y),f,s) in enumerate(zip(points,spec["flakes"],sprites)):
  t=n/144;env=math.sin(math.pi*t)**2
  dx,dy=f["x"]-210,f["y"]-139
  # Independent polar-coordinate evaluation.
  initial=math.atan2(dy,dx);radius=math.hypot(dx,dy)*(1-.25*env)
  a=initial+env*(1.65*math.sin(2*math.pi*t)+1.15*math.sin(i*2.399963+t*3.1))
  expected=(math.floor(210+radius*math.cos(a)+.5),math.floor(139+radius*math.sin(a)+.5))
  assert (x,y)==expected,(n,i,x,y,expected)
  r=f["radius"];layer.alpha_composite(s,(x-r,y-r))
  for v in range(s.height):
   for u in range(s.width):
    if s.getpixel((u,v))[3]:
     assert math.hypot(x-r+u-210,y-r+v-139)<109
     checks+=1
 out=Image.alpha_composite(Image.alpha_composite(base,layer),glass)
 if n in (0,144):assert out.tobytes()==still.tobytes()
 distinct.add(hashlib.sha256(out.tobytes()).digest())
 if n in (0,24,48,72,96,120,144):thumbs.append((n,out))
assert len(distinct)>120
contact=Image.new("RGB",(420*3,354*3),"#192a38");d=ImageDraw.Draw(contact)
for i,(n,img) in enumerate(thumbs):
 x=(i%3)*420;y=i//3*354
 contact.paste(img,(x,y));d.text((x+10,y+332),f"{n/24:.1f}s",fill="#e2d1ac")
contact.save(D/"motion-contact.png")
print(len(frames),"rendered frames,",len(distinct),"distinct composites,",checks,"opaque sprite pixel checks; exact endpoints")
