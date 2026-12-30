"""Original four-panel comic; GPT Paint native role layers."""
from pathlib import Path
import hashlib,json
from gpt_paint import Canvas
from PIL import Image
D=Path(__file__).parent;W,H=480,300
INK='#2a3a3a';PAPER='#fff1cd';GOLD='#d7b174';GREEN='#557d65';LEAF='#8dbb82';RED='#a64e46';BLUE='#47758f'
def label(c,x,y,t,ink=INK,scale=2):c.text(x,y,t,ink,scale=scale)
def counter():
 c=Canvas(W,H,'#ebd8b4');c.set_quality(1)
 c.add_layer('Post office wall and window');c.gradient((0,0),(0,H),('#c4dcbb','#f0d8af'))
 c.rectangle((18,24,141,159),'#805a40',outline=INK,width=2);c.rectangle((25,31,134,148),'#829ea3')
 c.ellipse((94,44,116,66),'#f1daa1');c.polygon([(25,125),(76,81),(110,129),(134,111),(134,148),(25,148)],'#6d826c')
 c.stroke([(80,31),(80,148)],'#ae825f',width=4);c.stroke([(25,89),(134,89)],'#ae825f',width=4)
 c.rectangle((320,24,461,156),'#815c41',outline=INK,width=2)
 for y in (34,91):
  for x in (332,374,416):
   c.rectangle((x,y,x+32,y+48),'#6a7566',outline='#a38159')
   c.rectangle((x+4,y+18,x+28,y+39),'#e4cb9e',outline='#9e815e')
 c.add_layer('Timber desk');c.rectangle((0,184,W,H),'#92694d');c.polygon([(0,180),(480,180),(480,207),(0,207)],'#b78355',outline=INK,width=2)
 for y in (235,270):c.stroke([(0,y),(480,y)],'#b1835c',width=3)
 c.rectangle((23,216,105,257),'#6c503c',outline=INK);label(c,35,228,'POST',PAPER,2)
 return c
def frog(c,x,y,mood='smile',look=1):
 c.ellipse((x-36,y+22,x+36,y+51),'#ad7a53',outline=INK,width=2)
 c.ellipse((x-49,y-35,x+49,y+23),LEAF,outline=INK,width=3)
 for dx in (-28,28):
  c.ellipse((x+dx-19,y-56,x+dx+19,y-17),'#afd09b',outline=INK,width=2)
  c.ellipse((x+dx-11,y-48,x+dx+11,y-25),PAPER)
  cx=x+dx+look*4;c.ellipse((cx-5,y-43,cx+5,y-29),INK)
  c.ellipse((cx-3,y-41,cx-1,y-38),'#ffffff')
 c.ellipse((x-39,y-5,x-26,y+4),'#d39b83');c.ellipse((x+26,y-5,x+39,y+4),'#d39b83')
 if mood=='confused':c.stroke([(x-13,y+7),(x-5,y+2),(x+3,y+7),(x+14,y+1)],INK,width=2)
 elif mood=='surprise':c.ellipse((x-7,y-2,x+7,y+12),'#805648',outline=INK)
 else:c.stroke([(x-15,y+3),(x,y+11),(x+14,y+3)],INK,width=2)
 c.ellipse((x-5,y+30,x+5,y+40),GOLD,outline=INK)
def snail(c,x,y):
 c.ellipse((x-55,y+12,x+38,y+38),'#c7a77e',outline=INK,width=2)
 c.ellipse((x-54,y-28,x+8,y+33),'#c89965',outline=INK,width=2)
 c.ellipse((x-45,y-20,x-2,y+22),'#e7ba78',outline='#916b4f',width=2)
 c.stroke([(x-13,y+11),(x-30,y+11),(x-38,y),(x-27,y-10),(x-17,y),(x-24,y+7)],'#916b4f',width=2)
 c.ellipse((x+3,y-9,x+40,y+27),'#b9d69d',outline=INK,width=2)
 for dx in (13,31):
  c.stroke([(x+dx,y-3),(x+dx,y-24)],INK,width=2)
  c.ellipse((x+dx-6,y-34,x+dx+6,y-22),PAPER,outline=INK)
  c.ellipse((x+dx-1,y-31,x+dx+3,y-26),INK)
 c.stroke([(x+23,y+12),(x+32,y+15),(x+36,y+10)],INK,width=2)
def slip(c,x,y,t,ink):
 c.rectangle((x,y,x+123,y+90),PAPER,outline=INK,width=2)
 c.stroke([(x+10,y+14),(x+113,y+14)],'#9d8665',width=1)
 label(c,x+10,y+22,t,ink,3)
 c.rectangle((x+10,y+53,x+113,y+78),'#deecd0',outline=GREEN,width=2)
 label(c,x+17,y+61,'RECEIVED',GREEN,2)
def stamp(c,x,y):
 c.ellipse((x-28,y-12,x+28,y+14),'#e6ce9a',outline=INK,width=2)
 c.rectangle((x-23,y-20,x+23,y-7),'#965e48',outline=INK,width=2)
 c.rectangle((x-9,y-38,x+9,y-19),'#b47a50',outline=INK,width=2)
 c.ellipse((x-16,y-53,x+16,y-32),'#b47a50',outline=INK,width=2)
def mug(c,x,y):
 c.ellipse((x+17,y-17,x+46,y+20),PAPER,outline=INK,width=3)
 c.ellipse((x+23,y-9,x+38,y+12),'#ba905e',outline=INK,width=2)
 c.polygon([(x-27,y-22),(x+28,y-22),(x+23,y+29),(x-21,y+29)],'#d7bb86',outline=INK,width=2)
 c.ellipse((x-27,y-28,x+28,y-14),'#a96f41',outline=INK,width=2)
 c.ellipse((x-20,y-25,x+21,y-17),'#90663d')
def page(i):
 c=counter()
 c.add_layer('Characters')
 if i==0: frog(c,204,135);snail(c,388,152)
 if i==1: frog(c,235,135,'confused',-1)
 if i==2: frog(c,162,135,'surprise',1);snail(c,365,151)
 if i==3:frog(c,185,132,'smile',1);snail(c,371,150)
 c.add_layer('Paperwork and tools')
 if i==0:slip(c,167,200,'HOT',RED);stamp(c,322,230)
 if i==1:slip(c,92,199,'HOT',RED);slip(c,245,199,'COLD',BLUE)
 if i==2:
  mug(c,245,228);c.rectangle((282,205,299,280),PAPER,outline=INK,width=2);c.rectangle((287,218,294,268),'#f5dbad',outline='#9c825f');c.rectangle((287,247,294,268),RED);c.ellipse((285,265,296,276),RED,outline=INK)
  for y in range(222,258,9):c.stroke([(294,y),(299,y)],INK,width=1)
  label(c,314,213,'WARM',INK,2)
 if i==3:
  slip(c,94,201,'HOT',RED);c.rectangle((102,221,209,248),PAPER);label(c,107,229,'WARM',INK,2)
  stamp(c,258,228);mug(c,364,231)
 c.add_layer('Spot details')
 if i==0:
  c.stroke([(204,161),(223,188),(254,196)],INK,width=8);c.stroke([(204,161),(223,188),(254,196)],LEAF,width=5)
 if i==1:
  for x in (220,239,258):c.ellipse((x-3,57,x+3,63),'#805a40')
 if i==2:
  c.stroke([(193,165),(219,189),(248,207)],INK,width=6);c.stroke([(193,165),(219,189),(248,207)],LEAF,width=4)
 if i==3:
  c.stroke([(365,190),(361,181),(365,175)],'#e7d4b2',width=2)
 return c
PAGES=[
 ('First report','A snail brings Moss a note claiming the tea at Bench Seven is hot. Moss stamps the paper.','SNAIL: Bench Seven’s tea is hot!\nMOSS: Received.','A snail with a golden shell visits a frog clerk. One cream slip marked HOT bears a green RECEIVED stamp.'),
 ('Second report','A second slip reports the opposite. The stamp is just as green.','MOSS: Well, now I have two stamped reports and only one cup of tea.','Moss looks puzzled at two cream cards on the desk, HOT and COLD, both stamped RECEIVED.'),
 ('The extra instrument','The snail returns carrying the actual cup. The thermometer settles halfway up.','SNAIL: I thought we might try inspecting the tea.\nMOSS: Ah. Warm.','The frog looks surprised; a cup of tea and a thermometer sit between the two characters. The thermometer is marked WARM.'),
 ('New filing policy','Moss writes a fresh note and stamps that one, too.','MOSS: My stamp is very good at receiving paper.\nSNAIL: And terrible at brewing tea.','Both friends smile beside a fresh WARM report and a mug. The stamp sits on the desk.')]
if __name__=='__main__':
 data=[]
 for i,(title,story,dialogue,alt) in enumerate(PAGES):
  c=page(i);stem=f'panel-{i+1}';c.save(D/(stem+'.gpaint'));c.export(D/(stem+'.png'));r=Canvas.load(D/(stem+'.gpaint'));pix=Image.open(D/(stem+'.png')).convert('RGBA').tobytes();assert r.render()==c.render()==pix
  data.append(dict(title=title,story=story,dialogue=dialogue,alt=alt,file=stem+'.png',project=stem+'.gpaint',layers=[l['name'] for l in c.layers],rgba=hashlib.sha256(pix).hexdigest()))
 sheet=Image.new('RGB',(W*2,H*2))
 for i,d in enumerate(data):sheet.paste(Image.open(D/d['file']).convert('RGB'),(i%2*W,i//2*H))
 sheet.save(D/'contact.png');(D/'pages.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
 print([(x['title'],len(x['layers'])) for x in data])
