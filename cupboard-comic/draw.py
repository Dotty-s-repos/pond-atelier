"""Original four-panel digital comic, native GPT Paint layers."""
from pathlib import Path
from PIL import Image
from gpt_paint import Canvas
import json,hashlib
D=Path(__file__).parent;W,H=540,320
INK='#253f43';PAPER='#f7ebcc';GREEN='#79ab87';LITE='#bed59d';BLUE='#668496';RED='#bc6450';WOOD='#a57858'
def shelf(c,x,closed):
 c.rectangle((x,43,x+150,230),'#765842',outline=INK,width=3)
 c.rectangle((x+9,52,x+141,218),'#40565a',outline='#d3ae78',width=3)
 if closed:
  c.rectangle((x+11,54,x+139,217),'#7c8e8c',outline=INK,width=2)
  c.rectangle((x+21,65,x+129,110),'#8fa29c',outline='#516d70',width=2)
  c.rectangle((x+21,120,x+129,205),'#6e8383',outline='#516d70',width=2)
  c.ellipse((x+116,124,x+128,137),'#e1b372',outline=INK,width=2)
 else:
  c.rectangle((x+14,58,x+136,211),'#627679')
  c.rectangle((x+13,130,x+137,142),'#c39b67',outline='#6d5a45',width=2)
  c.rectangle((x+13,204,x+137,214),'#c39b67',outline='#6d5a45',width=2)
 c.rectangle((x-4,216,x+154,231),'#b78d60',outline=INK,width=2)
def label(c,x,y,text,col=INK):
 c.rectangle((x,y,x+114,y+31),PAPER,outline=INK,width=2)
 scale=4 if text=='0' else 3
 c.text(x+(114-len(text)*4*scale)//2,y+(31-5*scale)//2,text,col,scale=scale)
def frog(c,x,y,frown=False):
 c.ellipse((x-29,y+17,x+29,y+58),'#a76f55',outline=INK,width=2)
 c.ellipse((x-46,y-37,x+46,y+15),GREEN,outline=INK,width=2)
 for dx in (-24,24):
  c.ellipse((x+dx-17,y-54,x+dx+17,y-23),LITE,outline=INK,width=2)
  c.ellipse((x+dx-10,y-47,x+dx+10,y-28),PAPER)
  c.ellipse((x+dx-2,y-43,x+dx+7,y-32),INK)
 c.ellipse((x-37,y-8,x-24,y+1),'#bb9c79');c.ellipse((x+24,y-8,x+37,y+1),'#bb9c79')
 c.stroke([(x-12,y+3),(x,y+(1 if frown else 9)),(x+12,y+3)],INK,width=2)
 c.rectangle((x-8,y+29,x+8,y+42),'#e5c17e',outline=INK,width=1)
def zero(c,x,y,scale=1,mood='smile'):
 def box(x1,y1,x2,y2):return(x+x1*scale,y+y1*scale,x+x2*scale,y+y2*scale)
 def pts(ps):return[(x+a*scale,y+b*scale) for a,b in ps]
 # paper numeral, hole represented by a dark inner opening.
 c.ellipse(box(-35,-48,35,42),RED,outline=INK,width=3)
 c.ellipse(box(-16,-28,16,24),'#ebe5cb',outline=INK,width=2)
 for dx in (-16,16):
  c.ellipse(box(dx-6,-44,dx+6,-31),PAPER,outline=INK,width=1)
  c.ellipse(box(dx-2,-41,dx+2,-34),INK)
 c.stroke(pts([(-13,32),(0,35 if mood=='smile' else 30),(13,32)]),INK,width=2)
 for dx in (-16,17):
  c.stroke(pts([(dx,40),(dx-1,55),(dx+7,55)]),INK,width=3)
 c.stroke(pts([(-33,-4),(-48,4),(-51,-5)]),INK,width=3)
 c.stroke(pts([(33,-4),(46,4),(51,-6)]),INK,width=3)
def scene(i):
 c=Canvas(W,H,'#e2dcc0');c.set_quality(1)
 c.add_layer('Museum walls and flooring')
 c.gradient((0,0),(0,240),('#d9e1cc','#b1c3b4'))
 c.rectangle((0,235,W,H),'#9a8061');c.rectangle((0,235,W,246),'#6c7968')
 for x in range(0,W+80,80):c.stroke([(x,246),(x-27,H)],'#7c6c55',width=2)
 c.add_layer('Two display cupboards')
 shelf(c,76,False);shelf(c,312,True)
 c.add_layer('Status signs')
 label(c,93,5,'0');label(c,329,5,'0' if i<2 else 'PENDING',BLUE if i>=2 else RED)
 c.add_layer('Characters')
 if i==0:
  frog(c,270,223);zero(c,469,258,.73)
 elif i==1:
  frog(c,266,224,True);zero(c,467,258,.95,'frown')
 elif i==2:
  frog(c,270,224);zero(c,51,259,.65)
 else:
  frog(c,270,224);zero(c,51,259,.65)
 c.add_layer('Small gestures and paperwork')
 if i==0:
  c.stroke([(285,237),(307,255),(325,244)],INK,width=7)
  c.stroke([(285,237),(307,255),(325,244)],GREEN,width=4)
  c.rectangle((317,225,352,254),PAPER,outline=INK,width=1);c.text(321,230,'0',RED,scale=2)
 if i==2:
  c.stroke([(292,228),(309,247),(332,233)],INK,width=7)
  c.stroke([(292,228),(309,247),(332,233)],GREEN,width=4)
  c.rectangle((329,226,365,249),PAPER,outline=INK,width=1);c.text(334,230,'?',BLUE,scale=2)
 if i==3:
  c.ellipse((245,271,300,298),'#816b50',outline=INK,width=2)
  c.rectangle((242,269,303,277),'#d5b77d',outline=INK,width=2)
  c.ellipse((279,252,296,268),PAPER,outline=INK,width=2);c.ellipse((283,256,292,264),'#a76f55',outline=INK)
  c.polygon([(260,248),(285,248),(281,269),(264,269)],PAPER,outline=INK,width=2);c.ellipse((260,245,285,252),'#ae8559',outline=INK,width=2)
 return c
PAGES=[
 ('One empty, one closed','Moss counted the open shelf: nothing. Then he put an identical label on the closed cupboard.','ZERO: Wait, I only counted the one with the open door.','A frog clerk stands between an empty open cupboard and a closed blue-green cupboard, both marked 0. A small red numeral zero with legs stands on the right.'),
 ('A remarkable prediction','The zero refused to certify the contents of a cupboard it had never seen.','MOSS: You mean it might be empty?\nZERO: It also might not. I am a count, not a fortune teller.','The little red zero gestures at the closed cupboard while the puzzled frog looks on. Both cupboard signs still say 0.'),
 ('Different labels','Moss wrote a different sign for the closed cupboard: PENDING. The other sign stayed.','MOSS: We can put something there without putting a number there.\nZERO: Exactly.','The left open cupboard stays marked 0. The closed right cupboard now reads PENDING in blue. The frog holds a small question-mark slip.'),
 ('An honest day’s nothing','The clerk took a tea break. The zero sat beside the shelf it had actually counted.','ZERO: Finally, I am doing nothing in the right place.','The red zero stands by the known-empty shelf, the frog has a small teacup, and the other cupboard still has the PENDING sign.')]
if __name__=='__main__':
 out=[]
 for i,(title,story,dialogue,alt) in enumerate(PAGES):
  c=scene(i);stem='panel-'+str(i+1);c.save(D/(stem+'.gpaint'));c.export(D/(stem+'.png'))
  loaded=Canvas.load(D/(stem+'.gpaint'));pix=Image.open(D/(stem+'.png')).convert('RGBA').tobytes();assert loaded.render()==c.render()==pix
  out.append(dict(title=title,story=story,dialogue=dialogue,alt=alt,file=stem+'.png',project=stem+'.gpaint',layers=[l['name'] for l in c.layers],rgba=hashlib.sha256(pix).hexdigest()))
 sheet=Image.new('RGB',(W*2,H*2))
 for i,p in enumerate(out):sheet.paste(Image.open(D/p['file']).convert('RGB'),(i%2*W,i//2*H))
 sheet.save(D/'contact.png');(D/'pages.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
 print([len(p['layers']) for p in out])
