from pathlib import Path
import json,base64
d=Path(__file__).resolve().parent
def image(f):return 'data:image/png;base64,'+base64.b64encode((d/f).read_bytes()).decode()
images={mode:[image(f'{mode}-{a:03d}.png') for a in (45,135,225,315)] for mode in ('contact','hover')}
data=json.loads((d/'cells.json').read_text());foot={(x,z) for x,y,z,m in data['snail'] if y==1}
rects=[]
for z in range(6):
 for x in range(11):rects.append(f'<rect x="{x*40}" y="{z*40}" width="40" height="40" fill="{("#c58352" if (x,z) in foot else "#487c83")}"/>')
s=(d/'template.html').read_text().replace('INITIAL',images['contact'][0]).replace('IMAGES',json.dumps(images,separators=(',',':'))).replace('REPORT',(d/'check.json').read_text()).replace('CELLS',''.join(rects))
(d/'view.html').write_text(s)
