"""Original silent 12-cel animation, rendered in GPT Paint. No audio."""
from pathlib import Path
import hashlib,json,math
from gpt_paint import Canvas
from PIL import Image
D=Path(__file__).parent;W,H=320,220
INK='#30474a';WALL='#e3cda7';WOOD='#b78154';DARK='#77563f';PAPER='#f6eacf';TEAL='#4a9aa0';BLUE='#37818c';FROG='#92b078';CREAM='#e9e3b2'
# snail x; frog gaze; body bob; brush tip x/y; caption; duration
POSES=[
(172,0,0,138,115,'The frog is painting a landscape.',500),
(174,0,-1,146,108,'Something is moving on the edge of the paper.',240),
(181,0,-1,147,108,'A snail peers around the easel.',180),
(193,1,-1,147,108,'It starts across the painting.',170),
(207,1,0,143,113,'A little blue trail follows.',160),
(221,1,2,136,122,'The trail grows.',160),
(235,1,2,129,130,'The frog stops its own brush.',180),
(248,1,0,122,133,'The snail reaches the far shore.',180),
(257,1,-2,120,134,'There is a lake in the painting now.',220),
(266,1,-3,119,135,'The snail looks back.',240),
(269,0,-1,117,132,'Two artists, one painting.',320),
(269,1,0,117,132,'Two artists, one painting.',730)
]
def scene(p):
 sx,gaze,bob,bx,by,cap,dur=p
 c=Canvas(W,H,WALL);c.set_quality(1)
 c.add_layer('Studio wall and morning light')
 c.gradient((0,0),(0,220),('#e9d9b7','#d1ac87'))
 c.polygon([(22,20),(98,20),(183,178),(110,178)],'#eadbb7')
 c.rectangle((16,16,89,82),'#a36e4c',outline=INK,width=2)
 c.rectangle((21,21,84,77),'#91b9b4')
 c.polygon([(21,62),(38,41),(53,61),(71,35),(84,54),(84,77),(21,77)],'#587e78')
 c.ellipse((64,27,78,41),'#fff0be')
 c.stroke([(54,20),(54,78)],'#f4e9ce',width=3);c.stroke([(21,50),(84,50)],'#f4e9ce',width=3)
 c.add_layer('Studio floor and stool')
 c.rectangle((0,178,320,220),'#b98059')
 for y in [189,209]:c.stroke([(0,y),(320,y)],'#a16e52',width=1)
 for x in [32,119,240]:c.stroke([(x,178),(x-15,220)],'#a16e52',width=1)
 c.ellipse((49,194,145,207),'#946c53')
 c.polygon([(66,166),(72,166),(62,202),(56,202)],DARK,outline=INK)
 c.polygon([(110,166),(116,166),(129,201),(123,201)],DARK,outline=INK)
 c.ellipse((60,153,121,174),WOOD,outline=INK,width=2)
 c.add_layer('Easel frame')
 c.ellipse((160,197,303,210),'#946c53')
 c.polygon([(215,30),(222,30),(201,202),(193,202)],DARK,outline=INK)
 c.polygon([(220,60),(228,60),(286,201),(276,201)],WOOD,outline=INK)
 c.polygon([(217,49),(223,49),(158,201),(151,201)],WOOD,outline=INK)
 c.rectangle((155,142,288,151),WOOD,outline=INK,width=2)
 c.ellipse((215,28,227,40),WOOD,outline=INK)
 c.add_layer('Painting paper and ochre hills')
 c.rectangle((155,44,285,143),'#8d714d',outline=INK,width=2)
 c.rectangle((160,48,280,137),PAPER,outline='#c3ab81')
 c.rectangle((163,51,277,134),'#f6eace')
 c.polygon([(163,107),(186,73),(200,89),(217,66),(237,84),(249,70),(277,96),(277,134),(163,134)],'#d3a267')
 c.polygon([(163,115),(187,89),(206,107),(230,91),(246,108),(277,83),(277,134),(163,134)],'#a18367')
 c.polygon([(163,115),(183,108),(202,116),(228,104),(249,114),(277,101),(277,134),(163,134)],'#baab83')
 c.ellipse((244,56,259,71),'#e8b76a')
 c.add_layer('Blue trail becoming the pond')
 if sx>177:
  end=min(277,sx-2)
  pts=[(166,118),(182,114),(196,117),(213,112),(228,116),(244,110),(261,114),(277,111)]
  trail=[pts[0]]
  for a,b in zip(pts,pts[1:]):
   if end>=b[0]:trail.append(b)
   elif end>a[0]:
    t=(end-a[0])/(b[0]-a[0]);trail.append((end,a[1]+(b[1]-a[1])*t));break
  if len(trail)>1:
   c.stroke(trail,BLUE,width=9)
   c.stroke([(x,y-2) for x,y in trail],TEAL,width=5)
   c.stroke([(x,y+1) for x,y in trail],'#7db4a8',width=2)
  if end>208:c.stroke([(183,125),(202,124),(min(end,216),125)],'#82b4a6',width=2)
  if end>251:c.stroke([(220,124),(238,124),(min(end,260),122)],'#d6d6ae',width=2)
 c.add_layer('Frog painter body')
 c.ellipse((70,143,90,162),'#607e68',outline=INK,width=2)
 c.ellipse((94,144,113,162),'#607e68',outline=INK,width=2)
 c.ellipse((67,107+bob,119,156),FROG,outline=INK,width=2)
 c.polygon([(77,119+bob),(107,119+bob),(112,151),(73,151)],'#c69b5e',outline=INK,width=1)
 c.rectangle((86,137,100,145),'#e1bf82',outline='#876b4c')
 c.stroke([(80,122+bob),(84,116+bob)],'#80674f',width=2);c.stroke([(105,122+bob),(101,116+bob)],'#80674f',width=2)
 c.add_layer('Frog head and eye movement')
 c.ellipse((61,85+bob,121,122+bob),FROG,outline=INK,width=2)
 for x in [75,105]:
  c.ellipse((x-12,74+bob,x+12,97+bob),'#b5c995',outline=INK,width=2)
  c.ellipse((x-7,78+bob,x+7,93+bob),'#f7e7bb')
  px=x+3*gaze;c.ellipse((px-3,82+bob,px+3,91+bob),INK)
 c.ellipse((65,107+bob,75,112+bob),'#ce9f87');c.ellipse((106,107+bob,116,112+bob),'#ce9f87')
 c.stroke([(85,110+bob),(92,114+bob),(100,110+bob)],INK,width=1)
 c.add_layer('Arm holding brush')
 hx,hy=bx-13,by+14
 c.stroke([(108,128+bob),(117,136+bob),(hx,hy)],INK,width=10)
 c.stroke([(108,128+bob),(117,136+bob),(hx,hy)],'#73946d',width=6)
 c.ellipse((hx-6,hy-5,hx+6,hy+5),'#b5c995',outline=INK)
 c.stroke([(hx-5,hy+5),(bx-4,by+4)],'#735643',width=3)
 c.polygon([(bx-5,by+5),(bx-1,by+6),(bx+3,by-1),(bx,by-4)],'#bf955b',outline=INK,width=1)
 c.add_layer('Tiny snail collaborator')
 # Vertical bob on the paper, shell and eye stalks; no copied sprite.
 y=112+round(2*math.sin((sx-172)/13))
 direction=-1 if sx>=266 else 1
 c.ellipse((sx-7,y+5,sx+11,y+9),'#d4b475',outline=INK,width=1)
 c.ellipse((sx-7,y-4,sx+5,y+8),'#d88a59',outline=INK,width=1)
 c.stroke([(sx-2,y+3),(sx+1,y+1),(sx-1,y-1),(sx-4,y+1),(sx-3,y+4)],'#986448',width=1)
 hx=sx+(8 if direction==1 else -8)
 c.ellipse((hx-4,y+0,hx+4,y+8),'#dabd7b',outline=INK)
 for ox in [-2,2]:
  tx=hx+ox+direction*2;c.stroke([(hx+ox,y+2),(tx,y-5)],INK,width=1);c.ellipse((tx-1,y-6,tx+1,y-4),INK)
 c.add_layer('Paint cups and paper scraps')
 c.ellipse((15,183,46,192),'#946c53')
 c.polygon([(20,162),(43,162),(40,187),(24,187)],'#6a9891',outline=INK,width=2)
 c.ellipse((20,158,43,166),'#a9c4ae',outline=INK)
 c.stroke([(26,158),(22,136)],DARK,width=2);c.stroke([(36,160),(43,135)],DARK,width=2)
 c.polygon([(270,185),(301,180),(304,199),(273,202)],'#efe1b8',outline='#987c5e')
 c.stroke([(278,191),(294,189)],'#4d999d',width=4)
 return c
def main():
 m=Canvas(W,H);m.set_quality(1);data=[]
 for i,p in enumerate(POSES):
  c=scene(p);m.layers=c.layers;m.active=c.active;m.add_frame(p[-1],capture=True)
  c.export(D/f'cel-{i:02}.png')
  data.append(dict(caption=p[-2],duration=p[-1],rgba=hashlib.sha256(c.render()).hexdigest()))
 m.layers=scene(POSES[0]).layers;m.active=0;m.set_loop(0);m.save(D/'snail-painter.gpaint');m.export_animation(D/'snail-painter.apng')
 reopened=Canvas.load(D/'snail-painter.gpaint')
 for i,r in enumerate(data):
  assert reopened.frames[i]['duration']==r['duration'] and hashlib.sha256(reopened.frame_image(i)).hexdigest()==r['rgba']
  assert reopened.open_frame(i).layers[-1]['name']=='Paint cups and paper scraps'
 sheet=Image.new('RGB',(W*4,H*3))
 for i in range(len(data)):sheet.paste(Image.open(D/f'cel-{i:02}.png').convert('RGB'),(i%4*W,i//4*H))
 sheet.save(D/'contact.png')
 (D/'cels.json').write_text(json.dumps(dict(width=W,height=H,cels=data,duration=sum(r['duration'] for r in data)),indent=2)+'\n')
 print(len(data),'editable native cels verified; total',sum(r['duration'] for r in data),'ms')
if __name__=='__main__':main()
