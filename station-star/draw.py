"""Original layered GPT Paint illustrations, silent; source and exact reopens included."""
from pathlib import Path
from gpt_paint import Canvas
from PIL import Image, ImageChops
import math, json
D=Path(__file__).resolve().parent
W,H=520,360
def star(c,x,y,r,color,outline=None):
 pts=[]
 for k in range(10):
  a=-math.pi/2+k*math.pi/5;t=r if k%2==0 else r*.44
  pts.append((round(x+t*math.cos(a)),round(y+t*math.sin(a))))
 c.polygon(pts,color,outline=outline,width=1)
def frog(c,x,y):
 # x,y is feet baseline; small stationkeeper in coat and scarf
 c.ellipse((x-21,y-5,x+21,y+5),"#667f89")
 c.ellipse((x-16,y-9,x-1,y),"#54776f"); c.ellipse((x+1,y-9,x+16,y),"#54776f")
 c.polygon([(x-11,y-35),(x+12,y-35),(x+19,y-8),(x-17,y-8)],"#395d68",outline="#243e50",width=2)
 c.ellipse((x-19,y-55,x+19,y-30),"#88a86f",outline="#334c4c",width=2)
 c.ellipse((x-18,y-60,x-3,y-44),"#9abd7a",outline="#334c4c",width=2)
 c.ellipse((x+3,y-60,x+18,y-44),"#9abd7a",outline="#334c4c",width=2)
 for px in (x-10,x+10):
  c.ellipse((px-3,y-53,px+3,y-47),"#e8d9a5");c.ellipse((px-1,y-52,px+2,y-48),"#263d44")
 c.stroke([(x-7,y-39),(x,y-36),(x+7,y-39)],"#486758",width=2)
 c.rectangle((x-13,y-34,x+14,y-28),"#c87661")
 c.polygon([(x+4,y-29),(x+11,y-29),(x+11,y-14),(x+4,y-18)],"#b45853")
 for dy in (-23,-16):c.ellipse((x-2,y+dy,x+2,y+dy+4),"#daa864")
def owl(c,x,y):
 c.ellipse((x-16,y-4,x+17,y+4),"#667f89")
 c.ellipse((x-13,y-29,x+13,y-3),"#ae8870",outline="#544c53",width=2)
 c.polygon([(x-12,y-24),(x-15,y-43),(x-2,y-35),(x+9,y-42),(x+14,y-24)],"#ae8870",outline="#544c53",width=2)
 c.ellipse((x-11,y-34,x+11,y-17),"#d8bc91")
 for px in (x-5,x+5):
  c.ellipse((px-4,y-32,px+4,y-23),"#f0d99d");c.ellipse((px-1,y-30,px+2,y-26),"#293d47")
 c.polygon([(x-2,y-25),(x+2,y-25),(x,y-20)],"#d58e4d")
 c.ellipse((x-7,y-5,x-1,y),"#bd8d57");c.ellipse((x+1,y-5,x+7,y),"#bd8d57")
def plate(mode):
 c=Canvas(W,H,"#2d405d");c.set_quality(1)
 c.add_layer("Twilight and snow hills")
 c.gradient((0,0),(0,H),("#263850","#758c9b"))
 c.ellipse((422,24,458,60),"#e1e0c4")
 c.ellipse((433,18,463,48),"#2c3f56")
 for x,y,r in [(31,31,2),(73,45,1),(113,22,2),(197,31,1),(298,20,2),(367,43,1),(478,33,1),(499,63,2),(164,47,1)]:
  c.ellipse((x-r,y-r,x+r,y+r),"#d8ddd0")
 c.polygon([(0,137),(46,90),(107,125),(183,77),(242,131),(302,99),(383,140),(452,86),(520,131),(520,253),(0,253)],"#657d8d")
 c.polygon([(0,137),(46,90),(107,125),(183,77),(242,131),(229,124),(207,108),(181,92),(164,116),(148,107),(107,132),(73,113),(46,103),(15,139)],"#c0d0cd")
 for x,y,s in [(31,205,48),(68,190,58),(477,209,62),(500,211,38)]:
  c.rectangle((x-3,y-12,x+3,y),"#55565c")
  for shift in (0,17,33):
   c.polygon([(x,y-s+shift),(x-19,y-s+32+shift),(x+19,y-s+32+shift)],"#395d62")
   c.stroke([(x-18,y-s+30+shift),(x,y-s+shift),(x+17,y-s+29+shift)],"#a7c4c4",width=2)
 c.rectangle((0,205,520,H),"#b6ccd1")
 c.polygon([(0,232),(520,226),(520,H),(0,H)],"#d5dfdf")
 c.add_layer("Station and clock")
 # building body/platform perspective
 c.polygon([(99,126),(383,126),(422,143),(422,258),(383,274),(99,274)],"#6f625b",outline="#354a51",width=3)
 c.rectangle((95,125,383,270),"#8d6b55",outline="#4a5159",width=2)
 for y in range(141,270,17): c.stroke([(96,y),(381,y)],"#735b50")
 c.polygon([(74,128),(240,61),(405,128)],"#485461",outline="#303e52",width=3)
 c.polygon([(68,123),(240,54),(412,123),(403,129),(240,69),(78,135)],"#dbe5df")
 c.polygon([(240,54),(278,65),(435,135),(412,123)],"#9aafb6")
 c.rectangle((273,75,287,94),"#5e4b43");c.rectangle((266,70,292,79),"#bac8c6")
 c.ellipse((221,87,261,127),"#d4b886",outline="#4d4541",width=3)
 c.ellipse((226,92,256,122),"#f3e4bd")
 if mode==1:
  minute=(241,96);hour=(241,115)
 elif mode==2:
  minute=(241,118);hour=(239,115)
 else:
  minute=(241,96);hour=(237,114)
 c.stroke([(241,107),minute],"#5c5250",width=2);c.stroke([(241,107),hour],"#5c5250",width=2)
 c.rectangle((140,136,336,153),"#3a5257",outline="#c6ac7a",width=2)
 c.text(162,139,"FERN CROSSING","#f0d6a2",2)
 c.rectangle((90,265,391,273),"#dbc5a4")
 c.polygon([(85,273),(391,273),(421,295),(65,295)],"#777b79",outline="#586668",width=2)
 c.polygon([(65,295),(421,295),(411,302),(77,302)],"#596d70")
 c.add_layer("Waiting room window and open doorway")
 c.rectangle((122,166,230,238),"#493d3c",outline="#e0bd85",width=3)
 c.rectangle((129,173,223,231),"#695b54")
 c.select((129,173,224,232));c.gradient((129,173),(129,232),("#a06f4d","#6a5248") if mode==1 else ("#ffdb91","#b97857"));c.select()
 c.rectangle((172,173,179,231),"#58493e");c.rectangle((129,201,223,207),"#58493e")
 c.rectangle((118,238,234,242),"#d0aa76")
 c.rectangle((259,165,332,266),"#4a4646",outline="#cba97d",width=3)
 c.rectangle((266,172,325,266),"#273d49" if mode==1 else "#b9855b")
 c.rectangle((270,179,321,219),"#657f8a" if mode==1 else "#f0c982")
 c.rectangle((286,179,292,219),"#70594b")
 c.ellipse((314,231,319,236),"#deb66e")
 c.rectangle((339,171,373,200),"#e4d4a9",outline="#755f4b",width=1)
 c.text(343,175,"ROOM","#43585b",1);c.text(345,185,"OPEN","#43585b",1)
 c.add_layer("Rail, bench and snow reflections")
 # foreground railway distinct separate station signal
 c.stroke([(0,326),(520,315)],"#64767b",width=3)
 c.stroke([(0,345),(520,334)],"#64767b",width=3)
 for x in range(4,520,35):c.stroke([(x,325-x//45),(x+2,346-x//45)],"#879899",width=4)
 c.rectangle((457,202,462,264),"#364b51")
 c.rectangle((448,183,471,207),"#415258",outline="#263f50",width=2)
 c.ellipse((453,188,466,201),"#c7675d",outline="#643d49",width=1)
 # snow drift/footprints
 for x,y in [(9,310),(53,282),(85,311),(217,314),(243,303),(413,312),(466,290),(485,308)]:
  c.stroke([(x,y),(x+12,y-2)],"#c1d0d2",width=2)
 if mode>=2:
  c.polygon([(123,243),(228,243),(252,291),(102,291)],"#d8d1ad")
  c.stroke([(128,252),(218,252)],"#bfa987")
 c.rectangle((118,254,198,260),"#695953");c.rectangle((120,246,196,251),"#92755e")
 for x in (125,190):c.rectangle((x,251,x+4,272),"#5b5f5a")
 c.add_layer("The spare paper star")
 if mode==1:star(c,156,242,12,"#f0cb81","#a97856")
 else:
  # string plus luminous star (hung in front of window)
  c.stroke([(175,173),(175,185)],"#e9d1a2",width=1)
  star(c,175,201,17,"#fff1ab","#a8764b")
 c.add_layer("Nell and the visitor")
 if mode==1:frog(c,221,286)
 elif mode==2:frog(c,244,288)
 else:
  frog(c,240,288);owl(c,346,284)
  for x,y in [(405,306),(396,299),(385,301),(376,295),(366,294),(355,289)]:
   c.ellipse((x-3,y-1,x+3,y+2),"#91a6a9")
 c.add_layer("A few snowflakes")
 for x,y in [(57,154),(46,129),(76,204),(416,82),(435,167),(489,115),(54,227),(12,189),(384,66),(120,58),(448,249),(494,229),(208,49)]:
  c.ellipse((x,y,x+2,y+2),"#dfe8e2")
 name=f'plate-{mode}'
 c.save(D/(name+'.gpaint'));c.export(D/(name+'.png'))
 re=Canvas.load(D/(name+'.gpaint'));re.export(D/'reload.png')
 assert (D/'reload.png').read_bytes()==(D/(name+'.png')).read_bytes()
 (D/'reload.png').unlink()
 return len(c.layers)
counts=[plate(i) for i in (1,2,3)]
imgs=[Image.open(D/f'plate-{i}.png').convert('RGB') for i in (1,2,3)]
assert all(im.size==(W,H) for im in imgs)
sheet=Image.new('RGB',(W*3,H))
for i,m in enumerate(imgs):sheet.paste(m,(i*W,0))
sheet.save(D/'contact.png')
bounds=[ImageChops.difference(imgs[i],imgs[i+1]).getbbox() for i in range(2)]
assert all(bounds) and all(c==counts[0] for c in counts)
print('Exact native reopens',counts,'change bounds',bounds)
