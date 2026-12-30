from pathlib import Path, PurePosixPath
from html.parser import HTMLParser
from hashlib import sha256
from base64 import b64decode
import zipfile, json, posixpath, subprocess, sys
D=Path(__file__).resolve().parent
R=D.parent
sha=lambda b:sha256(b).hexdigest()
class Page(HTMLParser):
    def __init__(self):super().__init__();self.refs=[];self.images=[];self.controls=[];self.audio=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        for field in ('href','src','poster','data','srcset'):
            if field in a:self.refs.append((tag,field,a[field]))
        if tag=='img':self.images.append(a)
        if tag=='a':self.controls.append(a)
        if tag=='audio':self.audio.append(a)
old={p:sha((D/p).read_bytes()) for p in ('index.html','manifest.json','pond-pocket-pals.zip')}
subprocess.run([sys.executable,str(D/'build.py')],check=True)
assert old=={p:sha((D/p).read_bytes()) for p in old}
with zipfile.ZipFile(D/'pond-pocket-pals.zip') as z:
    assert z.testzip() is None
    assert len(z.namelist())==len(set(z.namelist()))
    assert all(not PurePosixPath(p).is_absolute() and '..' not in PurePosixPath(p).parts for p in z.namelist())
    m=json.loads(z.read('manifest.json'))
    assert z.read('manifest.json')==(D/'manifest.json').read_bytes()
    assert len(m['files'])+1==len(z.namelist())
    for f in m['files']:
        b=z.read(f['path']);assert len(b)==f['bytes'] and sha(b)==f['sha256']
        group,name=f['path'].split('/',1) if '/' in f['path'] else ('','')
        if group and group!='pocket-pals-shelf': assert b==(R/(group+'-prepared')/name).read_bytes()
    launcher=Page();launcher.feed(z.read(m['entry']).decode())
    assert len(launcher.controls)==4 and len(launcher.images)==4 and not launcher.audio
    for image,pal in zip(launcher.images,['rillcap','cupwinkle','siltseed','wickflutter']):
        assert image['alt']==pal.title()
        assert b64decode(image['src'].split(',')[1])==z.read(f'pocket-pals/{pal}-normal.png')
    pp=[dict(path=m['entry'],sha256=old['index.html'])]+m['projects']
    nlocal=ndata=0
    for record in pp:
        path=record['path'];raw=z.read(path);assert sha(raw)==record['sha256']
        p=Page();p.feed(raw.decode())
        assert not any('autoplay' in a for a in p.audio)
        for tag,field,value in p.refs:
            if value.startswith('data:'):
                if value.startswith('data:audio/'):
                    assert path=='pocket-pals-music/listen.html'
                    assert b64decode(value.split(',')[1])==z.read('pocket-pals-music/pocket-pals.mp3')
                ndata+=1;continue
            if not value or value.startswith('#'):continue
            assert ':' not in value and not value.startswith('/'),(path,value)
            target=posixpath.normpath(posixpath.join(posixpath.dirname(path),value.split('#')[0]))
            assert target in z.namelist(),(path,target)
            nlocal+=1
    print(f'{len(z.namelist())} ZIP entries verified; all {len(m["files"])} manifest content hashes match. {nlocal} local links and {ndata} static embedded assets resolved; exact MP3 verified.')
    print('Four project pages:',[(r['path'],r['files']) for r in m['projects']])
print('Byte-identical second build:',old)
