/* Controllo di coerenza del prontuario: gira a ogni ricostruzione (build.py).
   Non blocca la build: stampa gli avvisi e li salva in verifica.txt. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const S = path.join(__dirname, '..', 'src');
const src = ['dati.js','novita.js','dati-ricettive.js','correzioni.js','diciture.js','spettacolo.js'].map(f => fs.readFileSync(path.join(S,f),'utf8')).join('\n');
const ctx = {console:{log(){},warn(){}}}; vm.createContext(ctx);
vm.runInContext(src + '\n;this.VOCI=VOCI;this.SEZIONI=SEZIONI;this.NOVITA=NOVITA;', ctx);
const V = ctx.VOCI, oggi = new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Rome', year:'numeric', month:'2-digit', day:'2-digit'}).format(new Date());
const avvisi = [], add = (id, m) => avvisi.push(`[${id}] ${m}`);
const num = s => parseFloat(String(s).replace(/\./g,'').replace(',','.'));
const euro = n => n.toFixed(2);

const ids = new Set();
for (const v of V){
  if (ids.has(v.id)) add(v.id, 'id duplicato'); ids.add(v.id);
  for (const k of ['titolo','descr','violata','sanzionatoria','edittale','pmr','verbale','stato'])
    if (!v[k] && v[k] !== '') add(v.id, `manca il campo ${k}`);
  if (!['ok','uff','ver'].includes(v.stato)) add(v.id, `stato sconosciuto: ${v.stato}`);
  if (!ctx.SEZIONI.find(s => s.id === v.sez)) add(v.id, `sezione inesistente: ${v.sez}`);
  // testo del verbale
  if ((v.verbale === 'VV' || v.verbale === 'CC') && !v.testo && !/generico$/.test(v.id) && !/nessuna sanzione|non si fa verbale/i.test((v.note||'')+(v.sanzionatoria||'')))
    add(v.id, 'testo del campo del verbale vuoto');
  if (v.testo){
    if (/[a-zàèéìòù]/.test(v.testo)) add(v.id, 'testo del verbale con minuscole o lettere accentate');
    if (v.testo.length > 520) add(v.id, `testo del verbale lungo (${v.testo.length} caratteri, limite indicativo 450)`);
  }
  // misura ridotta art. 16: controlla le voci con un solo range "€ a – € b"
  const m = /^€\s*([\d.,]+)\s*–\s*€\s*([\d.,]+)\s*$/.exec(v.edittale||'');
  const p = /€\s*([\d.,]+)/.exec(v.pmr||'');
  if (m && p && v.verbale !== 'CC' && !/202|C\.d\.S|minimo, art|fissata dalla norma|5\/10/i.test(v.pmr)){
    const a = num(m[1]), b = num(m[2]), atteso = Math.min(a*2, Math.round(b/3*100)/100), dato = num(p[1]);
    if (Math.abs(atteso - dato) > 0.011) add(v.id, `misura ridotta ${euro(dato)} diversa da quella dell'art. 16 (${euro(atteso)}) — controlla se c'è una norma speciale`);
  }
  // ordinanze scadute
  if (v.vigenza && v.vigenza.al && v.vigenza.al >= oggi){
    const giorni = Math.round((new Date(v.vigenza.al) - new Date(oggi)) / 864e5);
    if (giorni <= 7) add(v.id, `ordinanza in scadenza tra ${giorni} giorni (${v.vigenza.al}): controlla il rinnovo`);
  }
}
// novità: id unici, data valida, schede esistenti
const idn = new Set();
for (const n of ctx.NOVITA){
  if (idn.has(n.id)) add('novità '+n.id, 'id duplicato'); idn.add(n.id);
  if (!/^\d{4}-\d\d-\d\d$/.test(n.dal||'')) add('novità '+n.id, 'data non valida');
  if (!n.titolo || !n.testo) add('novità '+n.id, 'manca titolo o testo');
  if (!(n.schede||[]).length) add('novità '+n.id, 'nessuna scheda collegata');
  for (const x of n.schede||[]) if (!ids.has(x)) add('novità '+n.id, `scheda inesistente: ${x}`);
}
// stessa sanzionatoria, importi diversi
const per = {};
for (const v of V){ const k = ((v.violata||'')+' | '+(v.sanzionatoria||'')).toUpperCase().replace(/\s+/g,' ').trim(); if (k.length>8) (per[k] = per[k]||[]).push(v); }
for (const [k, vs] of Object.entries(per)){
  const ed = [...new Set(vs.map(v => v.edittale))];
  if (ed.length > 1) avvisi.push(`[${vs.map(v=>v.id).join(', ')}] stessa sanzionatoria «${k}» con importi diversi: ${ed.join(' | ')}`);
}
const ver = V.filter(v => v.stato==='ver').length;
const testo = `Controllo di coerenza ${oggi}: ${V.length} voci, ${ver} da verificare, ${avvisi.length} avvisi\n` + avvisi.map(a=>'- '+a).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, '..', 'verifica.txt'), testo);
console.log(testo);
