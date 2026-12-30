"""Eight original layered Ferry Sedgepost poses; reuses exact original painted body layers."""
from pathlib import Path
from PIL import Image
from gpt_paint import Canvas
import hashlib,json
D=Path(__file__).parent; W,H=640,440; SW,SH=440,360
SOURCE=D.parent/'sedgepost'/'ferry-moss.gpaint'
if not SOURCE.exists():SOURCE=D.parent/'sedgepost-prepared'/'ferry-moss.gpaint'
SOURCE_SHA='c360bf7dbedec7b3ae9540cba70ee2465fa829734707e5a35b4294938c011c31'
assert hashlib.sha256(SOURCE.read_bytes()).hexdigest()==SOURCE_SHA
src=Canvas.load(SOURCE)
# Paddle sweeps about the near-body root; body and all front layers share translation.
POSES=[
 ('Float',0,0,-12,0),
 ('Reach',-4,-4,-23,0),
 ('Catch',-5,-2,-31,1),
 ('Push',2,2,-9,2),
 ('Sweep',10,3,15,3),
 ('Trail',12,1,26,4),
 ('Recover',6,-3,12,5),
 ('Return',1,-2,-3,6)]
EVEN=[180]*8; STROKE=[300,220,90,75,75,105,245,330]
assert sum(EVEN)==sum(STROKE)==1440
def add_image(c,name,im,xy):
 c.add_layer(name); dest=Image.new('RGBA',(W,H));dest.paste(im,xy)
 c.layers[c.active]['pixels']=bytearray(dest.tobytes())
def make(i):
 name,dx,dy,angle,wake=POSES[i]; c=Canvas(W,H,'#152f3d');c.set_quality(2)
 c.add_layer('Mist, bank and reed bed')
 c.ellipse((440,23,523,106),'#b4c6ba');c.ellipse((454,20,535,98),'#152f3d')
 for x,y in [(15,33),(240,19),(394,72),(571,33),(608,107),(96,74)]:c.ellipse((x,y,x+3,y+3),'#97b4b1')
 c.polygon([(0,210),(61,189),(130,202),(208,182),(290,202),(395,180),(472,204),(552,184),(640,198),(640,280),(0,280)],'#284b51')
 c.rectangle((0,272,W,H),'#2c5660')
 for x,y,n in [(8,286,84),(108,299,106),(437,284,83),(524,314,99),(29,410,92),(380,399,134),(211,421,75)]:c.stroke([(x,y),(x+n,y)],'#426f72',width=3)
 for x,y,lean in [(12,315,9),(39,310,-8),(67,306,10),(568,296,-10),(600,305,11),(626,314,-6)]:
  c.stroke([(x,y),(x+lean,y-92)],'#44685f',width=6);c.ellipse((x+lean-6,y-97,x+lean+7,y-73),'#b39165',outline='#274c4e',width=2)
 c.add_layer('Quiet water shadow');c.ellipse((126+dx,329+dy,509+dx,372+dy),'#1a3d4a')
 c.ellipse((175+dx,332+dy,478+dx,360+dy),'#48777a')
 for j,l in enumerate(src.layers[1:]):
  im=Image.frombytes('RGBA',(SW,SH),bytes(l['pixels']))
  if j==0: im=im.rotate(angle,resample=Image.Resampling.BICUBIC,center=(177,231))
  add_image(c,l['name'],im,(100+dx,31+dy))
 c.add_layer('Water surface and paddle wake')
 # Wake trails the paddle, never anticipates the catch.
 for k in range(min(wake,3)):
  x=98+dx-8*k-6*wake; y=326+5*k
  c.stroke([(x,y),(x+26+5*k,y+4),(x+54+8*k,y)],'#93b7a9',width=3)
 for x,y,n in [(178+dx,347,54),(284+dx,350,84),(421+dx,350,56)]:
  c.stroke([(x,y),(x+n//2,y+3),(x+n,y)],'#a2c3b0',width=3)
 return c
def main():
 master=Canvas(W,H,'#0000');master.set_quality(2); data=[]
 for i,p in enumerate(POSES):
  c=make(i);master.layers=c.layers;master.active=c.active;master.add_frame(STROKE[i],capture=True)
  name=f'frame-{i:02d}.png';c.export(D/name)
  data.append(dict(name=p[0],image=name,offset=list(p[1:3]),angle=p[3],wake=p[4],even=EVEN[i],stroke=STROKE[i],rgba=hashlib.sha256(c.render()).hexdigest()))
 master.layers=make(0).layers;master.active=0;master.set_loop(0)
 master.save(D/'ferry-motion.gpaint');master.export_animation(D/'ferry-motion.apng');master.contact_sheet(D/'poses.png',columns=4)
 loaded=Canvas.load(D/'ferry-motion.gpaint')
 for i,p in enumerate(data):
  assert hashlib.sha256(loaded.frame_image(i)).hexdigest()==p['rgba']
  assert loaded.frames[i]['duration']==p['stroke']
  assert loaded.open_frame(i).layers[3]['name']=='Rear adaptation'
 (D/'poses.json').write_text(json.dumps({'size':[W,H],'total':1440,'source':SOURCE_SHA,'poses':data},indent=2)+'\n')
 print('8 native cels reopened exact')
if __name__=='__main__':main()
