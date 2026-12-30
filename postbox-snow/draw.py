"""Original silent GPT Paint cel animation. Rebuild with GPT Paint on PYTHONPATH."""
from pathlib import Path
import hashlib,json,math
from gpt_paint import Canvas
from PIL import Image
D=Path(__file__).parent;W,H=300,200
INK='#273a4d';FROG='#87a77b';LIGHT='#b7cd91';SCARF='#b44e4c';SNOW='#e6e8dc';SHADOW='#b4c4c8'
# openness, hand x/y, body bob, gaze, flurry progress (-1 means none), caption, duration in ms
POSES=[
 (0,104,128,0,0,-1,'A letter for the little frog?',520),
 (.10,118,123,-1,1,-1,'The latch gives a little click.',200),
 (.30,131,122,-2,1,-1,'The old box opens.',180),
 (.65,144,123,-3,1,0,'Something white peeks out.',170),
 (1,151,127,-1,1,.14,'Not a letter!',150),
 (1,151,130,0,1,.30,'A whole handful of paper snow.',160),
 (1,140,122,-2,1,.48,'It catches the winter wind.',160),
 (1,121,111,-4,0,.66,'Pieces flutter over the scarf.',180),
 (1,116,110,-4,0,.80,'One star is staying.',180),
 (1,111,118,-2,-1,.93,'One star is staying.',210),
 (1,107,128,0,-1,1,'A small surprise in the mail.',300),
 (1,104,128,0,-1,1,'A small surprise in the mail.',780),
]
STARS=[(-18,-16,5,0),(5,-38,4,1),(23,-50,5,2),(-36,-24,4,3),(34,-22,3,4),(-10,-64,4,5),(45,-48,4,6),(-51,-40,3,7)]
def flake(c,x,y,r,turn,color='#fff6dc'):
 points=[]
 for i in range(12):
  a=turn+i*math.pi/6;j=r if i%2==0 else r*.36
  points.append((x+j*math.cos(a),y+j*math.sin(a)))
 c.polygon(points,color,outline='#9cb6b9')
def pine(c,x,y,s):
 c.rectangle((x-2,y-4,x+2,y+13),'#536c72')
 for q in (0,10,20):
  c.polygon([(x,y-32*s+q),(x-18*s,y-2*s+q),(x+18*s,y-2*s+q)],'#4f727c')
  c.polygon([(x,y-32*s+q),(x-18*s,y-2*s+q),(x-5*s,y-6*s+q),(x,y-13*s+q),(x+9*s,y-6*s+q),(x+18*s,y-2*s+q)],'#a9bdb9')
def scene(p):
 op,hx,hy,bob,gaze,t,cap,dur=p
 c=Canvas(W,H,'#9cb6b9');c.set_quality(1)
 c.add_layer('Snowy dusk sky');c.gradient((0,0),(0,138),('#496f84','#b9c8bd'))
 c.ellipse((224,14,262,52),'#e8d7a9');c.ellipse((236,13,263,44),'#5c8090')
 for x,y in [(29,20),(175,28),(83,39),(271,69),(115,12)]:c.ellipse((x-1,y-1,x+1,y+1),'#dce1c9')
 c.add_layer('Far hills and pines')
 c.polygon([(0,81),(41,57),(77,72),(123,48),(151,77),(197,58),(233,76),(271,55),(300,64),(300,142),(0,142)],'#819d9f')
 c.polygon([(0,93),(41,73),(64,81),(112,67),(161,87),(210,70),(255,83),(300,70),(300,150),(0,150)],'#aebec1')
 for x,y,s in [(15,110,.8),(34,108,1),(52,109,.75),(251,117,.9),(273,112,1.1),(294,116,.95)]:pine(c,x,y,s)
 c.add_layer('Snow field and footsteps')
 c.polygon([(0,122),(61,115),(111,126),(161,117),(225,129),(300,119),(300,200),(0,200)],SNOW)
 c.polygon([(0,159),(49,150),(125,163),(177,150),(235,160),(300,154),(300,200),(0,200)],'#d1ded9')
 for x,y,r in [(20,161,7),(40,155,6),(60,151,5),(82,147,4),(200,164,8),(220,169,4),(271,176,5)]:
  c.ellipse((x-r,y-2,x+r,y+2),SHADOW)
 c.stroke([(180,179),(225,183),(298,179)],'#acbfc1',width=1)
 c.add_layer('Mailbox post')
 c.ellipse((141,160,195,168),'#a5b9bb')
 c.rectangle((166,113,178,164),'#866f5e',outline=INK,width=1)
 c.rectangle((168,120,173,161),'#ae9170')
 c.polygon([(142,86),(184,77),(211,85),(212,119),(184,128),(142,127)],'#356b71',outline=INK,width=2)
 c.polygon([(184,77),(211,85),(212,119),(184,128)],'#28575f',outline=INK,width=1)
 c.polygon([(143,85),(155,74),(189,74),(211,84),(191,89),(143,88)],'#87b1ac',outline=INK,width=1)
 c.polygon([(143,84),(143,79),(155,72),(183,71),(197,75),(211,81),(212,84),(190,86),(166,81)],SNOW)
 c.rectangle((146,89,183,125),'#507f7e',outline=INK,width=2)
 c.add_layer('Mailbox open cavity')
 # front interior; the door hinges at the bottom.
 if op>0:
  c.rectangle((149,92,180,123),'#263f4c',outline='#a3b9ac')
  c.rectangle((152,116,178,123),'#7d9290')
  if t<.30:
   for i,(x,y) in enumerate([(160,110),(171,106),(166,116)]):flake(c,x,y,4+i%2,.2*i)
 c.add_layer('Hinged door and latch')
 top=89+int(36*op)
 protrude=int(16*op)
 c.polygon([(146-protrude,top),(183-protrude,top),(183,126),(146,126)],'#5c9590',outline=INK,width=1)
 c.stroke([(149-protrude,top+2),(180-protrude,top+2)],'#9ac0b5',width=2)
 if op<.80:
  c.ellipse((160-protrude,top+int((126-top)*.45),168-protrude,top+int((126-top)*.45)+4),'#d5b178',outline=INK)
  if op<.12:c.stroke([(154,99),(175,99)],'#294b53',width=2)
 c.add_layer('Frog wool coat')
 c.ellipse((59,141,110,150),'#a1b8ba')
 c.ellipse((62,133,81,147),'#527d70',outline=INK,width=2);c.ellipse((89,133,111,147),'#527d70',outline=INK,width=2)
 c.ellipse((69,107+bob,104,143),FROG,outline=INK,width=2)
 c.ellipse((76,117+bob,99,137),LIGHT)
 c.add_layer('Frog scarf and head')
 c.ellipse((63,88+bob,111,115+bob),FROG,outline=INK,width=2)
 for x in (74,99):
  c.ellipse((x-10,79+bob,x+10,96+bob),LIGHT,outline=INK,width=2)
  c.ellipse((x-6,82+bob,x+6,93+bob),'#f3e7c9')
  px=x+gaze*2;c.ellipse((px-2,84+bob,px+3,92+bob),INK)
 c.ellipse((69,102+bob,77,105+bob),'#ce9a91');c.ellipse((98,102+bob,106,105+bob),'#ce9a91')
 c.stroke([(81,106+bob),(87,109+bob),(94,106+bob)],INK,width=1)
 c.polygon([(67,109+bob),(108,109+bob),(104,118+bob),(68,118+bob)],SCARF,outline=INK)
 c.polygon([(73,116+bob),(81,117+bob),(79,141),(67,138)],SCARF,outline=INK)
 for dy in [119,125,131]:c.stroke([(70,dy+bob),(78,dy+bob)],'#d89a78',width=2)
 c.add_layer('Frog mitten and sleeve')
 c.stroke([(102,121+bob),(114,126+bob),(hx,hy)],INK,width=8)
 c.stroke([(102,121+bob),(114,126+bob),(hx,hy)],'#618b7a',width=5)
 c.ellipse((hx-5,hy-4,hx+5,hy+4),LIGHT,outline=INK)
 c.add_layer('Paper stars')
 if t>=0:
  for i,(dx,dy,r,turn) in enumerate(STARS):
   k=min(1,t*1.1);x=166+dx*k+(4*math.sin(k*math.pi*2+turn)*k);y=108+dy*k+18*k*k
   if i==3:continue
   if t>=.93 and i in (0,2,6): continue
   flake(c,x,y,max(1,r*k+.5),turn+k*3)
  # One distinct paper star travels continuously from the box to the scarf.
  u=min(1,t/.8);sx=166-91*u;sy=108+(20+bob)*u-44*math.sin(math.pi*u)
  flake(c,sx,sy,2+3*min(1,u*4),.2+2*math.sin(math.pi*u),'#fff3ce')
 c.add_layer('Quiet snow glints')
 for x,y in [(10,134),(40,184),(127,177),(223,141),(260,166),(288,188)]:c.stroke([(x,y),(x+7,y)],'#f5f2dc',width=1)
 return c
def main():
 m=Canvas(W,H);m.set_quality(1);data=[]
 for i,p in enumerate(POSES):
  c=scene(p);m.layers=c.layers;m.active=c.active;m.add_frame(p[-1],capture=True)
  c.export(D/f'cel-{i:02}.png')
  data.append(dict(caption=p[-2],duration=p[-1],rgba=hashlib.sha256(c.render()).hexdigest()))
 m.layers=scene(POSES[0]).layers;m.active=0;m.set_loop(0);m.save(D/'postbox-snow.gpaint');m.export_animation(D/'postbox-snow.apng')
 reopened=Canvas.load(D/'postbox-snow.gpaint')
 for i,r in enumerate(data):
  assert reopened.frames[i]['duration']==r['duration'] and hashlib.sha256(reopened.frame_image(i)).hexdigest()==r['rgba']
  assert reopened.open_frame(i).layers[-1]['name']=='Quiet snow glints'
 sheet=Image.new('RGB',(W*4,H*3))
 for i in range(len(data)):sheet.paste(Image.open(D/f'cel-{i:02}.png').convert('RGB'),(i%4*W,i//4*H))
 sheet.save(D/'contact.png')
 (D/'cels.json').write_text(json.dumps(dict(width=W,height=H,cels=data,duration=sum(r['duration'] for r in data)),indent=2)+'\n')
 print(len(data),'editable native cels verified; total',sum(r['duration'] for r in data),'ms')
if __name__=='__main__':main()
