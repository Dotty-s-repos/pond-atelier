from pathlib import Path
from gpt_paint import Canvas
from PIL import Image
import random,math,hashlib,json
D=Path(__file__).parent
W,H=720,300
INK='#263e39'; MOSS='#566d46'; LEAF='#7a975f'; GOLD='#f4d38a'
c=Canvas(W,H); c.set_quality(1)
c.add_layer('Early morning sky')
c.gradient((0,0),(0,222),('#7ab3b7','#f3dfae'))
c.ellipse((580,28,638,86),'#fff0ae')
for x,y in [(100,50),(345,36),(490,77)]:
    c.ellipse((x-47,y,x+46,y+18),'#f4e5c4')
    c.ellipse((x-22,y-13,x+26,y+14),'#f4e5c4')
c.add_layer('Distant orchard')
for x,h in [(18,52),(50,73),(87,48),(127,84),(167,62),(210,43),(268,67),(318,81),(368,44),(407,65),(450,82),(495,59),(552,67),(605,76),(652,59),(700,83)]:
    c.rectangle((x-3,159-h*.4,x+3,172),'#8f9274')
    c.ellipse((x-24,155-h,x+25,161),'#a7b488',outline='#99a880')
c.add_layer('Garden wall and footpath')
c.polygon([(0,162),(720,162),(720,300),(0,300)],'#8caa70')
c.rectangle((0,170,720,202),'#d4ba8d',outline='#9b896a',width=2)
for y,off in [(177,0),(192,25)]:
    c.stroke([(0,y),(720,y)],'#b19b78',width=1)
    for x in range(off,720,50):c.stroke([(x,y-7),(x,y)],'#b19b78',width=1)
c.polygon([(0,275),(720,257),(720,300),(0,300)],'#dbc28a',outline='#c0a875')
c.add_layer('Flower beds and leaves')
def flower(x,y,kind,sz=1):
    c.stroke([(x,y),(x-3*sz,y-34*sz)],'#476b43',width=max(1,round(3*sz)))
    c.ellipse((x-15*sz,y-16*sz,x,y-7*sz),'#709356',outline=MOSS)
    c.ellipse((x,y-23*sz,x+13*sz,y-13*sz),'#709356',outline=MOSS)
    if kind=='bell':
        c.polygon([(x-3*sz,y-45*sz),(x-12*sz,y-38*sz),(x-12*sz,y-28*sz),(x+10*sz,y-28*sz),(x+8*sz,y-38*sz)],'#8f76b2',outline='#61517f',width=2)
        c.stroke([(x-8*sz,y-28*sz),(x+7*sz,y-28*sz)],'#c6b1da',width=2)
    else:
        colors={'pink':'#ce7b83','white':'#f9e7bf','gold':'#e9ae56'}
        for i in range(5):
            a=2*math.pi*i/5
            xx=x-3*sz+8*sz*math.cos(a);yy=y-37*sz+8*sz*math.sin(a)
            c.ellipse((xx-6*sz,yy-6*sz,xx+6*sz,yy+6*sz),colors[kind],outline='#a16c62')
        c.ellipse((x-7*sz,y-41*sz,x+1*sz,y-33*sz),GOLD,outline='#a48754')
r=random.Random(273)
for x in range(9,720,21):
    y=r.randint(226,260)
    c.ellipse((x-9,y-2,x+12,y+4),'#78985e')
    if 210<x<300:continue
    flower(x,y,['pink','gold','white','bell'][r.randrange(4)],r.choice([.75,.9,1.05,1.15]))
c.add_layer('Snail on the stone')
c.ellipse((202,252,306,271),'#637c56')
c.ellipse((208,239,306,260),'#b3ad90',outline='#727d67',width=2)
# body, curl shell, cheerful eyestalks
c.ellipse((211,219,295,248),'#b6c58a',outline=INK,width=2)
c.ellipse((222,184,276,237),'#d5a377',outline=INK,width=3)
pts=[]
for i in range(75):
    a=i*.15;rr=21*(1-i/80)
    pts.append((249+rr*math.cos(a),210+rr*math.sin(a)))
c.stroke(pts,'#886d60',width=3)
c.ellipse((277,210,301,240),'#b6c58a',outline=INK,width=2)
for x,dx in [(284,-4),(295,7)]:
    c.stroke([(x,217),(x+dx,195)],INK,width=3)
    c.ellipse((x+dx-5,189,x+dx+5,200),'#e9edc5',outline=INK,width=1)
    c.ellipse((x+dx-1,192,x+dx+3,198),INK)
c.stroke([(285,231),(289,233),(294,230)],INK,width=1)
c.add_layer('Garden keeper and wooden camera')
# tripod
for px in [507,549,577]:c.stroke([(542,203),(px,262)],'#774e3c',width=5)
c.rectangle((523,178,566,207),'#976e4e',outline=INK,width=2)
c.rectangle((533,169,550,178),'#765743',outline=INK)
c.ellipse((514,183,533,202),'#354f51',outline=INK,width=2)
c.ellipse((517,186,527,198),'#a6c5bd',outline='#4c6b68')
# frog behind apparatus
c.ellipse((630,253,691,266),'#71905f')
c.ellipse((635,239,652,257),'#536d47',outline=INK,width=2)
c.ellipse((669,239,687,257),'#536d47',outline=INK,width=2)
c.ellipse((638,205,684,249),'#9d765c',outline=INK,width=2)
c.stroke([(662,211),(662,241)],'#6f5141',width=2)
c.ellipse((631,180,692,214),'#9bb477',outline=INK,width=2)
for x in [645,676]:
    c.ellipse((x-9,169,x+9,191),'#b6c78f',outline=INK,width=2)
    c.ellipse((x-5,173,x+5,187),'#f1e5bf')
    c.ellipse((x-5,176,x-1,185),INK)
c.stroke([(648,204),(659,208),(671,204)],INK,width=1)
c.stroke([(640,220),(629,216)],INK,width=6)
c.stroke([(640,220),(629,216)],'#9d765c',width=4)
c.stroke([(629,216),(613,231),(588,228),(566,201)],'#594b42',width=2)
c.add_layer('Path details')
for x,y,w in [(22,278,17),(91,288,23),(143,274,10),(343,282,22),(457,270,16),(527,281,26),(692,276,18)]:
    c.stroke([(x,y),(x+w,y-2)],'#b29d72',width=1)
c.save(D/'garden.gpaint');c.export(D/'garden.png')
pix=Image.open(D/'garden.png').convert('RGBA')
assert pix.tobytes()==c.render()==Canvas.load(D/'garden.gpaint').render()
frames=[]
for i,start in enumerate([0,200,400]):
    img=pix.crop((start,0,start+320,H))
    f=f'postcard-{i+1}.png';img.save(D/f)
    frames.append(dict(file=f,start=start,rgba=hashlib.sha256(img.tobytes()).hexdigest()))
for i in range(2):
    a=Image.open(D/frames[i]['file']); b=Image.open(D/frames[i+1]['file'])
    assert a.crop((200,0,320,H)).tobytes()==b.crop((0,0,120,H)).tobytes()
print('exact native art and 2 overlaps:', len(c.layers),'layers')
(D/'art.json').write_text(json.dumps({'width':W,'height':H,'frames':frames,'layers':[l['name'] for l in c.layers],'rgba':hashlib.sha256(pix.tobytes()).hexdigest()},indent=2)+'\n')
