from pathlib import Path
import json
base=Path(__file__).parent
def read(p):return (base/p).read_text()
book=json.dumps(json.loads(read('story.json')),ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
out=read('template.html').replace('/* ANCHOR */',read('anchor.js')).replace('/* BOOK */',book).replace('/* READER */',read('reader.js'))
(base/'read.html').write_text(out)
