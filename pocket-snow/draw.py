"""Pocket Snow: original layered GPT Paint winter postcard."""
from pathlib import Path
import json, random, math, hashlib
from gpt_paint import Canvas
from PIL import Image
D=Path(__file__).resolve().parent
W,H=420,328
G=(210,139,111)
c=Canvas(W,H,"#192a38")
c.set_quality(1)
c.add_layer("Warm room")
c.gradient((0,0),(0,270),("#202c3e","#5b4140"))
# Window, night sky, distant windows.
c.rectangle((15,15,116,160),"#382d35",outline="#936d58",width=3)
c.rectangle((23,23,108,152),"#263d54")
c.ellipse((65,33,89,57),"#e7dbb2")
c.ellipse((72,29,92,51),"#263d54")
for x,y in [(31,32),(49,43),(99,29),(30,72),(52,61),(93,81)]:
 c.rectangle((x,y,x+2,y+2),"#afcad0")
for x,y,w in [(23,103,26),(46,91,27),(74,108,34)]:
 c.polygon([(x,y+11),(x+w//2,y),(x+w,y+11),(x+w,152),(x,152)],"#182b3e")
 for xx in range(x+5,x+w-3,10):c.rectangle((xx,y+16,xx+3,y+22),"#b18866")
c.stroke([(65,24),(65,148)],"#876653",width=4)
c.stroke([(23,88),(108,88)],"#876653",width=4)
c.rectangle((12,151,119,162),"#85634e")
# Wall details on right
c.rectangle((330,42,398,132),"#5e4b45",outline="#92755a",width=2)
c.rectangle((337,49,391,124),"#d0b28b")
c.polygon([(342,115),(350,91),(361,99),(373,66),(386,115)],"#537976")
c.ellipse((343,57,356,70),"#e6d4a1")
c.rectangle((320,160,410,164),"#9f7860")
c.add_layer("Desk")
c.rectangle((0,246,W,H),"#8d5d45")
c.rectangle((0,246,W,251),"#d1a47a")
c.select((0,252,W,H));c.gradient((0,258),(0,327),("#97674d","#523d3a"));c.select()
for x,y in [(17,265),(307,269),(83,302),(340,318)]:c.stroke([(x,y),(x+65,y-2)],"#653f39",width=1)
c.ellipse((89,270,335,307),"#4c3234")
c.add_layer("Loose paper and ribbon")
c.polygon([(7,267),(69,257),(83,288),(21,300)],"#d4b992",outline="#775342",width=1)
c.stroke([(24,273),(65,266)],"#ac8b68",width=1)
c.stroke([(27,280),(62,274)],"#ac8b68",width=1)
c.stroke([(31,287),(53,282)],"#ac8b68",width=1)
c.polygon([(344,253),(401,257),(394,279),(337,277)],"#d3b98d",outline="#765445",width=1)
c.stroke([(345,263),(393,268)],"#ac7962",width=2)
c.stroke([(354,255),(348,277)],"#ac7962",width=2)
c.add_layer("Brass and walnut pedestal")
c.ellipse((114,227,306,258),"#b77b52",outline="#513d3b",width=2)
c.polygon([(132,241),(288,241),(306,284),(114,284)],"#755047",outline="#4b3435",width=2)
c.ellipse((112,268,308,302),"#6b4640",outline="#4b3435",width=2)
c.rectangle((115,273,305,285),"#7b5041")
c.ellipse((124,274,296,295),"#8a5b49")
c.stroke([(134,250),(285,250)],"#c59868",width=3)
c.rectangle((162,262,258,283),"#b58756",outline="#503b37",width=1)
c.rectangle((166,265,254,280),"#d7b37b")
c.text(178,270,"POCKET SNOW","#5d453b",1)
for xx in (169,250):c.ellipse((xx-1,271,xx+2,274),"#9d754d")
c.add_layer("Glass and winter sky")
c.ellipse((96,25,324,253),"#a2b9bd",outline="#263846",width=3)
c.ellipse((100,29,320,249),"#31526a")
# Cloud bands and hills with vertices strictly inside globe.
c.polygon([(111,91),(134,66),(164,57),(192,62),(215,54),(250,59),(284,81),(309,116),(308,162),(112,162)],"#466d80")
c.ellipse((240,53,266,79),"#eedba9")
c.polygon([(103,141),(133,114),(151,129),(177,98),(199,131),(225,110),(253,138),(282,108),(315,145),(305,183),(117,184)],"#7b9a9f")
c.polygon([(141,124),(151,129),(177,98),(196,127),(178,117),(169,126),(161,116)],"#d2e0da")
c.polygon([(259,131),(282,108),(303,133),(283,123),(275,129),(272,122)],"#d8e1da")
c.add_layer("Snowbanks and miniature evergreens")
# snowbanks kept inside circle; silhouette follows lower sphere
c.polygon([(103,153),(136,157),(171,147),(196,154),(228,148),(259,158),(292,149),(317,155),(310,180),(296,205),(275,225),(247,240),(211,247),(175,241),(143,228),(120,205),(108,180)],"#c3d8d5")
c.polygon([(108,177),(144,178),(171,170),(209,175),(248,170),(284,177),(308,183),(292,209),(270,230),(245,241),(211,247),(175,241),(143,227),(122,205)],"#dbe4d7")
c.polygon([(129,204),(152,196),(185,198),(215,186),(251,199),(283,195),(291,208),(270,230),(245,241),(211,247),(175,241),(143,227)],"#eef0dd")
def tree(x,y,s):
 c.rectangle((x-2,y-4,x+2,y+3),"#73574c")
 for k in (0,1,2):
  top=y-s+(k*s//5);bot=y-s//2+(k*s//5);wid=s//5+k*3
  c.polygon([(x,top),(x-wid,bot),(x+wid,bot)],"#355f62",outline="#294e55",width=1)
  c.polygon([(x,top),(x-wid//2,top+(bot-top)//2),(x+wid//2,top+(bot-top)//2)],"#dce8d9")
for x,y,s in [(132,169,33),(155,178,49),(279,174,44),(298,177,28)]:tree(x,y,s)
c.add_layer("Tiny lantern at the path")
c.ellipse((254,205,280,211),"#a0b7ae")
c.stroke([(266,207),(266,163)],"#6a5650",width=3)
c.ellipse((264,201,268,206),"#a07f5b")
c.rectangle((258,151,274,170),"#8d654d",outline="#523d40",width=2)
c.rectangle((261,154,271,167),"#f4d88a")
c.polygon([(254,152),(266,143),(278,152)],"#b58b59",outline="#5b4841",width=1)
c.stroke([(266,153),(266,167)],"#b38756",width=1)
c.add_layer("Frog in a raspberry scarf")
c.ellipse((162,216,249,229),"#a8bcb0")
c.ellipse((166,205,193,222),"#538775",outline="#385b58",width=2)
c.ellipse((219,205,246,222),"#538775",outline="#385b58",width=2)
c.ellipse((177,170,235,224),"#659b72",outline="#395f56",width=2)
c.ellipse((189,183,226,219),"#b9cc91")
c.ellipse((173,145,237,193),"#76a977",outline="#3d695c",width=2)
c.ellipse((178,132,200,159),"#80b680",outline="#3d695c",width=2)
c.ellipse((212,132,234,159),"#80b680",outline="#3d695c",width=2)
for x in (189,223):
 c.ellipse((x-7,137,x+7,152),"#ede6bf")
 c.ellipse((x-2,139,x+5,150),"#253b46")
 c.rectangle((x,140,x+2,142),"#fff5d7")
c.stroke([(191,169),(199,174),(208,175),(218,169)],"#375d53",width=2)
for x in (184,226):c.ellipse((x-4,163,x+5,168),"#d7ac9a")
c.ellipse((172,189,186,208),"#85b783",outline="#42695b",width=1)
c.ellipse((226,190,241,209),"#85b783",outline="#42695b",width=1)
c.polygon([(176,178),(192,184),(218,184),(235,177),(234,193),(218,198),(195,196),(178,191)],"#ac5263",outline="#713f55",width=2)
c.polygon([(218,191),(230,190),(237,213),(222,215)],"#b95b68",outline="#713f55",width=1)
c.stroke([(222,210),(234,207)],"#f3bf91",width=2)
c.stroke([(180,185),(194,190),(218,191),(232,185)],"#df9a87",width=2)
c.add_layer("Quiet settled flakes")
# Spots only in the upper air or on the snow, not across the face.
flakes=[(123,114,1),(131,83,1),(146,71,2),(156,100,1),(167,86,1),(182,45,2),(206,60,1),(217,87,2),(242,101,1),(246,45,1),(279,91,2),(292,118,1),(304,148,1),(120,156,1),(253,132,1),(161,138,1),(262,117,1),(127,191,2),(151,213,2),(165,224,1),(197,233,2),(237,231,1),(258,218,2),(287,198,1),(275,188,1),(145,188,1),(305,170,1)]
for x,y,r in flakes:
 assert math.hypot(x-210,y-139)+r+2 < 109
 c.ellipse((x-r,y-r,x+r+1,y+r+1),"#f1f2d9")
base_layers=len(c.layers)-1
c.add_layer("Reflected window in glass")
# reflections only along the sides, do not cover frog's face.
c.stroke([(118,98),(126,77),(138,60),(154,47),(174,38)],"#e6f0e2a5",width=5)
c.stroke([(116,111),(114,128),(114,142)],"#e6f0e280",width=3)
c.stroke([(297,174),(291,194),(280,210)],"#e6f0e278",width=3)
c.ellipse((159,46,167,54),"#eaf6dfbb")
c.add_layer("Brass rim highlight")
c.stroke([(133,242),(155,249),(185,253),(210,254),(235,253),(265,249),(286,242)],"#b7b9a1",width=3)
c.stroke([(144,248),(165,253),(188,256),(210,257),(235,256),(255,253),(277,248)],"#d1ad77",width=2)
c.save(D/"pocket-snow.gpaint")
c.export(D/"pocket-snow.png")
loaded=Canvas.load(D/"pocket-snow.gpaint")
loaded.export(D/"reloaded.png")
assert (D/"reloaded.png").read_bytes()==(D/"pocket-snow.png").read_bytes()
(D/"reloaded.png").unlink()
# Base and rim overlays to make an editable interactive globe next shift.
# Temporarily hide moving flakes and the two top layers; no source project mutation.
print("layers",len(loaded.layers))
print("flake idx",base_layers, loaded.layers[base_layers].keys())
for i,layer in enumerate(loaded.layers):layer["visible"]=i<base_layers
loaded.export(D/"base.png")
for i,layer in enumerate(loaded.layers):layer["visible"]=i==base_layers
loaded.export(D/"flakes.png")
for i,layer in enumerate(loaded.layers):layer["visible"]=i>base_layers
loaded.export(D/"glass.png")
for layer in loaded.layers:layer["visible"]=True
assert loaded.render()==c.render()
rgba=lambda p:Image.open(D/p).convert("RGBA")
a=rgba("base.png");f=rgba("flakes.png");g=rgba("glass.png")
assert a.getchannel("A").getextrema()==(255,255)
mask=f.getchannel("A")
lit=0
for y in range(H):
 for x in range(W):
  if mask.getpixel((x,y)):
   lit+=1
   assert math.hypot(x-210,y-139)<109
assert lit>0
for x,y,r in flakes:assert mask.getpixel((x,y))==255
combined=Image.alpha_composite(Image.alpha_composite(a,f),g)
ref=rgba("pocket-snow.png")
err=max(abs(x-y) for x,y in zip(combined.tobytes(),ref.tobytes()))
assert err<=1,err
spec={"size":[W,H],"globe":{"center":[210,139],"radius":109},"flakes":[{"x":x,"y":y,"radius":r} for x,y,r in flakes],"flakePixels":lit,"maxIndependentCompositeChannelError":err,"layerNames":[l["name"] for l in loaded.layers]}
(D/"snow.json").write_text(json.dumps(spec,indent=2)+"\n")
print(len(flakes),"flake centers verified;",lit,"opaque flake pixels; independent composite max channel delta",err)
