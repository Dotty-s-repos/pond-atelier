from pathlib import Path
from html.parser import HTMLParser
import json,base64
d=Path(__file__).resolve().parent
class Parser(HTMLParser):
 def __init__(self):super().__init__();self.ids=set();self.data={};self.script_id=None;self.img=None;self.urls=[];self.tags=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs);self.tags.append(tag)
  if "id" in a:
   assert a["id"] not in self.ids
   self.ids.add(a["id"])
  if tag=="script":self.script_id=a.get("id")
  if tag=="img":self.img=a
  for k in ("src","href","action","poster"):
   if k in a:self.urls.append(a[k])
 def handle_endtag(self,tag):
  if tag=="script":self.script_id=None
 def handle_data(self,data):
  if self.script_id:self.data[self.script_id]=self.data.get(self.script_id,"")+data
p=Parser();p.feed((d/"read.html").read_text())
s=json.loads(p.data["story"]);assert s==json.loads((d/"story.json").read_text())
a=json.loads(p.data["plates"]);assert len(a)==3
for name,uri in a.items():
 assert uri.startswith("data:image/png;base64,")
 assert base64.b64decode(uri.split(",")[1],validate=True)==(d/name).read_bytes()
assert p.img["src"]==a[s["scenes"][s["start"]]["art"]]
assert p.img["alt"]==s["scenes"][s["start"]]["alt"]
assert p.img["width"]=="480" and p.img["height"]=="340"
assert p.urls==[p.img["src"]]
assert all(t not in p.tags for t in ("audio","video","iframe","link","form"))
assert "url(" not in (d/"reader.template.html").read_text()
print("Exact story, three embedded PNGs, initial plate and alt, unique IDs; no remote resource attributes")
