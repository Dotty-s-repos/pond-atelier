"""Original layered GPT Paint illustrations for the five museum rooms."""
from pathlib import Path
from gpt_paint import Canvas
from PIL import Image
import json,hashlib
D=Path(__file__).parent/'art';D.mkdir(exist_ok=True)
W,H=480,270
INK='#39473d';PAPER='#fff0c9';GOLD='#dbad5c';LEAF='#9eb27c';ROSE='#c77a64';TILE='#cab695';BLUE='#91beb7';DARK='#788c6e'
def line(c,p,color=INK,w=3):c.stroke(p,color,width=w)
def box(c,b,f,o=INK,w=2):c.rectangle(b,f,outline=o,width=w)
def oval(c,b,f,o=INK,w=2):c.ellipse(b,f,outline=o,width=w)
def poly(c,p,f,o=INK,w=2):c.polygon(p,f,outline=o,width=w)
def eyes(c,x,y,gap=8):
    for d in [-gap,gap]:oval(c,(x+d-2,y-3,x+d+2,y+3),INK,None)
def smile(c,x,y):line(c,[(x-6,y),(x,y+3),(x+6,y)],INK,2)
def stub(c,x,y):
    oval(c,(x-27,y+36,x+30,y+47),'#af9e80',None)
    poly(c,[(x-23,y-35),(x-18,y-39),(x-12,y-35),(x-6,y-39),(x,y-35),(x+6,y-39),(x+12,y-35),(x+18,y-39),(x+23,y-35),(x+23,y+31),(x+18,y+36),(x+12,y+31),(x+6,y+36),(x,y+31),(x-6,y+36),(x-12,y+31),(x-18,y+36),(x-23,y+31)],PAPER)
    eyes(c,x,y-7);smile(c,x,y+7)
    for k in [-1,1]:
        line(c,[(x+k*13,y+33),(x+k*16,y+42)],INK,3)
        line(c,[(x+k*23,y+5),(x+k*32,y+14)],INK,3)
    line(c,[(x-14,y-23),(x+14,y-23)],'#ad9d81',2)
def moth(c,x,y):
    oval(c,(x-24,y+30,x+27,y+40),'#b4a389',None)
    for d in [-1,1]:
        b=(x-43,y-15,x-3,y+23) if d==-1 else (x+3,y-15,x+43,y+23)
        oval(c,b,'#c0c9a0',INK,2)
        line(c,[(x+d*7,y+8),(x+d*27,y-3),(x+d*32,y+8)],DARK,2)
    oval(c,(x-11,y-12,x+11,y+32),GOLD)
    oval(c,(x-17,y-29,x+17,y-3),GOLD)
    eyes(c,x,y-16,6);smile(c,x,y-9)
    box(c,(x-10,y-43,x+11,y-29),ROSE)
    line(c,[(x-17,y-29),(x+18,y-29)],INK,3)
def beetle(c,x,y):
    oval(c,(x-28,y+20,x+28,y+30),'#b09f83',None)
    for d in [-1,1]:
        for i in [0,1,2]:line(c,[(x+d*(7+i*3),y+7+i*3),(x+d*(24+i),y+17+i*3)],INK,3)
    oval(c,(x-20,y-13,x+20,y+21),LEAF);line(c,[(x,y-11),(x,y+20)],DARK,2)
    oval(c,(x-14,y-29,x+14,y-5),DARK);eyes(c,x,y-18,5)
    for d in [-1,1]:
        line(c,[(x+d*18,y+8),(x+d*42,y-36)],GOLD,7)
        line(c,[(x+d*41,y-35),(x+d*46,y-47)],INK,2)
def snail(c,x,y):
    oval(c,(x-38,y+16,x+40,y+31),'#b09f83',None)
    poly(c,[(x-34,y+17),(x-22,y-4),(x+13,y-4),(x+21,y-17),(x+38,y-16),(x+44,y+14),(x+33,y+23),(x-30,y+23)],LEAF)
    oval(c,(x-37,y-32,x+16,y+18),ROSE)
    line(c,[(x-10,y-23),(x+2,y-19),(x+7,y-9),(x+2,y+1),(x-9,y+3),(x-16,y-4),(x-13,y-13),(x-5,y-12)],INK,3)
    for dx in [25,35]:
        line(c,[(x+dx,y-14),(x+dx,y-30)],INK,2);oval(c,(x+dx-3,y-35,x+dx+3,y-29),INK,None)
    smile(c,x+31,y+5)
def pip(c,x,y):
    oval(c,(x-20,y+24,x+24,y+34),'#b09f83',None)
    oval(c,(x-18,y-10,x+18,y+25),BLUE);oval(c,(x-26,y-26,x+26,y+5),BLUE)
    eyes(c,x,y-12,9);smile(c,x,y-4)
    poly(c,[(x-14,y-23),(x-6,y-37),(x+10,y-38),(x+17,y-23)],GOLD)
    line(c,[(x-21,y-23),(x+23,y-23)],INK,3)
def room_base(i):
    c=Canvas(W,H,'#f2e4c2');c.set_quality(1)
    c.add_layer('Museum walls')
    c.gradient((0,0),(0,190),('#f5e5bf','#d7dab3'))
    for x in [32,120,208,296,384,472]:line(c,[(x,0),(x,183)],'#e5d5b1',1)
    box(c,(0,182,W,190),DARK,None)
    c.add_layer('Floor and plinth')
    box(c,(0,190,W,H),TILE,None)
    for x in range(-40,560,70):line(c,[(x,190),(x-62,H)],'#b3a181',1)
    line(c,[(0,231),(W,231)],'#b3a181',2)
    if i<4:
        box(c,(82,154,267,168),'#a28d69')
        box(c,(95,168,254,225),'#e2d1a1')
        box(c,(108,177,241,212),'#f1e2bb','#cbb78b')
    return c
def draw(i):
    c=room_base(i)
    c.add_layer('Exhibit objects')
    if i==0:
        poly(c,[(73,109),(248,79),(259,142),(84,163)],GOLD)
        line(c,[(106,147),(98,188)],INK,6);line(c,[(236,126),(246,186)],INK,6)
        c.text(93,116,'IMPORTANT',INK,scale=2)
        c.text(110,133,'OBJECTS',INK,scale=2)
        c.add_layer('Visitors');stub(c,310,188);moth(c,411,192)
    elif i==1:
        poly(c,[(102,90),(147,73),(183,92),(229,77),(248,151),(206,162),(170,145),(120,161)],PAPER)
        for pts in [[(112,119),(155,119),(170,104),(184,105)],[(125,143),(145,135),(169,140),(196,119),(220,118)],[(146,75),(159,121),(170,145)],[(184,91),(193,128),(206,162)]]:
            line(c,pts,'#b08758',2)
        oval(c,(199,92,229,112),BLUE,None)
        for x,y in [(128,110),(170,114),(217,146)]:box(c,(x,y,x+8,y+7),ROSE,None)
        c.add_layer('Visitors');beetle(c,359,193);moth(c,423,182)
    elif i==2:
        box(c,(150,87,202,154),'#b9aa81')
        oval(c,(147,95,205,151),GOLD);oval(c,(161,109,191,139),'#e8c67e')
        oval(c,(168,115,184,132),ROSE)
        line(c,[(175,87),(175,76),(201,63),(213,64)],'#92815d',3)
        c.add_layer('Visitors');snail(c,333,198);stub(c,420,181)
    elif i==3:
        oval(c,(112,137,236,164),'#cab68b',None)
        oval(c,(210,91,255,127),PAPER);oval(c,(220,100,243,117),'#d9dab4')
        poly(c,[(118,89),(230,89),(211,150),(137,150)],PAPER)
        oval(c,(117,80,231,101),PAPER)
        line(c,[(196,104),(190,113),(202,122),(192,131)],ROSE,2)
        box(c,(134,62,207,84),'#d8c397')
        c.text(143,69,'TEA?',INK,scale=2)
        c.add_layer('Visitors');pip(c,340,195);stub(c,411,186)
    else:
        box(c,(161,34,319,187),DARK);box(c,(179,49,302,187),'#d6dbad')
        box(c,(195,76,287,111),GOLD)
        c.text(207,87,'EXIT',INK,scale=3)
        line(c,[(240,111),(240,150)],INK,2)
        for x in [50,121,347,418]:box(c,(x-21,173,x+21,228),'#e3d2a5')
        c.add_layer('Visitors');stub(c,240,194);moth(c,114,183);snail(c,355,200)
    c.add_layer('Wall label')
    box(c,(15,16,111,39),PAPER,'#c2ad87',1)
    c.text(25,23,'ROOM '+str(i+1),INK,scale=2)
    return c
ALTS=[
 'A tilted gold IMPORTANT OBJECTS plaque on a wooden plinth. Stub is a tiny rectangular receipt, and Nettle is a moth with a coral hat.',
 'A folded map with unfinished roads, a pond and tiny house marks. Sedge the beetle carries two pencils while Nettle watches.',
 'A polished brass doorbell without a door, next to Ferrule the green snail and Stub the receipt.',
 'An empty cream teacup with a small crack and a folded tea note. Pip wears a gold hat and stands beside Stub.',
 'A gold EXIT sign above a doorway, four small plinths, Stub, Nettle and Ferrule in the museum hall.'
]
if __name__=='__main__':
  sheet=Image.new('RGB',(W*2,H*3),'#f4ead1');rows=[]
  for i,id in enumerate(['foyer','map','bell','cup','exit']):
    c=draw(i);c.save(D/(id+'.gpaint'));c.export(D/(id+'.png'))
    img=Image.open(D/(id+'.png')).convert('RGBA');pixels=img.tobytes()
    assert Canvas.load(D/(id+'.gpaint')).render()==c.render()==pixels
    rows.append({'id':id,'file':id+'.png','project':id+'.gpaint','alt':ALTS[i],'rgba_sha256':hashlib.sha256(pixels).hexdigest(),'layers':[l['name'] for l in c.layers]})
    sheet.paste(img.convert('RGB'),((i%2)*W,(i//2)*H))
  sheet.save(D/'contact.png');(D/'rooms.json').write_text(json.dumps(rows,indent=2)+'\n')
