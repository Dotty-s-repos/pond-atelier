from pathlib import Path
from html.parser import HTMLParser
from PIL import Image,ImageChops
import base64,re
p=Path(__file__).resolve().parent
class Inspect(HTMLParser):
 def __init__(self):super().__init__();self.images=[];self.links=[];self.ids=[];self.text=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.append(a['id'])
  if tag=='img':self.images.append(a)
  if tag=='a':self.links.append(a['href'])
 def handle_data(self,s):self.text.append(s)
a=Inspect()
t=(p/'read.html').read_text();a.feed(t)
assert len(a.images)==3 and len(a.links)==4
for i,img in enumerate(a.images,1):
 assert img['src'].startswith('data:image/png;base64,')
 assert base64.b64decode(img['src'].split(',',1)[1])==(p/f'plate-{i}.png').read_bytes()
 assert img['alt'] and (img['width'],img['height'])==('520','360')
 assert '#chapter-'+str(i) in a.links and 'chapter-'+str(i) in a.ids
imgs=[Image.open(p/f'plate-{i}.png').convert('RGB') for i in range(1,4)]
# The track/signal/hills/light-independent roof should not wander.
assert all(ImageChops.difference(imgs[0].crop(box),im.crop(box)).getbbox() is None for im in imgs[1:] for box in [(0,0,220,130),(444,176,480,265),(0,315,520,360)])
text=' '.join(a.text)
for sentence in ['At six, a message came from the hill: snow had closed the railway.', 'She hung the spare star above the waiting-room window.', 'At seven, footprints appeared in the snow.']:assert sentence in text
assert text.index('At six, a message') < text.index('She hung the spare') < text.index('At seven, footprints')
assert not re.search(r'<(?:audio|video|script|iframe)\b',t)
print('Three exact embedded PNGs, four local chapter links, story order, stable sky/rail/signal and silent reader verified.')
