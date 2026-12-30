"""Original still, two palettes of one geometry; native GPT Paint editable layers."""
from pathlib import Path
from PIL import Image,ImageChops
import math,random,json,hashlib
from gpt_paint import Canvas
D=Path(__file__).parent
W,H=640,400
PALETTES={
'dusk':dict(sky1='#546b8b',sky2='#e5b28d',cloud='#c9a1a1',far='#7d8b90',near='#526d74',ground1='#657a69',ground2='#313f3c',path1='#adb0a0',path2='#77776b',stone='#7d8890',edge='#525a65',cap='#a4a5a0',mortar='#606b73',iron='#35474b',ironlight='#748589',flag='#bc5c4f',flagstripe='#eaca91',flagshade='#944d4b',niche='#4c4e53',halo='#9d8065',glow='#f0be73',wax='#e9d6b1',lit='#efc17d',dark='#3c4d4c',grass='#5a7061'),
'night':dict(sky1='#182943',sky2='#425b70',cloud='#45576a',far='#344d59',near='#263e4a',ground1='#304b46',ground2='#182c30',path1='#596d70',path2='#35464b',stone='#425768',edge='#253747',cap='#71818b',mortar='#344b5c',iron='#1b2e36',ironlight='#576c78',flag='#803e49',flagstripe='#b99778',flagshade='#57313e',niche='#25313e',halo='#78624f',glow='#e4a552',wax='#f4d6a0',lit='#efba69',dark='#1c3037',grass='#405e56')}
def draw(mode):
 p=PALETTES[mode];c=Canvas(W,H,p['sky1']);c.set_quality(1)
 c.add_layer('Sky and distant land')
 c.gradient((0,0),(0,256),(p['sky1'],p['sky2']))
 for x,y,l in [(32,70,114),(426,63,130),(100,115,112),(474,132,100)]:
  c.polygon([(x,y),(x+l*.42,y-6),(x+l,y+3),(x+l*.32,y+8)],p['cloud'])
 c.polygon([(0,234),(0,188),(61,165),(145,199),(205,177),(293,212),(365,169),(425,184),(490,154),(556,180),(640,157),(640,250)],p['far'])
 c.polygon([(0,248),(0,217),(110,194),(205,220),(298,208),(391,229),(495,192),(640,228),(640,259)],p['near'])
 c.add_layer('Grass bank and path')
 c.rectangle((0,232,W,H),p['ground2'])
 for y in range(232,H,4):
  a=tuple(int(p['ground1'][i:i+2],16) for i in (1,3,5));b=tuple(int(p['ground2'][i:i+2],16) for i in (1,3,5));t=(y-232)/168
  col='#%02x%02x%02x'%tuple(round(i+(j-i)*t) for i,j in zip(a,b))
  c.rectangle((0,y,W,min(y+4,H)),col)
 c.polygon([(292,238),(348,238),(505,400),(125,400)],p['path2'])
 c.polygon([(302,238),(343,238),(460,400),(188,400)],p['path1'])
 for q in range(6):
  y=255+q*q*4;w=40+q*q*3
  c.stroke([(320-w,y),(320+w,y)],p['path2'],width=2)
 rng=random.Random(90)
 for i in range(62):
  x=rng.randrange(14,626);y=rng.randrange(254,H-7)
  if abs(x-320)<50+(y-238)*1.05:continue
  c.stroke([(x-3,y-4),(x,y),(x+2,y-6)],p['grass'],width=2)
 c.add_layer('Gate pillars and masonry')
 for x in (142,422):
  c.polygon([(x,157),(x+74,157),(x+80,329),(x-6,329)],p['edge'],outline=p['dark'],width=2)
  c.rectangle((x+1,156,x+64,318),p['stone'])
  for y in (185,217,249,281,313):
   c.stroke([(x+2,y),(x+63,y)],p['mortar'],width=2)
   c.stroke([(x+22+(y//32%2)*18,y-29),(x+22+(y//32%2)*18,y)],p['mortar'],width=2)
  c.polygon([(x-8,151),(x+72,151),(x+79,163),(x-11,163)],p['cap'],outline=p['edge'],width=2)
  c.rectangle((x-10,318,x+77,331),p['cap'],outline=p['edge'],width=2)
  c.rectangle((x-16,331,x+82,340),p['edge'],outline=p['dark'],width=2)
 # gate is two hinged leaves, meeting at latch; iron bars on sloping top
 c.add_layer('Wrought iron gate')
 for x in list(range(216,320,16))+list(range(336,422,16)):
  top=190-round(25*(1-abs(x-320)/110))
  c.stroke([(x,top),(x,296)],p['iron'],width=5)
  c.stroke([(x+1,top+2),(x+1,296)],p['ironlight'],width=1)
  c.polygon([(x-4,top+2),(x,top-7),(x+4,top+2)],p['iron'])
 for a,b in [(215,319),(321,423)]:
  c.stroke([(a,195),(b,183 if a==215 else 195)],p['iron'],width=7) if a==215 else c.stroke([(a,183),(b,195)],p['iron'],width=7)
  c.stroke([(a,295),(b,295)],p['iron'],width=8)
  c.stroke([(a,290),(b,290)],p['ironlight'],width=1)
  c.stroke([(a,234),(b,234)],p['iron'],width=6)
 c.ellipse((309,226,330,245),p['cap'],outline=p['iron'],width=3)
 c.ellipse((315,233,325,240),p['dark'])
 # Gate flag frayed into a fork intentionally.
 c.add_layer('Flag and staff')
 c.stroke([(462,151),(462,58)],p['dark'],width=7)
 c.stroke([(460,151),(460,58)],p['cap'],width=2)
 c.ellipse((454,48,470,64),p['cap'],outline=p['edge'],width=2)
 c.polygon([(465,65),(500,58),(528,69),(574,67),(557,88),(577,103),(526,104),(500,92),(465,99)],p['flag'],outline=p['dark'],width=2)
 c.polygon([(465,81),(500,74),(528,84),(563,82),(557,88),(565,92),(528,94),(500,84),(465,92)],p['flagstripe'])
 c.stroke([(500,59),(500,93)],p['flagshade'],width=2)
 c.stroke([(528,70),(528,104)],p['flagshade'],width=2)
 # Stone candle niche: candle is real subject, light spills along sill.
 c.add_layer('Candle alcove and pool of light')
 c.polygon([(152,215),(162,196),(177,186),(192,194),(204,213),(204,267),(152,267)],p['halo'])
 c.polygon([(157,225),(157,210),(164,198),(177,191),(190,198),(198,210),(198,262),(157,262)],p['niche'],outline=p['edge'],width=3)
 c.rectangle((153,260,202,269),p['lit'],outline=p['edge'],width=2)
 c.ellipse((163,253,193,262),p['glow'])
 c.rectangle((173,238,184,257),p['wax'],outline=p['edge'],width=1)
 c.ellipse((173,235,184,241),p['wax'])
 c.stroke([(178,237),(178,231)],p['dark'],width=2)
 c.polygon([(178,215),(183,226),(181,231),(176,233),(173,228),(175,223)],p['glow'])
 c.polygon([(178,220),(181,228),(178,231),(176,228)],'#fff3c1')
 c.stroke([(161,226),(161,248)],p['lit'],width=2)
 return c
def main():
 canvases=[draw(x) for x in PALETTES];out=[];rows=[]
 for mode,c in zip(PALETTES,canvases):
  c.save(D/(mode+'.gpaint'));c.export(D/(mode+'.png'))
  reopened=Canvas.load(D/(mode+'.gpaint'));pix=Image.open(D/(mode+'.png')).convert('RGBA')
  assert reopened.render()==c.render()==pix.tobytes()
  rows.append(pix)
  out.append(dict(mode=mode,png=mode+'.png',project=mode+'.gpaint',layers=[x['name'] for x in c.layers],rgba=hashlib.sha256(pix.tobytes()).hexdigest()))
 a,b=canvases;assert [x['name'] for x in a.layers]==[x['name'] for x in b.layers]
 # Every role has an identical alpha mask; only ink values differ.
 for x,y in zip(a.layers,b.layers):
  assert bytes(x['pixels'])[3::4]==bytes(y['pixels'])[3::4],x['name']
 delta=ImageChops.difference(rows[0].convert('RGB'),rows[1].convert('RGB'))
 changed=sum(1 for px in delta.getdata() if px!=(0,0,0))
 sheet=Image.new('RGB',(W*2,H))
 for i,im in enumerate(rows):sheet.paste(im.convert('RGB'),(i*W,0))
 sheet.save(D/'contact.png')
 (D/'art.json').write_text(json.dumps(dict(width=W,height=H,variants=out,changed=changed,all_layer_masks_equal=True),indent=2)+'\n')
 print(out,changed)
if __name__=='__main__':main()
