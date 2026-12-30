from pathlib import Path
import json
from PIL import Image,ImageChops
d=Path(__file__).resolve().parent
s=json.loads((d/"story.json").read_text())
scenes=s["scenes"]
seen=set(); endings=[]
def walk(key,path):
 assert key not in path
 assert key in scenes
 seen.add(key)
 q=scenes[key]
 assert q["heading"] and q["alt"] and all(q["body"])
 assert (d/q["art"]).is_file()
 assert (d/q["art"].replace(".png",".gpaint")).is_file()
 assert len(set(x["label"] for x in q["choices"]))==len(q["choices"])
 if not q["choices"]:endings.append(path+[key])
 for x in q["choices"]:walk(x["to"],path+[key])
walk(s["start"],[])
assert seen==set(scenes) and len(endings)==2
base=Image.open(d/"counter.png").convert("RGBA")
assert base.size==(480,340)
for k in ("winter","summer"):
 art=Image.open(d/(k+".png")).convert("RGBA")
 assert art.size==base.size
 bounds=ImageChops.difference(base.convert("RGB"),art.convert("RGB")).getbbox()
 n=sum(a!=b for a,b in zip(base.getdata(),art.getdata()))
 assert bounds==(68,189,258,305)
 print(k,n,"changed pixels; everything outside the picture frame stays identical")
print("2 distinct terminal paths",endings)
