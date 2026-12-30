"""Original vector scenes: no external elements or generated image model."""
from pathlib import Path
import json,html
p=Path(__file__).parent
chapters=json.loads((p/'chapters.json').read_text())
INK='#192b37';GOLD='#e5b45e';BLUE='#82c6ce'
def rect(x,y,w,h,fill,rx=0):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"/>'
def circ(x,y,r,fill):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>'
def path(d,fill='none',stroke=INK,width=4):return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>'
def arc(x,y):
    return path(f'M{x} {y+70}v-45a25 25 0 0 1 50 0v45Z','#b9cbce',INK,3)
def umbrella(x,y):
    return path(f'M{x} {y}q38 -48 76 0Z','#cc854f',INK,3)+path(f'M{x+38} {y}v29q0 9 9 9',stroke='#d7cbac',width=4)
def lantern(x,y,lit=True):
    return rect(x,y,29,41,INK,4)+rect(x+5,y+8,19,26,GOLD if lit else '#73878d',3)+path(f'M{x+7} {y}q7 -15 15 0',stroke=INK,width=3)
def book(x,y):
    return path(f'M{x} {y}q31 -12 60 4q29 -16 60 -4v49q-31 -8 -60 6q-29 -14 -60 -6Z','#efe0b8',INK,3)+path(f'M{x+60} {y+4}v49',stroke='#97694b',width=2)
def scene(kind):
    walls=rect(0,0,480,260,'#203a4b')+rect(0,208,480,52,'#172c38')
    for i in range(8):walls+=path(f'M{i*70-10} 12l-12 35m20 32l-12 35',stroke='#416472',width=2)
    if kind=='key':
        return walls+rect(100,126,280,94,'#446778',9)+rect(80,194,320,27,'#7897a1',4)+umbrella(120,166)+circ(298,150,15,GOLD)+circ(298,150,6,'#446778')+path('M310 150h53v12h-10v-12m-12 0v9',stroke=GOLD,width=7)+circ(337,137,5,BLUE)
    if kind=='shelf':
        out=rect(0,0,480,260,'#42675b')+rect(25,25,430,190,'#2d4d46',8)
        for y in [90,146,202]:
            out+=rect(32,y,416,8,'#ba9567')
            for j,x in enumerate(range(44,425,25)):out+=rect(x,y-26+(j%3)*4,14,26-(j%3)*4,['#b37750','#e5c37d','#6cabaa','#9a8a9c'][j%4],2)
        out+=path('M55 221L117 35M78 221L140 35',stroke='#daae72',width=8)
        for y in range(67,210,29):out+=path(f'M{117-(y-35)/3} {y}h23',stroke='#daae72',width=5)
        return out+book(265,153)
    if kind=='clock':
        out=walls+circ(240,121,88,'#ba8354')+circ(240,121,76,'#d5bc83')
        for x,y in [(240,55),(297,88),(297,154),(240,187),(183,154),(183,88)]:out+=circ(x,y,5,INK)
        return out+path('M240 121v60',stroke='#367d9a',width=8)+circ(240,121,8,INK)
    if kind=='page':
        return rect(0,0,480,260,'#284e54')+rect(65,140,350,88,'#456c74',8)+book(178,139)+lantern(105,78,False)+circ(278,115,11,GOLD)+circ(278,115,4,'#284e54')+path('M288 115h39v10h-7v-10',stroke=GOLD,width=5)
    if kind=='door':
        out=walls
        for i in range(5):out+=arc(65+i*75,130)
        return out+path('M205 34l70 -9 32 90 -104 12Z','#f3d78e',INK,3)+path('M275 25v87l32 3',stroke='#9f6a42')+circ(250,60,12,'#f7edcb')+path('M218 94q25 -10 45 0',stroke=BLUE,width=4)
    out=walls+rect(70,38,340,162,'#42616e',12)+path('M89 38l151 -26 151 26',stroke='#97a7ac',width=5)
    for i in range(5):out+=lantern(104+i*63,95,True)
    return out+path('M105 231q135 -32 270 0q-135 34 -270 0Z','#34586d',INK,2)+lantern(225,211,True)+umbrella(12,198)
for c in chapters:
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="480" height="260" viewBox="0 0 480 260" role="img" aria-label="{html.escape(c["caption"],quote=True)}">'+scene(c['kind'])+'</svg>'
    (p/(c['kind']+'.svg')).write_text(svg)
