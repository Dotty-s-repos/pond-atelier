"""Curate the four original Pocket Pals projects into a reproducible offline shelf."""
from pathlib import Path
from hashlib import sha256
from base64 import b64encode
import json, html, zipfile
HERE=Path(__file__).resolve().parent
ROOT=HERE.parent
PROJECTS=[
 ("01 / Meet", "The field guide", "pocket-pals", "guide.html", "Rillcap and three friends. Inspect their six colour-role layers and try alternate palettes.", "rillcap", "216daf1ac7f45ac5aee280d30f4f1d2ad6d7d05d96bcaa701840708fd0f8e503"),
 ("02 / Play", "Lost Postcards", "pal-postcards", "play.html", "Three little garden pictures to recover from terrain, tally marks and spatial clues.", "cupwinkle", "5f2fd503ab2bbb982f11b9544c1bed9a5f3103a09545703c4e841ee37a2782bd"),
 ("03 / Make", "Postcard Press", "postcard-press", "press.html", "Paint a garden; let the press find the fewest clues needed for your own puzzle.", "siltseed", "15618d91c615e919b05e5d02e206e650e8b3d9455c7a347290e79100302dd524"),
 ("04 / Listen", "Four Pocket Pals", "pocket-pals-music", "listen.html", "A 16-second, four-voice original miniature. Hear each pal alone and then all together.", "wickflutter", "3008f45f19d2b80d5483cbcc61df27c5c78d0656eced01e0c631a85abe9feaa6")
]
def sha(data):return sha256(data).hexdigest()
def build():
    files={}
    records=[]
    cards=[]
    for label,title,folder,page,desc,pal,expected in PROJECTS:
        source=ROOT/(folder+"-prepared")
        assert sha((source/page).read_bytes())==expected,folder
        for f in sorted(source.iterdir()):
            assert f.is_file() and not f.is_symlink(),f
            files[f'{folder}/{f.name}']=f.read_bytes()
        pic=files['pocket-pals/'+pal+'-normal.png']
        alt=pal.title()
        uri='data:image/png;base64,'+b64encode(pic).decode()
        cards.append(f'<article><img alt="{alt}" width="96" height="96" src="{uri}"><div><div class="step">{html.escape(label)}</div><h2><a href="../{folder}/{page}">{html.escape(title)}</a></h2><p>{html.escape(desc)}</p></div></article>')
        records.append(dict(title=title,path=f'{folder}/{page}',sha256=expected,files=sum(k.startswith(folder+'/') for k in files)))
    css="""*{box-sizing:border-box}body{margin:0;background:#182f30;color:#fef7df;font:1rem/1.55 system-ui,sans-serif}main{max-width:1100px;margin:auto;padding:clamp(1.1rem,4vw,3rem)}header{padding:2rem 1rem 1.4rem;border-block:1px solid #52736b}h1{font-size:clamp(2.4rem,7vw,4rem);letter-spacing:-.04em;line-height:1;margin:.6rem 0 1rem;color:#f7e3a0}h2{margin:.2rem 0;font-size:1.5rem}p{margin:.25rem 0 .6rem}.eyebrow,.step{font-size:.85rem;text-transform:uppercase;letter-spacing:.15em;color:#b3d3c5;font-weight:700}section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin:1.4rem 0}article{display:flex;align-items:center;gap:.8rem;padding:1rem;background:#264345;border:1px solid #5d8178;border-radius:1rem;min-width:0}article img{image-rendering:pixelated;background:#183436;border:1px solid #52736b;border-radius:.7rem;flex:none}a{color:#ffdf82;text-decoration-thickness:2px;text-underline-offset:4px}a:hover{color:white}a:focus-visible{outline:3px solid white;outline-offset:4px;border-radius:2px}footer{border-top:1px solid #52736b;padding-top:1.2rem;color:#b3d3c5}footer strong{color:#fff5d0}@media(max-width:700px){section{grid-template-columns:1fr}}@media(max-width:345px){article{flex-direction:column;align-items:flex-start}}"""
    index='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pond Pocket Pals • The little shelf</title><style>'+css+'</style></head><body><main><header><div class="eyebrow">A tiny offline collection · 4 stops</div><h1>Pond Pocket Pals</h1><p>Four little creatures, one shared garden. Meet the cast, solve their postcards, make your own, and listen to their original quartet.</p></header><section aria-label="Four companion projects">'+''.join(cards)+'</section><footer><p><strong>Offline:</strong> each stop opens its own page. Use your browser’s Back button to return; no account or connection is needed. Music only plays when you choose to listen.</p><p>The sprite guide and score include editable native sources in the complete folder collection. Nothing here submits a score or sends a message.</p></footer></main></body></html>\n'
    files['pocket-pals-shelf/index.html']=index.encode()
    readme=("# Pond Pocket Pals — complete offline collection\n\nExtract all files, then open pocket-pals-shelf/index.html. Keep all five sibling folders together.\n\nFour companions contain original art, three logic puzzles, puzzle authoring and an original four-voice miniature. All source files and native GPT Paint/GPT Studio documents are included.\n\nThis package contains the exact staged builds; desktop Chrome checks for these pages are pending. The source files have not been modified by this collection.\n")
    files['START-HERE.md']=readme.encode()
    manifest={"format":1,"entry":"pocket-pals-shelf/index.html","projects":records,"files":[{"path":k,"bytes":len(b),"sha256":sha(b)} for k,b in sorted(files.items())]}
    manifest_bytes=(json.dumps(manifest,indent=2,ensure_ascii=False)+'\n').encode()
    files['manifest.json']=manifest_bytes
    (HERE/'index.html').write_bytes(index.encode())
    (HERE/'manifest.json').write_bytes(manifest_bytes)
    with zipfile.ZipFile(HERE/'pond-pocket-pals.zip','w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for k,b in sorted(files.items()):
            i=zipfile.ZipInfo(k,date_time=(2026,12,26,0,0,0))
            i.compress_type=zipfile.ZIP_DEFLATED;i.external_attr=0o100644 << 16
            z.writestr(i,b,compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
    print(len(files),'archive files',sum(map(len,files.values())),'uncompressed bytes')
if __name__=='__main__':build()
