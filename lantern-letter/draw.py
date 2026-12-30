"""Original illustrated story. Rebuild with GPT Paint on PYTHONPATH."""
from pathlib import Path
import hashlib,json,math
from gpt_paint import Canvas
from PIL import Image
D=Path(__file__).parent;W,H=440,270
INK='#243c49';GOLD='#edd39a';PAPER='#f5e8c6';WOOD='#996d4c';TEAL='#447e83'
def star(c,x,y,r,fill,outline=None):
    pts=[]
    for i in range(10):
        a=-math.pi/2+i*math.pi/5
        d=r if i%2==0 else .44*r
        pts.append((x+d*math.cos(a),y+d*math.sin(a)))
    c.polygon(pts,fill,outline=outline)
def lamp(c,x,y,scale=1,lit=True):
    def pt(a,b):return (x+a*scale,y+b*scale)
    c.polygon([pt(-7,19),pt(7,19),pt(12,24),pt(-12,24)],WOOD,outline=INK,width=2)
    c.rectangle((*pt(-10,-13),*pt(10,19)), '#f2cf82' if lit else '#64878b',outline=INK,width=2)
    c.polygon([pt(-14,-13),pt(0,-22),pt(14,-13)],'#54706c',outline=INK,width=2)
    c.stroke([pt(-7,-10),pt(-7,14)],'#fff1ba' if lit else '#91b0ac',width=2)
    c.stroke([pt(7,-10),pt(7,14)],INK,width=1)
def envelope(c,x,y,scale=1):
    def pt(a,b):return(x+a*scale,y+b*scale)
    c.polygon([pt(-28,-18),pt(28,-18),pt(28,18),pt(-28,18)],PAPER,outline=INK,width=2)
    c.stroke([pt(-28,-18),pt(0,3),pt(28,-18)],'#af9571',width=1)
    c.rectangle((*pt(12,-13),*pt(23,-3)),'#b66a55',outline='#785342')
    star(c,-0+x,7+y,5*scale,'#c59557')
def frog(c,x,y,gaze=1,coat='#b27653',hand=None):
    c.ellipse((x-31,y+38,x+34,y+48),'#344e53')
    c.ellipse((x-28,y+30,x-7,y+46),'#4d7562',outline=INK,width=2)
    c.ellipse((x+7,y+30,x+28,y+46),'#4d7562',outline=INK,width=2)
    c.ellipse((x-26,y-1,x+26,y+38),coat,outline=INK,width=2)
    c.stroke([(x,y+5),(x,y+33)],'#6a5645',width=2)
    for yy in [13,24]:c.ellipse((x-2,y+yy-2,x+2,y+yy+2),GOLD)
    c.ellipse((x-33,y-35,x+33,y+6),'#8da77a',outline=INK,width=2)
    for dx in [-18,18]:
        c.ellipse((x+dx-12,y-46,x+dx+12,y-24),'#bac58b',outline=INK,width=2)
        c.ellipse((x+dx-7,y-42,x+dx+7,y-27),PAPER)
        xx=x+dx+gaze*3;c.ellipse((xx-3,y-38,xx+3,y-28),INK)
    c.stroke([(x-11,y-9),(x,y-5),(x+12,y-9)],INK,width=1)
    c.ellipse((x-24,y-13,x-16,y-8),'#cf9b83');c.ellipse((x+16,y-13,x+24,y-8),'#cf9b83')
    if hand:
        hx,hy=hand;c.stroke([(x+20,y+13),(x+26,y+19),(hx,hy)],INK,width=9);c.stroke([(x+20,y+13),(x+26,y+19),(hx,hy)],coat,width=6);c.ellipse((hx-5,hy-5,hx+5,hy+5),'#aab886',outline=INK)
def owl(c,x,y):
    c.ellipse((x-28,y+39,x+28,y+47),'#324d51')
    c.ellipse((x-26,y-10,x+26,y+38),'#96866b',outline=INK,width=2)
    c.ellipse((x-15,y+4,x+15,y+35),'#d9c194')
    c.polygon([(x-28,y-37),(x-18,y-47),(x-5,y-38),(x+24,y-44),(x+31,y-27)],'#796b5c',outline=INK)
    c.ellipse((x-31,y-39,x+31,y+4),'#ad9679',outline=INK,width=2)
    for dx in (-14,14):
        c.ellipse((x+dx-13,y-31,x+dx+13,y-5),PAPER,outline=INK)
        c.ellipse((x+dx-5,y-23,x+dx+5,y-13),INK)
    c.polygon([(x-4,y-8),(x+5,y-8),(x,y)],'#b7874c',outline=INK)
    for xx in [-8,8]:c.ellipse((x+xx-5,y+33,x+xx+5,y+39),GOLD,outline=INK)
def harbor(c):
    c.add_layer('Evening sky and distant town');c.gradient((0,0),(0,172),('#344f68','#adc1b7'))
    c.ellipse((355,23,395,63),'#f4e5b8')
    for x,h,width in [(9,36,35),(49,24,36),(82,47,34),(128,25,44),(173,38,33),(205,18,39)]:
        c.rectangle((x,148-h,x+width,149),'#526f77')
        c.polygon([(x-3,148-h),(x+width/2,136-h),(x+width+3,148-h)],'#405d6c')
        c.rectangle((x+8,155-h,x+14,163-h),'#e0bc83')
    c.add_layer('Harbor water')
    
    for y in range(149,270,4):
        t=(y-149)/121;rgb=tuple(round(a+(b-a)*t) for a,b in zip((102,143,147),(53,95,108)));c.rectangle((0,y,440,min(270,y+4)),'#%02x%02x%02x'%rgb)
    for x,y,l in [(12,164,60),(106,177,37),(170,156,51),(258,188,42),(360,165,58),(42,215,78),(150,233,48),(292,222,68),(374,250,50)]:
        c.stroke([(x,y),(x+l,y)],'#a3baad',width=2)
def desk():
    c=Canvas(W,H,'#baa07a');c.set_quality(1)
    c.add_layer('Post office wall');c.gradient((0,0),(0,H),('#b7cfbf','#d9b58c'))
    c.rectangle((15,17,155,122),'#c49169',outline=INK,width=2);c.rectangle((22,24,148,114),'#516e82')
    c.ellipse((112,32,135,55),'#e6d4a4');c.stroke([(82,24),(82,114)],WOOD,width=3);c.stroke([(22,72),(148,72)],WOOD,width=3)
    c.add_layer('Sorting shelves')
    c.rectangle((245,23,422,143),'#795941',outline=INK,width=2)
    for r in range(2):
        for col in range(4):
            x=254+40*col;y=32+49*r
            c.rectangle((x,y,x+33,y+39),'#4c5c54',outline='#9c7953')
            for k in range((col+r)%3+1):
                c.rectangle((x+4+k*5,y+12+k*3,x+25,y+32+k*2),PAPER,outline='#b69b75')
    c.add_layer('Counter and desk lamp')
    c.rectangle((0,173,440,270),'#72553f');c.polygon([(0,171),(440,164),(440,189),(0,200)],WOOD,outline=INK,width=2)
    for y in [221,253]:c.stroke([(4,y),(437,y-8)],'#a47a56',width=2)
    c.ellipse((30,160,100,180),'#aa7f56');lamp(c,68,135,1.1)
    c.add_layer('Moss the evening clerk');frog(c,181,134,1,hand=(244,157))
    c.add_layer('Letter and stamp');envelope(c,264,164,1.2)
    c.stroke([(257,178),(280,178)],'#bfa183',width=2)
    c.rectangle((244,161,251,170),'#ddbb79',outline='#95744d');c.polygon([(241,161),(247,157),(254,161)],'#9c825f');c.stroke([(247,171),(247,175)],'#95744d',width=1)
    return c
def pier():
    c=Canvas(W,H);c.set_quality(1);harbor(c)
    c.add_layer('Light station across the water')
    c.polygon([(324,152),(425,151),(441,181),(311,182)],'#5c7770',outline=INK)
    c.polygon([(355,74),(391,74),(407,157),(339,157)],'#d1c5a0',outline=INK,width=2)
    c.rectangle((354,54,391,80),'#e0b76c',outline=INK,width=2);c.polygon([(349,54),(373,38),(396,54)],'#55666b',outline=INK,width=2)
    c.stroke([(367,56),(367,79)],INK,width=2);c.stroke([(381,56),(381,79)],INK,width=2)
    c.add_layer('Pier walkway')
    c.polygon([(0,187),(333,150),(373,164),(142,270),(0,270)],WOOD,outline=INK,width=2)
    for x,y in [(8,199),(55,192),(108,184),(165,177),(216,170),(270,163),(315,157)]:
        c.stroke([(x,y),(x+54,min(y+66,270))],'#bd9066',width=2)
    for x,y in [(20,191),(82,185),(148,177),(220,168),(286,159),(335,153)]:
        c.rectangle((x-3,y-16,x+3,y+12),'#71533f',outline=INK)
    c.add_layer('Courier with letter');frog(c,121,189,1,coat='#9b6c59',hand=(181,214));envelope(c,194,211,.73)
    c.add_layer('Shimmer on water')
    for k in range(5):c.stroke([(360-k*6,192+k*9),(388+k*5,192+k*9)],'#cab786',width=2)
    return c
def room(ending):
    c=Canvas(W,H);c.set_quality(1)
    c.add_layer('Lantern room and broad window');c.gradient((0,0),(0,H),('#354c59','#677b75'))
    c.rectangle((33,23,407,159),'#a28463',outline=INK,width=2)
    c.rectangle((41,31,399,151),'#3d5d75')
    c.ellipse((322,44,353,75),'#e5d6ab')
    for y in [97,123,140]:c.stroke([(48,y),(397,y)],'#6d9094',width=1)
    c.stroke([(219,31),(219,150)],'#907a65',width=5)
    c.add_layer('Floor and table')
    c.rectangle((0,212,440,270),'#5e5649');c.polygon([(0,212),(440,212),(440,229),(0,232)],'#987457')
    c.ellipse((113,221,345,244),'#404d4d')
    c.rectangle((219,181,231,253),'#826346',outline=INK,width=2)
    c.rectangle((126,174,333,189),'#b28761',outline=INK,width=2)
    if ending:
        c.add_layer('Warm paper stars in the window');c.rectangle((225,42,390,143),'#cba975',outline='#6d6954',width=2)
        for x,y,r in [(245,58,10),(286,66,14),(337,55,8),(367,87,12),(251,117,14),(312,105,19),(346,127,9)]:
            star(c,x,y,r,'#f8edcb',outline='#f4dda2')
        c.stroke([(230,47),(385,47)],'#e0bb89',width=2)
        c.add_layer('Friends looking at the window');frog(c,107,186,1,coat='#b27653');owl(c,177,180);lamp(c,291,154,.85)
    else:
        c.add_layer('Clerk and lighthouse keeper');frog(c,87,187,1,coat='#b27653',hand=(143,189));owl(c,363,180);lamp(c,276,146,.8)
        c.add_layer('Unfolded paper with cutout holes')
        c.polygon([(163,112),(260,105),(268,170),(168,176)],PAPER,outline=INK,width=2)
        for x,y,r in [(177,126,5),(199,123,7),(235,118,5),(253,137,6),(181,154,7),(218,148,9),(248,157,5)]:star(c,x,y,r,'#536b70',outline='#ac9570')
        c.stroke([(213,112),(219,165)],'#bda783',width=1)
    return c
PAGES=[
('The address','The last letter in Moss’s tray had no house number. In the address box somebody had drawn a little yellow lamp, and beneath it they had written: For the light at the end of the pier.','A green frog in a rust-colored coat at a wooden sorting counter, holding a cream envelope. A lamp glows beside the dark evening window.'),
('The delivery','Moss tucked the letter under one arm and walked out to the harbor. Nobody was waiting at the end of the pier except the keeper, who wore his slippers in all weathers.','A frog with a small envelope walks the brown pier toward a pale light tower. Town roofs and wavering gold reflections lie across blue water.'),
('What was inside','“Letters are for people,” said the keeper. “I know,” said Moss, “but it seems this one is for a window.” Inside was a sheet of paper with seven crooked stars cut out of it. The keeper fetched a wooden clip.','The frog and an owl keeper stand on either side of a table. A pale unfolded sheet with star-shaped holes lies near a small lamp.'),
('A different kind of reply','They clipped the paper to the inside of the spare window, with the little electric lamp safely behind it. When evening came, seven crooked stars shone out across the harbor. Somewhere in town, someone looking up knew that their letter had arrived.','In the lighthouse window a warm paper screen glows with seven bright stars. The frog and owl stand together looking up at the light.')
]
if __name__=='__main__':
    data=[]
    for i,(c,(title,story,alt)) in enumerate(zip([desk(),pier(),room(False),room(True)],PAGES)):
        stem=f'plate-{i+1}'
        # independent native projects; retain all editable role layers.
        c.save(D/(stem+'.gpaint'));c.export(D/(stem+'.png'))
        recovered=Canvas.load(D/(stem+'.gpaint'));assert recovered.render()==c.render()
        pix=Image.open(D/(stem+'.png')).convert('RGBA').tobytes();assert pix==c.render()
        data.append({'title':title,'story':story,'alt':alt,'file':stem+'.png','project':stem+'.gpaint','layers':[l['name'] for l in c.layers],'rgba':hashlib.sha256(pix).hexdigest()})
    sheet=Image.new('RGB',(W*2,H*2))
    for i,d in enumerate(data):sheet.paste(Image.open(D/d['file']).convert('RGB'),(i%2*W,i//2*H))
    sheet.save(D/'contact.png')
    (D/'pages.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
    print('Native art and PNGs matched:',[(x['title'],len(x['layers'])) for x in data])
