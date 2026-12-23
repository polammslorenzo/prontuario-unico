# Unisce i sorgenti in un unico index.html consultabile offline
from pathlib import Path
s = Path('src')
html = (s/'template.html').read_text(encoding='utf-8')
import base64
font = [('Barlow',400,'b400'),('Barlow',500,'b500'),('Barlow',600,'b600'),('Barlow Semi Condensed',500,'s500'),('Barlow Semi Condensed',600,'s600')]
html = html.replace('/*FONT*/', ''.join(f'@font-face{{font-family:"{n}";font-weight:{w};font-display:block;src:url(data:font/woff2;base64,{base64.b64encode((s/"font"/(x+".woff2")).read_bytes()).decode()}) format("woff2")}}' for n,w,x in font), 1)
html = html.replace('/*STILE*/', (s/'stile.css').read_text(encoding='utf-8'), 1)
for k, f in [('DATI','dati.js'), ('RICETTIVE','dati-ricettive.js'), ('CORREZIONI','correzioni.js'), ('UNESCO','unesco-dati.js'), ('APP','app.js')]:
    js = (s/f).read_text(encoding='utf-8')
    if k == 'CORREZIONI': js += '\n' + (s/'diciture.js').read_text(encoding='utf-8') + '\n' + (s/'spettacolo.js').read_text(encoding='utf-8')
    if k == 'DATI': js += '\n' + (s/'novita.js').read_text(encoding='utf-8')
    js = js.replace('</script', '<\\/script')
    html = html.replace('/*'+k+'*/', js, 1)
app_doc = (s/'documenti.js').read_text(encoding='utf-8').replace('</script', '<\\/script')
import json, base64
reali = json.loads((s/'documenti-reali.json').read_text(encoding='utf-8'))
img = {}
for d in reali:
    for n in d['pagine']:
        k = f"{d['id']}-{n}"
        img[k] = 'data:image/webp;base64,' + base64.b64encode((s/'img'/(k+'.webp')).read_bytes()).decode()
app_doc = app_doc.replace('/*REALI*/[]', json.dumps(reali, ensure_ascii=False).replace('</', '<\\/'), 1)
app_doc = app_doc.replace('/*IMG*/{}', json.dumps(img), 1)
isp = (s/'ispezione.js').read_text(encoding='utf-8').replace('</script', '<\\/script')
html = html.replace('/*DOCUMENTI*/', app_doc + '\n' + isp, 1)
Path('index.html').write_text(html, encoding='utf-8')
print('index.html', len(html.encode()), 'byte')

# controllo di coerenza (non blocca la build)
import subprocess
subprocess.run(['node', 'strumenti/verifica.js'])
