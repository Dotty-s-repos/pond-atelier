from pathlib import Path
from PIL import Image
import io, json, base64, itertools
def uri(im):
    b=io.BytesIO();im.save(b,format='PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode('ascii')
def file_uri(path):return 'data:image/png;base64,'+base64.b64encode(Path(path).read_bytes()).decode('ascii')
cards=json.loads(Path('cards.json').read_text())
masks={};diff={};raw={}
for c in cards:
    c['src']=file_uri(c['png'])
    alpha=Image.open(c['png']).convert('RGBA').getchannel('A')
    if c['form'] in raw:assert alpha.tobytes()==raw[c['form']].tobytes()
    else:
        raw[c['form']]=alpha
        mask=Image.new('RGBA',alpha.size,'#45665c');mask.putalpha(alpha)
        masks[c['form']]=uri(mask)
for a,b in itertools.product(raw,repeat=2):
    ap,bp=list(raw[a].getdata()),list(raw[b].getdata())
    colors=[];counts={'onlyA':0,'onlyB':0,'shared':0}
    for x,y in zip(ap,bp):
        if x and y:colors.append((69,102,92,255));counts['shared']+=1
        elif x:colors.append((217,129,98,255));counts['onlyA']+=1
        elif y:colors.append((113,137,188,255));counts['onlyB']+=1
        else:colors.append((0,0,0,0))
    m=Image.new('RGBA',raw[a].size);m.putdata(colors)
    diff[a+'-'+b]={**counts,'src':uri(m)}
d={'cards':cards,'masks':masks,'diff':diff}
s=Path('template.html').read_text().replace('/* DATA */',json.dumps(d,separators=(',',':'),ensure_ascii=False)).replace('/* UI */',Path('ui.js').read_text())
Path('view.html').write_text(s)
Path('comparison.json').write_text(json.dumps({k:{n:v[n] for n in ('onlyA','onlyB','shared')} for k,v in diff.items()},indent=2)+'\n')
