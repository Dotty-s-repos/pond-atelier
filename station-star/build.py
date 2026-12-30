from pathlib import Path
import base64,html,re
p=Path(__file__).resolve().parent
story=(p/'story.md').read_text()
title,*chapters=re.split(r'\n## ',story.strip())
assert len(chapters)==3 and title.startswith('# ')
alts=[
'At twilight, a wooden station marked Fern Crossing stands beside a red railway signal. A small frog in a blue coat and rust scarf waits by the bench, where a yellow paper star rests. The room window is dim.',
'The same station at half past six, with warm gold light in the waiting room. The paper star hangs in the window instead of on the bench. Nell stands by the door; the railway signal stays red.',
'At seven, a tiny brown owl has reached the station, leaving footprints in the snow. Nell waits beside him near the lit doorway; the paper star remains in the golden window and the railway signal is still red.'
]
s='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Star for the Unscheduled Train</title>
<style>body{margin:0;background:#293d51;color:#f0e5ce;font:1rem/1.65 system-ui,sans-serif}main{max-width:750px;margin:auto;padding:1.1rem}header{padding:1.2rem 0 1.4rem}h1{font:clamp(2.2rem,6vw,3.7rem)/1.05 Georgia,serif;margin:.25em 0}small{letter-spacing:.12em;text-transform:uppercase}nav{display:flex;flex-wrap:wrap;gap:.5rem;padding:1rem 0}nav a{background:#415970;color:#fff4de;padding:.55rem .7rem;border-radius:6px;text-decoration:none;border:1px solid #81909a}a:focus-visible{outline:3px solid #f7cc77;outline-offset:3px}article{background:#fff8e9;color:#263e50;border:2px solid #d3b68b;border-radius:13px;overflow:hidden;margin:0 0 1.1rem}article img{width:100%;height:auto;display:block}section{padding:1.2rem}h2{font:1.7rem Georgia,serif;margin:.2em 0 1em}p{margin:.8em 0}strong{color:#764b39}footer{padding:1rem 0;color:#d7e3e1}footer a{color:#ffe0a8}</style><main><header><small>A winter station story · three plates</small><h1>The Star for the Unscheduled Train</h1><p>One cancelled train, one spare star, one little waiting room.</p><nav aria-label="Chapters">'''
for i,ch in enumerate(chapters,1):s+=f'<a href="#chapter-{i}">{html.escape(ch.splitlines()[0])}</a>'
s+='</nav></header>'
for i,(ch,alt) in enumerate(zip(chapters,alts),1):
 lines=ch.splitlines();data=base64.b64encode((p/f'plate-{i}.png').read_bytes()).decode()
 s+=f'<article id="chapter-{i}"><img width="520" height="360" alt="{html.escape(alt,quote=True)}" src="data:image/png;base64,{data}"><section><h2>{html.escape(lines[0])}</h2>'
 for para in '\n'.join(lines[1:]).strip().split('\n\n'):
  para=html.escape(para.strip());para=re.sub(r'\*\*(.*?)\*\*',r'<strong>\1</strong>',para)
  s+='<p>'+para+'</p>'
 s+='</section></article>'
s+='<footer><p>Original illustrations made with GPT Paint. Silent, no automatic changes.</p><a href="#chapter-1">Back to the first chapter</a></footer></main></html>'
(p/'read.html').write_text(s)
