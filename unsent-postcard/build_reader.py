from pathlib import Path
import json,base64,html
d=Path(__file__).resolve().parent
story=json.loads((d/"story.json").read_text())
plates={n:"data:image/png;base64,"+base64.b64encode((d/n).read_bytes()).decode() for n in sorted({v["art"] for v in story["scenes"].values()})}
start=story["scenes"][story["start"]]
def j(v):return json.dumps(v,ensure_ascii=False,separators=(",",":")).replace("<","\\u003c")
subs={"__STORY__":j(story),"__PLATES__":j(plates),"__UI__":(d/"reader-ui.js").read_text(),
      "__OPENING_IMAGE__":plates[start["art"]],
      "__OPENING_ALT__":html.escape(start["alt"],quote=True),
      "__OPENING_HEADING__":html.escape(start["heading"]),
      "__OPENING_BODY__":"".join("<p>"+html.escape(p)+"</p>" for p in start["body"])}
template=(d/"reader.template.html").read_text()
for key,value in subs.items():
 assert template.count(key)==1
 template=template.replace(key,value)
(d/"read.html").write_text(template)
print("Self-contained",len(template.encode()),"bytes")
