"""Render a separate static gallery from the exact Node projected polygons with Pillow."""
from PIL import Image,ImageDraw
import json,subprocess,pathlib
d=pathlib.Path(__file__).parent
script="""const W=require('./orbit'); console.log(JSON.stringify([W.next(W.base,'front'),W.base,W.next(W.base,'back'),W.next(W.base,'top')].map(v=>({label:W.describe(v),polygons:W.projected(v).map(f=>({p:f.p,c:f.color}))}))))"""
views=json.loads(subprocess.check_output(['node','-e',script],cwd=d,text=True))
im=Image.new('RGB',(1000,1060),'#eaf0e9');draw=ImageDraw.Draw(im)
for i,v in enumerate(views):
 x=i%2*500;y=i//2*530
 draw.rounded_rectangle((x+8,y+8,x+492,y+492),radius=14,fill='#d8e5dc')
 for p in v['polygons']:draw.polygon([(round(a+x),round(b+y)) for a,b in p['p']],fill=p['c'])
 draw.text((x+250,y+512),v['label'].split('. ')[0],anchor='mm',fill='#244a43')
im.save(d/'gallery.png')
