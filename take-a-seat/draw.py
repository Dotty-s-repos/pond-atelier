"""Four original layered GPT Paint illustrations for a wordless visual joke."""
from pathlib import Path
from PIL import Image
from gpt_paint import Canvas
import hashlib,json,math
D=Path(__file__).parent;W,H=600,360
INK='#264748';PAPER='#ffedcd';GREEN='#91bb79';LIME='#c7d8a0';WOOD='#b98158';DARK='#654b44';SHELL='#db9462'
def stroke(c,pts,col=INK,width=3):c.stroke(pts,col,width=width)
def chair(c,x,y):
 # Backrest, front and rear legs, seat viewed at a small angle. Anchor at floor.
 stroke(c,[(x+12,y-7),(x+12,y-116)],INK,10);stroke(c,[(x+12,y-7),(x+12,y-116)],WOOD,6)
 stroke(c,[(x+58,y-12),(x+58,y-116)],INK,10);stroke(c,[(x+58,y-12),(x+58,y-116)],WOOD,6)
 c.rectangle((x+6,y-117,x+65,y-81),WOOD,outline=INK,width=3)
 for yy in (-110,-92):stroke(c,[(x+15,y+yy),(x+55,y+yy)],'#e1ab76',2)
 c.polygon([(x+6,y-60),(x+65,y-60),(x+82,y-46),(x+22,y-46)],'#e2b37f',outline=INK,width=3)
 for xx in (24,79):stroke(c,[(x+xx,y-43),(x+xx,y)],INK,10);stroke(c,[(x+xx,y-43),(x+xx,y)],WOOD,6)
 c.polygon([(x+22,y-46),(x+82,y-46),(x+82,y-38),(x+22,y-38)],WOOD,outline=INK,width=2)
def snail(c,x,y,eyes='right'):
 # Shoe-shaped foot, head to right; shell is the passenger platform.
 c.ellipse((x-65,y-9,x+94,y+8),'#a39b77')
 c.ellipse((x-72,y-27,x+85,y+2),'#d3ca99',outline=INK,width=3)
 c.ellipse((x+40,y-55,x+96,y-7),'#d3ca99',outline=INK,width=3)
 c.ellipse((x-53,y-98,x+47,y-7),SHELL,outline=INK,width=3)
 pts=[]
 for i in range(90):
  t=i*math.pi*4/89;r=34*(1-i/90);pts.append((x-4+r*math.cos(t),y-53+r*math.sin(t)))
 stroke(c,pts,'#90604e',5)
 for dx,dy in ((65,-82),(84,-76)):
  stroke(c,[(x+dx-4,y-47),(x+dx,y+dy)],INK,6);stroke(c,[(x+dx-4,y-47),(x+dx,y+dy)],'#d3ca99',3)
  c.ellipse((x+dx-9,y+dy-9,x+dx+9,y+dy+9),PAPER,outline=INK,width=2)
  shift=2 if eyes=='right' else -2
  c.ellipse((x+dx-3+shift,y+dy-4,x+dx+3+shift,y+dy+4),INK)
 stroke(c,[(x+72,y-24),(x+79,y-20),(x+86,y-24)],INK,2)
def frog(c,x,y,mode):
 # y is hips, feet lower. For sitting, the legs project over chair front.
 if mode=='sit':
  c.ellipse((x-27,y+13,x+31,y+41),'#b87b59',outline=INK,width=2)
  for dx in (-12,15):
   stroke(c,[(x+dx,y+32),(x+dx+12,y+49),(x+dx+24,y+49)],GREEN,11)
  c.ellipse((x-33,y+42,x-3,y+52),GREEN,outline=INK,width=2);c.ellipse((x+21,y+42,x+49,y+52),GREEN,outline=INK,width=2)
 else:
  for dx in (-17,13):
   stroke(c,[(x+dx,y+35),(x+dx,y+58)],INK,10);stroke(c,[(x+dx,y+35),(x+dx,y+58)],GREEN,7)
   c.ellipse((x+dx-12,y+54,x+dx+14,y+65),GREEN,outline=INK,width=2)
  c.ellipse((x-30,y+2,x+30,y+52),'#b87b59',outline=INK,width=2)
 c.ellipse((x-46,y-44,x+46,y+12),GREEN,outline=INK,width=3)
 for dx in (-24,24):
  c.ellipse((x+dx-17,y-60,x+dx+17,y-28),LIME,outline=INK,width=2)
  c.ellipse((x+dx-10,y-55,x+dx+10,y-34),PAPER)
  look=3 if mode=='sit' else -3
  c.ellipse((x+dx-3+look,y-49,x+dx+4+look,y-38),INK)
 stroke(c,[(x-13,y-7),(x,y-(10 if mode=='surprise' else 2)),(x+13,y-7)],INK,2)
 c.ellipse((x-36,y-10,x-23,y-3),'#c6a277');c.ellipse((x+23,y-10,x+36,y-3),'#c6a277')
 if mode=='point':
  stroke(c,[(x-20,y+19),(x-44,y+29),(x-65,y+12)],INK,11);stroke(c,[(x-20,y+19),(x-44,y+29),(x-65,y+12)],GREEN,7);c.ellipse((x-72,y+6,x-60,y+18),GREEN,outline=INK,width=2);stroke(c,[(x-67,y+9),(x-80,y+3)],INK,3)
 elif mode=='surprise':
  for d in (-1,1):stroke(c,[(x+d*22,y+18),(x+d*50,y-4),(x+d*57,y-22)],INK,10);stroke(c,[(x+d*22,y+18),(x+d*50,y-4),(x+d*57,y-22)],GREEN,7)
 else:
  stroke(c,[(x-22,y+22),(x-8,y+34),(x+8,y+31)],INK,11);stroke(c,[(x-22,y+22),(x-8,y+34),(x+8,y+31)],GREEN,7)
def art(i):
 c=Canvas(W,H,'#ece5c3');c.set_quality(1)
 c.add_layer('Garden sky and path');c.gradient((0,0),(0,245),('#afd8d9','#f6e7c3'));c.rectangle((0,250,W,H),'#c5bc8e');c.rectangle((0,265,W,H),'#dbc79a')
 for x in range(0,650,75):stroke(c,[(x,265),(x-36,H)],'#bca77d',1)
 c.add_layer('Hedges and gate');
 for x in range(-20,640,43):c.ellipse((x,190+(x%3)*5,x+85,267),'#709b73',outline='#648a6f',width=1)
 c.rectangle((33,105,47,266),DARK,outline=INK,width=2);c.rectangle((117,105,131,266),DARK,outline=INK,width=2)
 c.rectangle((26,106,138,159),PAPER,outline=INK,width=3);c.text(40,117,'BUS',INK,scale=4);c.text(40,139,'STOP',INK,scale=3)
 c.add_layer('Shadows and chair');
 bx,by=[(242,281),(294,209),(347,209),(427,209)][i]
 c.ellipse((bx-12,268,bx+93,288),'#a39b77') if i==0 else None
 chair(c,bx,by)
 c.add_layer('Snail and frog');
 if i==0:snail(c,149,277);frog(c,420,218,'point')
 elif i==1:snail(c,332,283);frog(c,480,218,'surprise')
 elif i==2:snail(c,385,283);frog(c,381,136,'sit')
 else:snail(c,465,283);frog(c,461,136,'sit')
 c.add_layer('Motion and foreground');
 if i>=1:
  # Motion lines on road. The legs are occluded by the shell top.
  for x,y in ((bx-100,276),(bx-78,290),(bx-124,301)):stroke(c,[(x,y),(x+30,y)],'#a89575',3)
 if i==3:
  # Arrow-shaped forward route; not a text-dependent joke.
  c.polygon([(245,312),(290,312),(290,303),(309,321),(290,337),(290,328),(245,328)],'#b4a176',outline='#978965',width=1)
 return c
PAGES=[
 ('A seat at the stop','Moss saw a fellow traveller and pointed to the spare chair.','MOSS: Take a seat!','At a garden bus stop, a green frog points toward a wooden chair between him and a little orange-shelled snail.'),
 ('A very literal passenger','The snail took the chair.','MOSS: Oh.','The snail balances the entire wooden chair on its shell, while the frog raises both hands in surprise.'),
 ('No sense wasting a chair','Moss climbed aboard.','MOSS: Well, then.','The frog is seated on the wooden chair on top of the snail’s shell, with his feet dangling.'),
 ('The bus can wait','They set off at the snail’s customary speed.','MOSS: Next stop, the next stop.','The snail carries the frog sitting on the chair to the right of the bus stop, leaving the sign and the empty path behind.')]
if __name__=='__main__':
 rows=[];sheet=Image.new('RGB',(W*2,H*2))
 for i,(title,story,dialogue,alt) in enumerate(PAGES):
  c=art(i);stem=f'panel-{i+1}';c.save(D/(stem+'.gpaint'));c.export(D/(stem+'.png'))
  img=Image.open(D/(stem+'.png')).convert('RGBA');pix=img.tobytes();assert Canvas.load(D/(stem+'.gpaint')).render()==c.render()==pix
  sheet.paste(img.convert('RGB'),(i%2*W,i//2*H));rows.append(dict(title=title,story=story,dialogue=dialogue,alt=alt,file=stem+'.png',project=stem+'.gpaint',layers=[l['name'] for l in c.layers],rgba=hashlib.sha256(pix).hexdigest()))
 sheet.save(D/'contact.png');(D/'pages.json').write_text(json.dumps(rows,indent=2,ensure_ascii=False)+'\n')
