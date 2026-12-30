"""Make a contact sheet from the exact cardinal projection data for visual inspection."""
from pathlib import Path
import json,subprocess
from PIL import Image,ImageDraw
d=Path(__file__).parent
s=json.loads(subprocess.check_output(['node','-e',"const S=require('./shadow'); console.log(JSON.stringify({cards:S.cards,views:S.views,colors:S.colors,material:S.material,directions:S.directions}))"],cwd=d,text=True))
im=Image.new('RGB',(1000,860),'#f4f1e4');draw=ImageDraw.Draw(im)
for i,c in enumerate(s['cards']):
 x=i%2*500;y=i//2*430;draw.rounded_rectangle((x+8,y+8,x+492,y+422),radius=14,fill='#fff')
 draw.text((x+250,y+30),s['directions'][i],anchor='mm',fill='#163c3c')
 for kind,grid in enumerate([c['grid'],s['views'][i]['normalized']]):
  scale=17;left=x+25+kind*235;top=y+80
  for r,row in enumerate(grid):
   for q,m in enumerate(row):
    color=(s['colors'][m] if kind else '#1c4a49') if m else '#f1eee4'
    box=(left+q*scale,top+r*scale,left+(q+1)*scale-1,top+(r+1)*scale-1)
    draw.rectangle(box,fill=color)
    if kind==0 and c['clue']['row']==r and c['clue']['col']==q:
     draw.rectangle(box,fill=s['colors'][c['clue']['material']],outline='#25232a',width=2)
  draw.text((left,top-18),'Shadow + sample' if kind==0 else 'Reference',fill='#163c3c')
 draw.text((x+250,y+365),f"Row {c['clue']['row']+1}, column {c['clue']['col']+1}: {s['material'][c['clue']['material']]}",anchor='mm',fill='#163c3c')
im.save(d/'shadow-gallery.png')
