"""Original layered GPT Paint character cutouts. No references or imported assets."""
from pathlib import Path
from PIL import Image, ImageChops
from gpt_paint import Canvas
import json, hashlib
D=Path(__file__).parent;W,H=440,360
P={
 'moss':dict(ink='#203d38',body='#81b59b',shade='#4e8377',bib='#e5dcb0',edge='#f6ebc2',accent='#d98162',dark='#995a4b',glass='#b8e2cc',gleam='#fcf4da',eye='#152f32'),
 'violet':dict(ink='#332d4b',body='#b29ac8',shade='#74658e',bib='#f0d0b6',edge='#ffdfbe',accent='#d89e58',dark='#9b6344',glass='#d3c2ef',gleam='#ffefd5',eye='#24233c')
}
FORMS={
 'awning':('Awning Sedgepost','A broad scalloped seed-canopy spreads over its shoulders. It folds its legs under the brim when the summer rain arrives.','Broad mushroom-like canopy, two short legs, tiny pointed face, scalloped edge.'),
 'ferry':('Ferry Sedgepost','Its wide webbed paddle and flared tail push against the shallow current. It ferries lost seedpods across the reed channels.','Large three-lobed paddle extending left, swept-back fins, round seed body and pointed face.'),
 'beacon':('Beacon Sedgepost','A long bent sprout carries a seed-glass lantern. Its two curled tendrils glow around the path at dusk, like tiny ear trumpets.','Tall curving sprout with faceted lantern overhead, twin curled tendrils, round body and short legs.')
}
def draw(form,palette):
 p=P[palette]; c=Canvas(W,H,'#0000');c.set_quality(2)
 def poly(pts,fill,edge=True,w=4):c.polygon(pts,p[fill],outline=p['ink'] if edge else None,width=w)
 def ell(rect,fill,edge=True,w=4):c.ellipse(rect,p[fill],outline=p['ink'] if edge else None,width=w)
 def line(pts,col='ink',w=4):c.stroke(pts,p[col],width=w)
 c.add_layer('Rear adaptation')
 if form=='ferry':
  # asymmetric fan tail, broad dead-leaf lobes with rounded corners.
  poly([(192,202),(148,209),(105,182),(59,160),(32,173),(41,204),(23,232),(43,252),(37,282),(71,295),(112,271),(152,248),(196,253)],'shade')
  poly([(165,225),(118,214),(59,181),(48,197),(61,220),(39,235),(67,251),(55,274),(78,279),(119,253)],'glass',False)
  for x,y in [(53,197),(52,237),(65,270)]:line([(158,230),(111,228),(x,y)],'ink',3)
 elif form=='awning':
  line([(197,202),(147,173),(143,120)],'ink',15);line([(197,202),(147,173),(143,120)],'shade',8)
 else:
  line([(202,190),(170,132),(143,91),(158,55),(195,43),(237,55)],'ink',18);line([(202,190),(170,132),(143,91),(158,55),(195,43),(237,55)],'shade',11)
  line([(193,176),(130,144),(112,110),(80,102),(68,121),(82,139)],'ink',12);line([(193,176),(130,144),(112,110),(80,102),(68,121),(82,139)],'body',6)
  line([(213,179),(258,126),(293,99),(323,110),(330,128)],'ink',12);line([(213,179),(258,126),(293,99),(323,110),(330,128)],'body',6)
 c.add_layer('Webbed feet and body')
 # two webbed feet in staggered silhouette. Back foot before body.
 poly([(199,245),(205,282),(179,295),(178,307),(194,314),(206,309),(218,318),(237,314),(240,302),(222,285),(229,248)],'shade')
 poly([(265,246),(258,291),(243,303),(242,315),(260,323),(273,317),(287,325),(304,319),(307,306),(285,288),(293,244)],'body')
 ell((139,145,300,279),'body')
 ell((191,170,289,269),'bib')
 poly([(140,201),(124,216),(141,238),(168,244),(170,219)],'shade')
 # layered seed shell bands on the back
 line([(165,177),(153,194),(150,220),(163,244)],'shade',8)
 line([(179,163),(167,183),(161,208)],'edge',3)
 c.add_layer('Head and forelimb')
 ell((245,142,338,225),'body')
 poly([(325,181),(367,191),(337,204),(319,199)],'bib')
 ell((285,151,313,185),'edge');ell((293,157,309,178),'eye',False);ell((296,158,301,164),'gleam',False)
 ell((262,186,280,197),'accent',False)
 line([(319,207),(333,207),(340,203)],'ink',3)
 poly([(251,210),(274,223),(267,246),(249,252),(230,245),(237,233)],'shade')
 line([(243,244),(252,248),(260,243)],'ink',2)
 c.add_layer('Crown or forward adaptation')
 if form=='awning':
  # one wide canopy across top, scalloped skirt: silhouette is not a recolor.
  poly([(72,138),(88,103),(119,73),(165,53),(221,48),(271,59),(312,82),(343,111),(360,139),(333,148),(307,143),(279,155),(252,148),(222,159),(192,149),(166,156),(139,145),(110,150),(91,143)],'accent')
  poly([(91,131),(116,100),(162,76),(221,66),(274,83),(326,126),(302,124),(251,133),(219,127),(192,135),(140,125)],'glass',False)
  for pts in [[(219,63),(219,127)],[(180,71),(153,126)],[(258,75),(283,126)]]:line(pts,'dark',3)
  for x,y in [(126,105),(174,89),(240,88),(295,110)]:ell((x,y,x+9,y+5),'gleam',False)
 elif form=='ferry':
  poly([(154,172),(156,131),(180,114),(184,137),(207,122),(198,157),(185,177)],'accent')
  line([(160,166),(178,140),(180,127)],'dark',3)
  poly([(207,235),(175,259),(177,244),(158,234),(191,226)],'glass')
  line([(195,236),(178,247)],'ink',2)
 else:
  # faceted glass pod hung from bent stem; no external glow outside mask.
  line([(235,52),(237,70)],'ink',8)
  poly([(238,67),(259,80),(262,104),(240,121),(216,110),(211,88)],'dark')
  poly([(237,74),(252,85),(254,101),(239,113),(221,103),(219,90)],'glass',False)
  line([(237,75),(237,111)],'edge',3);ell((229,84,246,101),'gleam',False)
  for x,y in [(82,140),(330,128)]:ell((x-12,y-9,x+12,y+13),'accent');ell((x-4,y-5,x+4,y+3),'gleam',False)
 c.add_layer('Seed marks and highlights')
 for x,y,rx in [(181,199,4),(170,213,3),(186,224,4),(207,230,3),(204,190,3)]:
  ell((x-rx,y-rx,x+rx,y+rx),'edge',False)
 line([(281,147),(297,145),(311,151)],'edge',3)
 return c
if __name__=='__main__':
 data=[];sheet=Image.new('RGB',(W*3,H*2),'#f2ead9')
 for i,(form,(title,story,alt)) in enumerate(FORMS.items()):
  for j,palette in enumerate(P):
   name=f'{form}-{palette}';c=draw(form,palette);c.save(D/(name+'.gpaint'));c.export(D/(name+'.png'))
   im=Image.open(D/(name+'.png')).convert('RGBA');assert Canvas.load(D/(name+'.gpaint')).render()==c.render()==im.tobytes()
   sheet.paste(im,(i*W,j*H),im);a=im.getchannel('A');data.append({'form':form,'palette':palette,'title':title,'story':story,'alt':alt,'png':name+'.png','project':name+'.gpaint','alphaHash':hashlib.sha256(a.tobytes()).hexdigest(),'rgbaHash':hashlib.sha256(im.tobytes()).hexdigest(),'bounds':a.getbbox(),'layers':[l['name'] for l in c.layers]})
 sheet.save(D/'contact.png');(D/'cards.json').write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')
