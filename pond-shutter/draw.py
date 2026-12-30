"""Original four-pose pixel story. No external assets."""
import json
from pathlib import Path
from math import sin, pi

W,H=32,24
COLORS={
    '.':'#b8e0d7','w':'#84c5c1','s':'#4b9b9b','l':'#376b55',
    'p':'#759e4a','g':'#9dce60','d':'#294e43','y':'#e9db8b',
    'e':'#fff8da','b':'#142b2c','r':'#f0a28c','x':'#f2ce75',
}
def pose(i):
    a=[['.']*W for _ in range(H)]
    def px(x,y,c):
        if 0<=x<W and 0<=y<H:a[y][x]=c
    def line(x0,x1,y,c):
        for x in range(x0,x1+1):px(x,y,c)
    def ellipse(cx,cy,rx,ry,c):
        for y in range(max(0,cy-ry),min(H,cy+ry+1)):
            for x in range(max(0,cx-rx),min(W,cx+rx+1)):
                if (x-cx)**2*ry**2+(y-cy)**2*rx**2<=rx**2*ry**2:px(x,y,c)
    # pond, reed silhouettes, and shallow bands
    for y in range(14,H):line(0,W-1,y,'w')
    for y,x0,x1 in [(15,1,7),(18,2,5),(20,23,30),(22,6,12),(23,25,29)]:
        line(x0,x1,y,'s')
    for y in range(6,15):
        px(2,y,'l');px(3,y,'l')
    for y in range(9,15):px(5,y,'l')
    line(1,3,6,'p');line(4,5,9,'p')
    ellipse(16,19,10,3,'l');ellipse(16,18,10,3,'p');line(10,20,17,'g')
    # four poses, stage handkerchief-sized frog on pad
    cx=[15,15,17,17][i]; cy=[14,12,8,14][i]
    ellipse(cx,cy+1,6,4,'d');ellipse(cx,cy+1,5,3,'g')
    ellipse(cx-4,cy-2,2,3,'d');ellipse(cx+4,cy-2,2,3,'d')
    ellipse(cx-4,cy-2,1,2,'g');ellipse(cx+4,cy-2,1,2,'g')
    ellipse(cx,cy,5,3,'g')
    if i==3:
        line(cx-5,cx-3,cy-2,'b');line(cx+3,cx+5,cy-2,'b')
    else:
        px(cx-4,cy-2,'e');px(cx+4,cy-2,'e')
        px(cx-3,cy-2,'b');px(cx+5,cy-2,'b')
    line(cx-2,cx+2,cy+2,'y')
    px(cx-3,cy+1,'r');px(cx+3,cy+1,'r')
    if i==2: # tongue and extended little feet
        line(cx+4,cx+8,cy,'r');px(cx+8,cy-1,'r')
        line(cx-8,cx-5,cy+5,'g');line(cx+5,cx+8,cy+5,'g')
    else:
        line(cx-5,cx-3,cy+4,'d');line(cx+3,cx+5,cy+4,'d')
    if i<3:
        fx,fy=[(26,5),(24,6),(25,7)][i]
        px(fx,fy,'b');px(fx-1,fy-1,'e');px(fx+1,fy-1,'e')
        px(fx-1,fy,'x')
    else:
        line(5,9,20,'e');line(22,26,19,'e');line(8,10,21,'s')
    return [''.join(row) for row in a]
obj={'title':'The Pond Shutter — a fly at the pond','width':W,'height':H,'palette':COLORS,
     'labels':['A fly approaches','Up on tiptoes','Jump!','Back to the lily pad'],
     'frames':[pose(i) for i in range(4)]}
Path(__file__).with_name('art').joinpath('frog.json').write_text(json.dumps(obj,indent=2,ensure_ascii=False)+'\n')
