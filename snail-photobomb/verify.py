from PIL import Image
from pathlib import Path
import json, hashlib
from gpt_paint import Canvas
d=json.loads(Path('art.json').read_text())
im=Image.open('garden.png').convert('RGBA')
assert im.size==(720,300)
assert im.tobytes()==Canvas.load('garden.gpaint').render()
canvas=Image.new('RGBA',im.size)
for f in d['frames']:
    a=Image.open(f['file']).convert('RGBA')
    assert a.size==(320,300)
    assert a.tobytes()==im.crop((f['start'],0,f['start']+320,300)).tobytes()
    assert hashlib.sha256(a.tobytes()).hexdigest()==f['rgba']
    canvas.paste(a,(f['start'],0))
for i in [1,2]:
    a=Image.open(f'postcard-{i}.png').convert('RGBA')
    b=Image.open(f'postcard-{i+1}.png').convert('RGBA')
    assert a.crop((200,0,320,300)).tobytes()==b.crop((0,0,120,300)).tobytes()
assert canvas.tobytes()==im.tobytes()
print('Reopened native illustration, all 216,000 original pixels, 72,000 overlapping pixels and exact recomposition verified.')
