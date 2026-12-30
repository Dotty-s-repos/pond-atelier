"""Original three-layer coastal view. Build using pinned GPT Paint."""
from pathlib import Path
import hashlib,json
from PIL import Image
from gpt_paint import Canvas
D=Path(__file__).parent
W,H=480,270
def sea():
 c=Canvas(W,H,'#c0d0cb',quality=1)
 c.add_layer('Overcast peach sky');c.gradient((0,0),(0,150),('#93a9b9','#e7c9a6'))
 c.ellipse((333,33,372,72),'#f8e2b4')
 for x,y,w in [(18,54,62),(111,32,72),(196,72,74),(386,56,83)]:
  c.ellipse((x,y,x+w,y+18),'#e5d9c7');c.ellipse((x+w/4,y-9,x+3*w/4,y+18),'#e5d9c7')
 c.add_layer('Distant headland and lamp town')
 c.polygon([(0,133),(60,108),(95,117),(138,98),(176,121),(230,129),(270,124),(312,113),(354,121),(397,103),(480,130),(480,163),(0,163)],'#607a83')
 for x,y in [(66,119),(81,115),(91,121),(357,119),(370,115),(389,120)]:
  c.rectangle((x,y,x+9,y+11),'#8b7768');c.polygon([(x-2,y),(x+5,y-6),(x+11,y)],'#485e6b');c.rectangle((x+4,y+4,x+6,y+7),'#f2d89b')
 c.add_layer('Tidal water')
 for y in range(145,H,4):
  t=(y-145)/(H-145);col=tuple(round(a+(b-a)*t) for a,b in zip((145,170,169),(72,112,128)))
  c.rectangle((0,y,W,min(H,y+4)),'#%02x%02x%02x'%col)
 for x,y,l in [(31,154,69),(121,170,50),(263,158,61),(354,179,89),(16,209,92),(151,225,42),(235,197,56),(345,243,58),(71,250,60),(407,214,61)]:
  c.stroke([(x,y),(x+l,y)],'#b5c1ab',width=2)
 c.add_layer('Rails on the causeway')
 c.rectangle((0,155,W,168),'#5c726f');c.rectangle((0,154,W,157),'#d1bda0');c.rectangle((0,167,W,170),'#5d6b6d')
 return c
def car():
 c=Canvas(188,89,'#0000',quality=1)
 c.add_layer('Tram chassis and wheels')
 c.ellipse((21,64,42,86),'#31434a',outline='#1d333c');c.ellipse((147,64,169,86),'#31434a',outline='#1d333c')
 c.rectangle((9,64,179,73),'#38474b',outline='#253a42')
 c.add_layer('Crimson carriage')
 c.polygon([(7,18),(18,9),(169,9),(181,18),(181,65),(7,65)],'#a85a49',outline='#36444a',width=2)
 c.rectangle((10,36,178,40),'#d8bf8e');c.rectangle((10,60,178,64),'#c48767')
 c.polygon([(2,16),(15,4),(172,4),(186,16)],'#43545a',outline='#2f444c',width=2)
 c.add_layer('Lit windows and doors')
 for x in (18,46,74,102,130,158):
  c.rectangle((x,20,x+15,33),'#e9d4a4',outline='#4f5956');c.stroke([(x+7,21),(x+7,32)],'#9a886b')
 c.rectangle((82,42,105,61),'#b77155',outline='#68594a');c.stroke([(94,42),(94,61)],'#68594a')
 c.ellipse((174,45,180,52),'#f5e2a7')
 c.add_layer('Pantograph')
 c.stroke([(68,5),(85,0),(106,5)],'#344a52',width=2);c.stroke([(80,0),(111,0)],'#344a52',width=2)
 return c
def pole():
 c=Canvas(36,200,'#0000',quality=1)
 c.add_layer('Trackside signal and base')
 c.rectangle((16,12,20,170),'#414d50',outline='#3b4b50')
 c.rectangle((7,15,29,19),'#46565a');c.rectangle((12,165,24,178),'#596666')
 c.ellipse((6,6,14,14),'#eac785',outline='#394951');c.ellipse((24,6,32,14),'#eac785',outline='#394951')
 c.add_layer('Water reflection')
 c.rectangle((17,178,19,196),'#587879')
 return c
def frame():
 c=Canvas(W,H,'#0000',quality=1)
 c.add_layer('Dark cedar frame and mullion')
 c.rectangle((0,0,W,26),'#6f5140');c.rectangle((0,244,W,H),'#6f5140')
 c.rectangle((0,0,24,H),'#705540');c.rectangle((456,0,W,H),'#705540')
 c.stroke([(25,26),(455,26),(455,243),(25,243),(25,26)],'#b58e65',width=3)
 c.add_layer('Table and pocket ticket')
 c.rectangle((0,240,W,251),'#a77c57');c.polygon([(335,251),(381,247),(384,260),(338,264)],'#ead5a3',outline='#5d6256')
 c.stroke([(343,254),(374,251)],'#a46e50',width=2);c.stroke([(347,258),(365,255)],'#a46e50')
 c.add_layer('Cup')
 c.ellipse((54,250,97,261),'#d7c6ad');c.ellipse((60,229,92,251),'#d0dfd7',outline='#496570',width=2)
 c.rectangle((65,235,87,246),'#d0dfd7');c.ellipse((60,228,92,237),'#d2e1d8',outline='#496570')
 c.ellipse((64,231,88,235),'#a37556');c.stroke([(90,235),(98,235),(98,242),(91,245)],'#d0dfd7',width=3)
 return c
if __name__=='__main__':
 rows=[]
 for name,c in [('sea',sea()),('carriage',car()),('pole',pole()),('window',frame())]:
  path=D/(name+'.gpaint');c.save(path);c.export(D/(name+'.png'))
  px=Image.open(D/(name+'.png')).convert('RGBA').tobytes();assert Canvas.load(path).render()==c.render()==px
  rows.append({'name':name,'png':name+'.png','project':name+'.gpaint','size':[c.width,c.height],'layers':[x['name'] for x in c.layers],'rgba':hashlib.sha256(px).hexdigest()})
 (D/'art.json').write_text(json.dumps(rows,indent=2)+'\n')
 print([(r['name'],r['size'],len(r['layers'])) for r in rows])
