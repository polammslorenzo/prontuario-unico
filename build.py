# Unisce i sorgenti in un unico index.html consultabile offline
from pathlib import Path
s = Path('src')
html = (s/'template.html').read_text(encoding='utf-8')
for k, f in [('DATI','dati.js'), ('RICETTIVE','dati-ricettive.js'), ('CORREZIONI','correzioni.js'), ('UNESCO','unesco-dati.js'), ('APP','app.js')]:
    js = (s/f).read_text(encoding='utf-8').replace('</script', '<\\/script')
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
