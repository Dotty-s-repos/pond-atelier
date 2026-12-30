"""Original indexed 16×16 creature sprites with editable GPT Paint role layers."""
from pathlib import Path
import json, hashlib
from gpt_paint import Canvas
from PIL import Image, ImageDraw
P=Path(__file__).parent
N=16
ROLES=dict(o="Outline",b="Body",s="Secondary",a="Accent",l="Light",e="Eye / dark details")
CREATURES=[
 {"id":"rillcap","name":"Rillcap","habitat":"Shallow steps beside the rain barrel","bio":"A tiny frog with a cap shaped like a ripple. It keeps one drop balanced on its forehead until someone remembers to water the plants.","normal":{"o":"#273d46","b":"#7ab57c","s":"#a7ce96","a":"#e5b760","l":"#f5e6c1","e":"#21363f"},"shiny":{"o":"#4a3858","b":"#a793ca","s":"#cfb9e4","a":"#61c5b3","l":"#fae7b9","e":"#382b50"}},
 {"id":"cupwinkle","name":"Cupwinkle","habitat":"A dry teacup on a windowsill","bio":"Its spiral shell is shaped like a teacup with a handle. It walks around looking for exactly one leaf of mint, then promptly goes to sleep.","normal":{"o":"#38414b","b":"#e4b16f","s":"#ab6d51","a":"#5c9c9b","l":"#f7e2bb","e":"#29363e"},"shiny":{"o":"#2e4359","b":"#89b7d6","s":"#5878aa","a":"#e7b86b","l":"#f4e2b9","e":"#2b3f55"}},
 {"id":"wickflutter","name":"Wickflutter","habitat":"Near the lamp in the potting shed","bio":"It folds its wings like paper lantern doors. When the lamp goes out, it carries a little spot of reflected light to the next shelf.","normal":{"o":"#3c3d55","b":"#c8a882","s":"#85698d","a":"#efc16a","l":"#f7edd4","e":"#352e44"},"shiny":{"o":"#263f56","b":"#80aca7","s":"#496f98","a":"#f0a5b5","l":"#fbe8b6","e":"#2b3a57"}},
 {"id":"siltseed","name":"Siltseed","habitat":"At the edge of the smallest pond","bio":"A seedling with little clay boots. It waters itself by walking through puddles and keeps a shiny stone between its leaves.","normal":{"o":"#39483e","b":"#8eaa68","s":"#b68a62","a":"#79c4bc","l":"#dce9af","e":"#334238"},"shiny":{"o":"#4f364a","b":"#d6a0a2","s":"#9874ad","a":"#99cf9b","l":"#f6dabc","e":"#483146"}}
]
def blank():return [['.']*N for _ in range(N)]
def ell(g,cx,cy,rx,ry,r):
 for y in range(N):
  for x in range(N):
   if ((x-cx)/rx)**2+((y-cy)/ry)**2<=1:g[y][x]=r
def rect(g,x0,y0,x1,y1,r):
 for y in range(y0,y1+1):
  for x in range(x0,x1+1):g[y][x]=r
def points(g,coords,r):
 for x,y in coords:g[y][x]=r
def border(g):
 old=[r[:] for r in g]
 for y in range(N):
  for x in range(N):
   if old[y][x]!='.':continue
   if any(0<=x+dx<N and 0<=y+dy<N and old[y+dy][x+dx]!='.' for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]):g[y][x]='o'
 return g
def rillcap():
 g=blank();ell(g,7.5,10,5.2,3.8,'b');ell(g,7.5,8.6,5.5,3.3,'b')
 ell(g,4.1,5.6,2.45,2.6,'s');ell(g,10.9,5.6,2.45,2.6,'s');ell(g,7.5,12,3.5,2,'s')
 ell(g,3.2,13,2,1.2,'b');ell(g,11.8,13,2,1.2,'b')
 points(g,[(4,5),(5,5),(10,5),(11,5)],'l');points(g,[(5,6),(10,6),(6,9),(7,10),(8,10),(9,9)],'e')
 points(g,[(7,2),(8,2),(7,3),(8,3),(7,4)],'a');points(g,[(3,9),(12,9)],'a');return border(g)
def cupwinkle():
 g=blank();ell(g,7.5,12,5.9,1.4,'b');ell(g,11.8,10.1,2.2,3.2,'b')
 ell(g,5.6,8.7,4.1,4,'s');rect(g,3,5,8,6,'a');rect(g,3,7,8,7,'s')
 points(g,[(5,8),(6,8),(7,9),(7,10),(6,11),(5,11),(4,10),(4,9),(5,9),(5,10)],'a')
 points(g,[(9,7),(10,7),(11,8),(11,9),(10,10),(9,10)],'a')
 points(g,[(11,5),(11,6),(12,7),(13,4),(13,5),(13,6),(13,7)],'b');points(g,[(11,4),(13,3)],'e')
 points(g,[(12,9),(13,10)],'e');points(g,[(3,6),(4,6),(6,12)],'l');return border(g)
def wickflutter():
 g=blank();ell(g,4.2,7,3.1,4.1,'s');ell(g,10.8,7,3.1,4.1,'s');ell(g,4.8,10.5,2.5,2.7,'b');ell(g,10.2,10.5,2.5,2.7,'b')
 ell(g,7.5,8,1.9,4.4,'b');ell(g,7.5,5.1,2.05,2.25,'b')
 points(g,[(6,2),(5,1),(9,2),(10,1)],'b');points(g,[(6,5),(9,5)],'e')
 points(g,[(3,6),(4,6),(4,7),(11,6),(12,6),(11,7)],'a');points(g,[(3,9),(4,10),(12,9),(11,10),(7,9),(8,9)],'l')
 points(g,[(7,12),(8,12)],'a');return border(g)
def siltseed():
 g=blank();ell(g,7.5,10,4.2,3.7,'b');ell(g,5.3,13,1.8,1.3,'s');ell(g,9.7,13,1.8,1.3,'s')
 ell(g,5.2,4.4,3.1,2.4,'b');ell(g,10.1,4.4,3.1,2.4,'b');points(g,[(7,5),(8,5),(7,6),(8,6),(7,7),(8,7)],'b')
 points(g,[(7,2),(8,2),(7,3),(8,3),(7,4),(8,4)],'a');points(g,[(4,4),(5,4),(10,4),(11,4),(6,7),(9,7)],'l')
 points(g,[(6,9),(9,9),(7,11),(8,11)],'e');points(g,[(4,11),(11,11)],'a');return border(g)
def rgba(hexstr):return tuple(bytes.fromhex(hexstr[1:]))+(255,)
def main():
 sheet=Image.new("RGB",(4*128,2*150),"#eee6ce")
 for j,(d,fn) in enumerate(zip(CREATURES,[rillcap,cupwinkle,wickflutter,siltseed])):
  grid=fn();d['grid']=[''.join(row) for row in grid];d['description']={"rillcap":"Round frog with broad eyes and a balanced drop","cupwinkle":"Snail with spiral teacup shell and two eye stalks","wickflutter":"Symmetrical lantern moth with antennae and patterned wings","siltseed":"Round seed with two spreading leaves and stubby clay boots"}[d["id"]]
  assert all(len(row)==16 for row in d['grid']) and set(''.join(d['grid']))==set(ROLES)|{'.'}
  for i,variant in enumerate(["normal","shiny"]):
   c=Canvas(N,N,"#0000");c.set_quality(1);pal=d[variant]
   for k,role in ROLES.items():
    c.add_layer(role)
    for y,r in enumerate(grid):
     for x,v in enumerate(r):
      if v==k:c.pixel(x,y,pal[k])
   source=P/f'{d["id"]}-{variant}.gpaint';png=source.with_suffix('.png');c.save(source);c.export(png)
   expected=bytes(v for row in grid for k in row for v in (rgba(pal[k]) if k!='.' else (0,0,0,0)))
   assert Canvas.load(source).render()==expected
   assert Image.open(png).convert('RGBA').tobytes()==expected
   d[variant+'RGBA']=hashlib.sha256(expected).hexdigest()
   im=Image.open(png).convert('RGBA').resize((112,112),Image.Resampling.NEAREST)
   sheet.paste(im,(j*128+8,i*150+6),im)
   ImageDraw.Draw(sheet).text((j*128+7,i*150+120),d["name"]+" "+variant,fill="#273d46")
 sheet.save(P/'contact.png')
 (P/'sprites.json').write_text(json.dumps({"roles":ROLES,"creatures":CREATURES},indent=2)+"\n")
 print("Eight native projects reloaded; exact indexed RGBA for all 2048 pixels")
if __name__=="__main__":main()
