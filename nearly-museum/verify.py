from pathlib import Path
from PIL import Image
from gpt_paint import Canvas
from hashlib import sha256
from base64 import b64decode
import json,re
D=Path(__file__).parent
rooms=json.loads((D/'art/rooms.json').read_text())
html=(D/'index.html').read_text()
data=json.loads(re.search(r'globalThis.MUSEUM_ART=(\{.*?\});\n',html).group(1))
assert len(data)==5
pixels=0
for room in rooms:
 p=D/'art'/room['file']; native=D/'art'/room['project']
 img=Image.open(p).convert('RGBA')
 assert img.size==(480,270)
 rgba=img.tobytes()
 assert sha256(rgba).hexdigest()==room['rgba_sha256']
 canvas=Canvas.load(native)
 assert canvas.render()==rgba and [x['name'] for x in canvas.layers]==room['layers']
 assert len(room['layers'])==6
 assert data[room['id']]['alt']==room['alt']
 assert b64decode(data[room['id']]['src'].split(',',1)[1])==p.read_bytes()
 pixels+=img.width*img.height
print('Verified',pixels,'RGBA pixels, 5 embedded PNGs, 5 editable six-layer native projects.')
