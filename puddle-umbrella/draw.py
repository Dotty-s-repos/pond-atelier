"""Original layered illustrations for The Puddle Umbrella."""
from pathlib import Path
from PIL import Image
from gpt_paint import Canvas
import hashlib,json,math
D=Path(__file__).parent;W,H=640,380
INK='#263f45';PAPER='#fff0cf';GREEN='#8eb383';PALE='#cbdaa1';WATER='#639fad';UMB='#df826d';DARK='#47717f'
def line(c,pts,color=INK,width=3):c.stroke(pts,color,width=width)
def oval(c,box,fill,outline=INK,width=2):c.ellipse(box,fill,outline=outline,width=width)
def frog(c,x,y,look=1,sit=False):
 oval(c,(x-38,y+36,x+38,y+52),'#8e9978',None)
 if not sit:
  for dx in (-17,17):
   line(c,[(x+dx,y+18),(x+dx,y+43)],INK,10);line(c,[(x+dx,y+18),(x+dx,y+43)],GREEN,6)
   oval(c,(x+dx-13,y+39,x+dx+13,y+48),GREEN)
 else:
  oval(c,(x-41,y+23,x-6,y+47),GREEN);oval(c,(x+6,y+23,x+41,y+47),GREEN)
 oval(c,(x-29,y-15,x+29,y+34),GREEN)
 oval(c,(x-43,y-39,x+43,y+11),GREEN)
 for dx in (-23,23):
  oval(c,(x+dx-16,y-53,x+dx+16,y-25),PALE)
  oval(c,(x+dx-10,y-48,x+dx+10,y-29),PAPER,None)
  oval(c,(x+dx+look*3-4,y-43,x+dx+look*3+4,y-32),INK,None)
 line(c,[(x-12,y-6),(x,y),(x+12,y-6)],INK,2)
 for k in (-1,1):oval(c,(x+k*28-6,y-11,x+k*28+6,y-5),'#db9e77',None)
 if not sit:
  line(c,[(x+look*23,y+17),(x+look*47,y+2),(x+look*62,y+1)],INK,11)
  line(c,[(x+look*23,y+17),(x+look*47,y+2),(x+look*62,y+1)],GREEN,7)
 else:line(c,[(x-18,y+13),(x-9,y+24),(x+8,y+24)],INK,3)
def puddle(c,x,y,w,h,wet=True):
 if wet:
  oval(c,(x-w,y-h,x+w,y+h),'#557e88','#567d86',2)
  oval(c,(x-w+5,y-h+4,x+w-4,y+h-3),WATER,None)
  for dx,dy,l in [(-w*.6,-h*.3,w*.7),(w*.05,h*.35,w*.6)]:
   line(c,[(x+dx,y+dy),(x+dx+l,y+dy)],'#b1d9d7',3)
 else:
  oval(c,(x-w,y-h,x+w,y+h),'#a5a483','#a19d7a',2)
  line(c,[(x-w*.4,y-1),(x-w*.1,y+3),(x+w*.14,y)],'#919275',1)
def umbrella(c,x,y,open=True):
 # Stand center touches the ground, canopy above a single puddle.
 if open:
  line(c,[(x,y),(x,y-160)],INK,7);line(c,[(x,y),(x,y-160)],'#b68658',4)
  pts=[(x-117,y-108),(x-104,y-141),(x-77,y-164),(x-40,y-180),(x,y-184),(x+40,y-180),(x+77,y-164),(x+104,y-141),(x+117,y-108),
       (x+78,y-116),(x+39,y-108),(x,y-116),(x-39,y-108),(x-78,y-116)]
  c.polygon(pts,UMB,outline=INK,width=3)
  for dx in (-78,-39,39,78):line(c,[(x,y-183),(x+dx*.45,y-153),(x+dx,y-112)],'#ad554f',2)
  oval(c,(x-5,y-190,x+5,y-180),INK,None)
 else:
  line(c,[(x,y),(x-48,y-103)],INK,7);line(c,[(x,y),(x-48,y-103)],'#b68658',4)
  c.polygon([(x-49,y-108),(x-69,y-71),(x-33,y-54)],UMB,outline=INK,width=3)
  line(c,[(x-56,y-82),(x-42,y-61)],'#ad554f',3)
def beetle(c,x,y):
 oval(c,(x-8,y-7,x+8,y+4),'#e5aa5b',INK,1)
 oval(c,(x+5,y-4,x+13,y+3),'#5b6d5f',INK,1)
 for dx in (-5,0,5):
  line(c,[(x+dx,y+2),(x+dx-3,y+7)],INK,1)
 line(c,[(x+8,y-4),(x+13,y-10)],INK,1)
def dragonfly(c,x,y):
 for d in (-1,1):
  oval(c,(x-26,y+d*10-6,x+3,y+d*10+6),'#c1dbce','#659a9c',1)
  oval(c,(x+1,y+d*10-5,x+23,y+d*10+5),'#c1dbce','#659a9c',1)
 line(c,[(x-11,y),(x+23,y)],'#427d80',4);oval(c,(x+19,y-5,x+29,y+5),'#e4a85c',INK,1)
def art(i):
 c=Canvas(W,H,'#d7e0c8');c.set_quality(1)
 c.add_layer('Sky and weather')
 c.gradient((0,0),(0,245),('#abc6cf','#e6e2c3') if i<2 else ('#b4ddd5','#fff0c6'))
 if i>=2:
  oval(c,(488,25,555,92),'#f2ca75',None)
  for a in range(0,360,45):
   t=math.radians(a);line(c,[(521+39*math.cos(t),59+39*math.sin(t)),(521+51*math.cos(t),59+51*math.sin(t))],'#dfa968',2)
 else:
  for x,y in [(55,48),(200,66),(440,45)]:
   for dx,dy in [(-34,5),(0,-8),(35,6)]:oval(c,(x+dx-35,y+dy-21,x+dx+37,y+dy+21),'#8da8b3',None)
 c.add_layer('Garden and path')
 for x in range(-40,670,47):oval(c,(x,183-(x%4)*4,x+85,260),'#7f9c79',None)
 c.rectangle((0,251,W,H),'#c7bd93')
 for x in range(0,680,80):line(c,[(x,251),(x-40,H)],'#b5aa84',1)
 for x,y in [(28,270),(579,259),(90,338),(610,365)]:
  for dx in (-10,0,10):line(c,[(x,y),(x+dx,y-15)],'#758e6c',2)
 c.add_layer('Three puddles')
 puddle(c,114,291,73,18,i<2);puddle(c,348,313,100 if i<2 else 75,24 if i<2 else 19,True);puddle(c,535,283,49,13,i<2)
 c.add_layer('Frog and umbrella')
 if i==0:frog(c,232,226,1);umbrella(c,302,239,False)
 if i==1:umbrella(c,348,311,True);frog(c,166,233,1)
 if i==2:
  oval(c,(233,286,463,340),'#a2b5a0',None)
  puddle(c,348,313,75,19,True)
  umbrella(c,348,311,True);frog(c,245,246,1,True)
 if i==3:
  oval(c,(233,286,463,340),'#a2b5a0',None)
  puddle(c,348,313,75,19,True)
  umbrella(c,348,311,True);frog(c,245,246,1,True)
 c.add_layer('Little visitors and moving air')
 if i<2:
  for x in range(15,640,28):
   for y in range(105+(x*7%39),285,58):
    if i==1 and 230<x<466 and y>126:continue
    if (i==0 and 179<x<323 and 175<y<282) or (i==1 and 115<x<218 and 176<y<290):continue
    line(c,[(x,y),(x-9,y+19)],'#7496ad',2)
 if i==3:
  dragonfly(c,392,251)
  for x,y in [(442,330),(457,344),(418,346)]:beetle(c,x,y)
  line(c,[(494,337),(494,278)],INK,5);c.rectangle((463,260,526,289),PAPER,outline=INK,width=2);c.text(471,268,'POND',INK,scale=2)
 return c
PAGES=[
 ('Just after the shower','The three puddles glimmered in the garden path. Moss brought an umbrella.','MOSS: Not for me.','A green frog holds a folded coral umbrella on a rain-soaked path with three puddles.'),
 ('The smallest roof','Moss opened it over the middle puddle and planted its handle in the path.','MOSS: You can stay a little longer.','A large open coral umbrella shelters the middle blue puddle; the frog stands to the left, where rain is still falling.'),
 ('A long sunny afternoon','The two small puddles were gone. Under the umbrella there was still a small patch of blue.','MOSS: Good.','Sun shines above two dry oval marks. A smaller blue pool remains beneath the umbrella and a sitting frog looks toward it.'),
 ('A very small pond','A dragonfly came first. Then three beetles arrived. Moss put up a sign.','POND — open while wet.','The same shaded puddle now has a hovering dragonfly, three little beetles and a wooden POND sign. Moss sits nearby.')]
if __name__=='__main__':
 sheet=Image.new('RGB',(W*2,H*2));rows=[]
 for i,(title,story,dialogue,alt) in enumerate(PAGES):
  c=art(i);stem=f'panel-{i+1}';c.save(D/(stem+'.gpaint'));c.export(D/(stem+'.png'))
  img=Image.open(D/(stem+'.png')).convert('RGBA');pix=img.tobytes();assert Canvas.load(D/(stem+'.gpaint')).render()==c.render()==pix
  sheet.paste(img.convert('RGB'),(i%2*W,i//2*H));rows.append(dict(title=title,story=story,dialogue=dialogue,alt=alt,file=stem+'.png',project=stem+'.gpaint',layers=[l['name'] for l in c.layers],rgba=hashlib.sha256(pix).hexdigest()))
 sheet.save(D/'contact.png');(D/'pages.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n')
