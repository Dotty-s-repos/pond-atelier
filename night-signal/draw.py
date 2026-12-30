"""Night Signal: original, silent, layered GPT Paint coastal loop."""
from pathlib import Path
from math import sin, cos, tau
from hashlib import sha256
import json
from gpt_paint import Canvas
from PIL import Image

D=Path(__file__).parent
W,H=480,300
N=16
TIMINGS=[180,130,110,100,100,110,130,180]*2
INK='#1f3545'
def make(i):
    a=tau*i/N
    c=Canvas(W,H,'#152d43');c.set_quality(2)
    c.add_layer('Twilight and moon')
    c.gradient((0,0),(0,220),('#182840','#637e85'))
    c.ellipse((47,25,101,79),'#f8d99e')
    c.ellipse((59,18,107,58),'#243b51')
    for x,y,r in [(14,21,1),(121,42,1),(159,17,2),(214,48,1),(250,29,1),(287,16,1),(350,24,1),(431,44,2),(455,17,1),(26,109,1)]:
        c.ellipse((x-r,y-r,x+r,y+r),'#dce2c4')
    c.add_layer('Distant islands and sea')
    c.polygon([(0,148),(37,131),(68,132),(98,146),(129,150),(164,137),(191,146),(235,154),(280,150),(320,161),(480,157),(480,200),(0,200)],'#405d6c')
    c.rectangle((0,171,W,H),'#264d62')
    for yy in range(171,H,3):
        t=(yy-171)/(H-171);rgb=tuple(round(a+(b-a)*t) for a,b in zip((51,91,112),(23,60,80)))
        c.rectangle((0,yy,W,min(H,yy+3)),'#%02x%02x%02x'%rgb)
    for k,(x,y,n) in enumerate([(14,188,49),(82,202,65),(181,183,34),(225,197,62),(18,224,53),(132,239,58),(258,254,48),(41,277,73),(193,286,41),(332,280,51),(420,264,42)]):
        dx=round(5*sin(a+k*.7))
        c.stroke([(x+dx,y),(x+n+dx,y)],'#426e7b',width=2)
    c.add_layer('Moving light reflected on the water')
    # Impressionistic strokes, not a physically calibrated reflection.
    strength=.35+.65*abs(cos(a));gx=290+140*cos(a)
    for k in range(10):
        y=183+k*11
        width=round((5+k*3)*strength)
        x=round(gx+(8+k)*sin(a+k*.9))
        c.stroke([(x-width,y),(x+width,y)],'#edc887',width=2+(k%2))
    c.configure(opacity=.32+.18*cos(a)**2)
    c.add_layer('Sweeping lantern halo')
    # A two-dimensional silhouette of a light turning through the scene.
    x,y=341,104
    extend=154*cos(a);lift=16*sin(a)
    for s,op in [(1.0,.17),(.66,.17),(.28,.22)]:
        c.add_layer('Beam '+str(s))
        c.polygon([(x-4,y-2),(x+extend,y+lift-43*s),(x+extend,y+lift+43*s),(x+4,y+2)],'#ffe1a0')
        c.configure(opacity=op)
    c.add_layer('Rock and ledge')
    c.polygon([(281,251),(302,218),(319,209),(327,188),(361,180),(391,190),(420,209),(450,216),(480,238),(480,300),(272,300)],'#263f49',outline=INK,width=2)
    c.polygon([(291,256),(319,224),(347,216),(361,195),(382,200),(411,224),(452,236),(480,264),(480,300),(278,300)],'#405754')
    for p in [[(306,264),(323,251),(344,246)],[(360,239),(379,228),(397,235)],[(410,267),(434,255),(458,259)],[(282,289),(317,283),(341,285)]]:
        c.stroke(p,'#647365',width=3)
    c.add_layer('Lighthouse masonry')
    c.polygon([(320,191),(328,118),(354,118),(362,191)],'#edddba',outline=INK,width=2)
    c.polygon([(344,118),(354,118),(362,191),(349,191)],'#a8afa2')
    c.polygon([(325,145),(357,145),(359,158),(323,158)],'#c37359',outline=INK,width=1)
    c.rectangle((337,174,345,190),'#38505a',outline=INK,width=2)
    for y in [128,166]:
        c.rectangle((337,y,344,y+8),'#567175',outline=INK,width=1)
    c.rectangle((319,114,363,121),'#40565d',outline=INK,width=2)
    c.add_layer('Lantern house and turning shutter')
    c.rectangle((326,94,356,114),'#f6c77b',outline=INK,width=2)
    # Visible glowing aperture follows phase; dark jambs frame it.
    w=3+round(16*abs(cos(a)));cx=341+round(5*sin(a))
    c.rectangle((cx-w/2,97,cx+w/2,111),'#fff2bc')
    c.stroke([(331,95),(331,113)],INK,width=2);c.stroke([(351,95),(351,113)],INK,width=2)
    c.polygon([(321,94),(341,79),(361,94)],'#b86857',outline=INK,width=2)
    c.stroke([(341,80),(341,74)],INK,width=2);c.ellipse((338,71,344,77),'#e5ca86',outline=INK)
    for xx in [315,324,333,342,351,360,367]:
        c.stroke([(xx,110),(xx,117)],'#314958',width=1)
    c.stroke([(315,111),(367,111)],'#314958',width=2)
    c.add_layer('Near rocks and foamy tide')
    for x,y,w in [(287,279,32),(344,271,30),(399,287,48)]:
        c.stroke([(x,y),(x+w//2,y+2),(x+w,y)],'#9aada3',width=2)
    return c

def main():
    master=Canvas(W,H,'#0000');master.set_quality(2);data=[]
    for i in range(N):
        c=make(i)
        master.layers=c.layers;master.active=c.active
        master.add_frame(TIMINGS[i],capture=True)
        name=f'frame-{i:02d}.png';c.export(D/name)
        data.append({'frame':i,'image':name,'duration':TIMINGS[i],'rgba':sha256(c.render()).hexdigest(),'layers':[l['name'] for l in c.layers]})
    master.layers=make(0).layers;master.active=0;master.set_loop(0)
    master.save(D/'night-signal.gpaint');master.export_animation(D/'night-signal.apng')
    master.contact_sheet(D/'poses.png',columns=4)
    (D/'frames.json').write_text(json.dumps({'title':'Night Signal','size':[W,H],'frames':data,'total_ms':sum(TIMINGS)},indent=2)+'\n')
    print('Rendered',N,'frames,',sum(TIMINGS),'ms')
if __name__=='__main__':main()
