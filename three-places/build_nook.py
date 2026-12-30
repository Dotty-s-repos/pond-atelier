from pathlib import Path
d=Path(__file__).parent
page=(d/'nook.template.html').read_text()
for marker,src in [('<!--SCENE-->','scene.svg'),('/*ENGINE*/','room.js'),('/*UI*/','nook-ui.js')]:
    assert page.count(marker)==1
    s=(d/src).read_text()
    assert '</script' not in s.lower()
    page=page.replace(marker,s)
(d/'nook.html').write_text(page)
