"""Three editable illustrations for an original silent winter story."""
from gpt_paint import Canvas
from pathlib import Path
from PIL import Image,ImageChops
import json
D=Path(__file__).resolve().parent
W,H=480,340
def drawing(mode):
 c=Canvas(W,H,"#263e50");c.set_quality(1)
 c.add_layer("Post office after dusk")
 c.gradient((0,0),(0,220),("#26394e","#644a47"))
 # Frosted three-panel window, receding roofs.
 c.rectangle((19,14,461,146),"#503b39",outline="#b19980",width=3)
 c.rectangle((27,23,453,137),"#375d78")
 c.gradient((0,0),(0,130),("#243d59","#698194"))
 # Keep surroundings in the frame after gradient.
 c.rectangle((0,0,480,17),"#354257");c.rectangle((0,17,20,145),"#3d4556");c.rectangle((460,17,479,145),"#3d4556")
 c.rectangle((20,17,460,23),"#b19980");c.rectangle((20,137,460,145),"#876f5b")
 c.ellipse((362,30,391,59),"#e3dcc6")
 for x,y,w in [(34,100,74),(109,85,88),(200,104,76),(279,94,97),(382,108,70)]:
  c.polygon([(x,y+8),(x+w//2,y-13),(x+w,y+8),(x+w,137),(x,137)],"#283e4f")
  c.stroke([(x,y+8),(x+w//2,y-13),(x+w,y+8)],"#c1d4d7",width=3)
  if x in (109,279):
   c.rectangle((x+21,y+13,x+36,y+26),"#eaca91")
   c.stroke([(x+28,y+13),(x+28,y+26)],"#8d755b",width=1)
 for x,y in [(49,45),(75,57),(136,34),(181,51),(232,42),(304,61),(330,35),(419,69)]:c.ellipse((x,y,x+2,y+2),"#bbcfd8")
 for x in (174,313):c.rectangle((x,23,x+5,137),"#8f7563")
 c.rectangle((16,145,464,154),"#bb9876")
 c.add_layer("Walnut counter")
 c.rectangle((0,164,W,H),"#9c6d50")
 c.select((0,164,W,H));c.gradient((0,164),(0,H),("#b38663","#5e3b39"));c.select()
 c.rectangle((0,164,W,171),"#e3b486")
 for x,y in [(8,187),(340,204),(20,301),(320,316),(8,329)]:
  c.stroke([(x,y),(x+128,y-4)],"#755042",width=2)
 c.add_layer("Postcard and address")
 c.polygon([(61,186),(392,178),(407,321),(70,330)],"#684644")
 c.rectangle((55,177,396,318),"#f4e3bb",outline="#826c57",width=2)
 c.rectangle((64,185,262,309),"#c2a585",outline="#9c7f63",width=1)
 c.rectangle((68,189,258,305),"#f8eccb")
 c.stroke([(270,186),(270,308)],"#a98f70",width=2)
 c.rectangle((348,186,384,221),"#75998b",outline="#55776c",width=1)
 c.ellipse((355,192,377,212),"#dbe3bc")
 c.ellipse((360,197,365,202),"#4b6965");c.ellipse((369,197,374,202),"#4b6965")
 c.stroke([(361,207),(366,209),(372,207)],"#4b6965",width=1)
 c.ellipse((327,203,362,232),"#00000000",outline="#a09b7d",width=1)
 for yy in (247,263,279,295):c.stroke([(281,yy),(383,yy)],"#baa17b",width=1)
 c.text(282,237,"TO PIP","#5d665a",1)
 c.text(280,253,"OTHER SIDE","#746856",1)
 c.text(280,269,"OF THE HILLS","#746856",1)
 c.add_layer("Red pencil")
 c.polygon([(414,189),(424,191),(409,306),(399,304)],"#af5260",outline="#683b44",width=1)
 c.stroke([(417,195),(404,303)],"#e68679",width=2)
 c.polygon([(399,304),(409,306),(400,318)],"#dec098")
 c.polygon([(400,311),(403,312),(400,318)],"#3b3c48")
 c.rectangle((415,185,426,192),"#d0aa84")
 c.add_layer("Picture inside the frame")
 if mode=="winter":
  c.rectangle((68,189,258,305),"#728fa5")
  c.rectangle((68,263,258,305),"#c8d9d9")
  c.polygon([(79,263),(120,219),(157,232),(165,263)],"#61747f")
  c.polygon([(87,246),(120,219),(157,232),(144,232),(122,228),(106,242)],"#dde6df")
  c.rectangle((84,247,139,282),"#515562")
  c.polygon([(77,247),(110,225),(147,247)],"#c7d6db",outline="#526777",width=2)
  c.rectangle((102,253,119,270),"#e7c67d",outline="#806f5f",width=2)
  c.stroke([(111,254),(111,269)],"#9c8e6f")
  for x,y,s in [(209,279,67),(235,288,39)]:
   c.rectangle((x-3,y-15,x+3,y),"#695753")
   for k in range(3):
    c.polygon([(x,y-s+k*12),(x-20,y-s+24+k*12),(x+20,y-s+24+k*12)],"#405c65")
    c.stroke([(x-20,y-s+24+k*12),(x,y-s+k*12),(x+15,y-s+20+k*12)],"#9ebdbb")
  c.stroke([(148,285),(190,285),(190,290),(148,290),(148,298)],"#7b6c63",width=3)
  c.stroke([(186,290),(186,298)],"#7b6c63",width=2)
  c.ellipse((150,294,162,301),"#7eaa79"); c.ellipse((152,292,156,296),"#7eaa79")
  for x,y in [(75,205),(96,211),(151,200),(179,243),(193,207),(241,204),(165,226),(221,222)]:
   c.ellipse((x,y,x+2,y+2),"#e6ebdf")
 elif mode=="summer":
  c.rectangle((68,189,258,305),"#d2ada8")
  c.ellipse((213,201,242,230),"#f6e2b0")
  c.polygon([(68,246),(104,219),(134,243),(173,221),(209,242),(258,227),(258,305),(68,305)],"#799b79")
  c.polygon([(68,256),(91,249),(119,254),(148,249),(179,256),(211,249),(258,253),(258,305),(68,305)],"#5b929b")
  for x,y in [(86,267),(136,286),(186,270),(224,295)]:
   c.ellipse((x-13,y-5,x+13,y+5),"#b8c997",outline="#507d70",width=1)
   c.polygon([(x,y),(x+12,y-3),(x+12,y+4)],"#5b929b")
  c.ellipse((131,272,138,286),"#f6dca0");c.ellipse((137,274,143,281),"#f6dca0")
  c.ellipse((127,274,135,281),"#f6dca0")
  c.stroke([(71,259),(86,259)],"#dce3c5");c.stroke([(213,265),(239,265)],"#c6d8bd")
 else:
  # Leave the page empty except for a tiny printed corner flourish.
  for x,y,dx,dy in [(76,198,1,1),(250,198,-1,1),(76,297,1,-1),(250,297,-1,-1)]:
   c.stroke([(x+dx*9,y),(x,y),(x,y+dy*9)],"#dbcba6")
 c.save(D/(mode+".gpaint"));c.export(D/(mode+".png"))
 r=Canvas.load(D/(mode+".gpaint"));r.export(D/"reload.png")
 assert (D/"reload.png").read_bytes()==(D/(mode+".png")).read_bytes()
 (D/"reload.png").unlink()
 return len(c.layers)
lens={m:drawing(m) for m in ("counter","winter","summer")}
ims=[Image.open(D/(m+".png")).convert("RGBA") for m in lens]
bboxes=[ImageChops.difference(ims[0].convert("RGB"),i.convert("RGB")).getbbox() for i in ims[1:]]
assert all(68<=l<r<=259 and 189<=t<b<=306 for l,t,r,b in bboxes),bboxes
sheet=Image.new("RGB",(W*3,H))
for i,img in enumerate(ims):sheet.paste(img,(W*i,0))
sheet.save(D/"contact.png")
print("all editable reopens exact",lens,"change bounds",bboxes)
