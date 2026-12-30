import pathlib,json,base64
p=pathlib.Path(__file__).resolve().parent
cards=json.loads((p/'cards.json').read_text())
cards=[{k:c[k] for k in ('title','grid','rows','cols','clues')} for c in cards]
assets=[['data:image/png;base64,'+base64.b64encode((p/f'{n}-{v}.png').read_bytes()).decode() for v in ('normal','shiny')] for n in ('rillcap','cupwinkle','wickflutter','siltseed')]
out=(p/'template.html').read_text().replace('/*DATA*/','const CARDS='+json.dumps(cards,separators=(',',':'))+';const SPRITES='+json.dumps(assets,separators=(',',':'))+';').replace('/*MODEL*/',(p/'model.js').read_text()).replace('/*UI*/',(p/'ui.js').read_text())
(p/'play.html').write_text(out)
