from pathlib import Path
from PIL import Image
import base64, json, io
D=Path(__file__).resolve().parent
def data(b,kind="image/png"):return "data:"+kind+";base64,"+base64.b64encode(b).decode()
def file(name,kind="image/png"):return data((D/name).read_bytes(),kind)
snow=json.loads((D/"snow.json").read_text())
flakes=Image.open(D/"flakes.png").convert("RGBA")
sprite_markup=[]
for i,f in enumerate(snow["flakes"]):
 x,y,r=f["x"],f["y"],f["radius"];n=2*r+1
 sprite=flakes.crop((x-r,y-r,x+r+1,y+r+1))
 b=io.BytesIO();sprite.save(b,format="PNG")
 sprite_markup.append(f'<image id="s{i}" x="{x-r}" y="{y-r}" width="{n}" height="{n}" href="{data(b.getvalue())}"/>')
subs={"STILL":file("pocket-snow.png"),"BASE":file("base.png"),"GLASS":file("glass.png"),"NATIVE":file("pocket-snow.gpaint","application/octet-stream"),"FLAKES":"".join(sprite_markup),"DATA":json.dumps(snow,separators=(",",":")),"MOTION":(D/"motion.js").read_text(),"UI":(D/"viewer-ui.js").read_text()}
page=(D/"viewer-template.html").read_text()
for k,v in subs.items():page=page.replace("@@"+k+"@@",v)
assert "@@" not in page
(D/"shake.html").write_text(page)
