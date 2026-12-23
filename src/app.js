/* Prontuario unico — logica della pagina. I dati sono in dati.js e unesco-dati.js */
(function(){
'use strict';
const $ = (s, r=document) => r.querySelector(s);
const main = $('#main');

function el(tag, attrs, ...kids){
  const e = document.createElement(tag);
  if (attrs) for (const [k,v] of Object.entries(attrs)){
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'on') for (const [ev,fn] of Object.entries(v)) e.addEventListener(ev, fn);
    else e.setAttribute(k, v);
  }
  for (const k of kids.flat()){
    if (k == null || k === false) continue;
    e.append(k.nodeType ? k : document.createTextNode(String(k)));
  }
  return e;
}


/* ---------- icone (SVG a tratto) ---------- */
const ICO = {
  casa:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
  sole:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  luna:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  gen:'<path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0zM8 21h8"/>',
  comm:'<path d="M3 9l1.5-5h15L21 9M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8M10 21v-5h4v5"/>',
  somm:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
  ric:'<path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 14h18M3 18v2M21 18v2M7 9V6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3"/>',
  unesco:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10h20L12 3z"/>',
  cap:'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
  alcol:'<path d="M8 3h8l-1 7a3 3 0 0 1-6 0zM12 13v6M8 21h8"/>',
  ord:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  acu:'<path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  spett:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8"/>',
  suolo:'<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 12v8a2 2 0 0 0 4 0"/>',
  rpu:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  arte:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  doc:'<rect x="4" y="3" width="13" height="18" rx="2"/><circle cx="16" cy="15" r="3.5"/><path d="M18.5 17.5L21 20M8 8h5M8 12h3"/>',
  all:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5"/>',
  cerca:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  copia:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  freccia:'<path d="M15 18l-6-6 6-6"/>'
};
function ico(k, cls){
  const sp = document.createElement('span'); sp.className = 'ico '+(cls||'');
  sp.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICO[k]||'')+'</svg>';
  return sp;
}

/* ---------- vigenza ---------- */
/* Data di oggi sull'ora italiana (Europe/Rome), non UTC: dopo la mezzanotte italiana
   toISOString() restituiva ancora il giorno prima. */
function oggi(){
  try { return new Intl.DateTimeFormat('en-CA', {timeZone:'Europe/Rome', year:'numeric', month:'2-digit', day:'2-digit'}).format(new Date()); }
  catch(e){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
}
function fmtData(iso){ const [a,m,g]=iso.split('-'); return `${g}/${m}/${a}`; }
/* Data dell'accertamento scelta nella sezione ordinanze (vuota = oggi). Resta finché la pagina è aperta. */
let DATA_RIF = '';
function dataRif(){ return DATA_RIF || oggi(); }
function notte(d){ return fmtData(d[0]).slice(0,5)+' – '+fmtData(d[1]).slice(0,5); }
function statoVigenza(v){
  if (!v) return null;
  const t = dataRif(), alla = DATA_RIF ? ' il '+fmtData(DATA_RIF) : '';
  if (t < v.dal) return {cls:'b-fut', txt:(DATA_RIF ? 'Non ancora in vigore'+alla : 'Non ancora in vigore')+' (dal '+fmtData(v.dal)+')'};
  if (t > v.al)  return {cls:'b-scad', txt:(DATA_RIF ? 'Non in vigore'+alla+' (scaduta il ' : 'SCADUTA il ')+fmtData(v.al)+(DATA_RIF?')':'')};
  const dopo = (v.deroghe||[]).find(d => d[1] === t), sera = (v.deroghe||[]).find(d => d[0] === t);
  if (dopo) return {cls:'b-der', txt:'IN DEROGA'+alla+': non si applica nella notte '+notte(dopo)};
  if (sera) return {cls:'b-vig', txt:'In vigore'+alla+', ma in deroga dopo la mezzanotte (notte '+notte(sera)+')'};
  return {cls:'b-vig', txt:(DATA_RIF ? 'In vigore'+alla+' (fino al ' : 'In vigore fino al ')+fmtData(v.al)+(DATA_RIF?')':'')};
}

const STATI = {
  ok:  {cls:'b-ok',  txt:'Riscontrata sul testo'},
  uff: {cls:'b-uff', txt:'Fonte d\'ufficio'},
  ver: {cls:'b-ver', txt:'Da verificare'}
};

/* ---------- copia ---------- */
function copia(testo, btn){
  const fatto = () => { const o=btn.textContent; btn.textContent='Copiato ✓'; setTimeout(()=>btn.textContent=o, 1400); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(testo).then(fatto, ()=>fallback());
  else fallback();
  function fallback(){
    const ta = el('textarea', {style:'position:fixed;opacity:0'}); ta.value = testo;
    document.body.append(ta); ta.select();
    try { document.execCommand('copy'); fatto(); } catch(e){}
    ta.remove();
  }
}

/* ---------- importi e tipo di verbale ---------- */
const TIPI = {VV:['vv','Verbale VV'], CC:['cc','Verbale CC, Codice della Strada'], PG:['pg','Reato: notizia alla Procura']};
function tipo(v){ return TIPI[v.verbale] || ['no','Nessun verbale pecuniario']; }
/* Dal campo pmr all'importo da mostrare in grande e alla regola scritta sotto */
function importo(v){
  const p = v.pmr || '';
  if (v.verbale==='PG') return {n:'Reato', nota:'', parola:true};
  if (/^non ammessa/i.test(p)) return {n:'', nota:'', no:true};
  if (/^B&B/.test(p)) return {n:p, nota:'', righe:p.split(/;\s*/)};
  const m = /^(€\s*[\d.]+(?:,\d+)?)(.*)$/.exec(p);
  if (!m) return {n:'', nota:''};
  return {n:m[1], nota:m[2].replace(/^\s*[—;]\s*/,'').trim().replace(/^\(([^()]*)\)/,'$1')};
}

/* ---------- riga di elenco ---------- */
function rigaVoce(v, attiva){
  const [c] = tipo(v), i = importo(v), vg = statoVigenza(v.vigenza);
  const spenta = vg && vg.cls==='b-scad';
  let imp;
  if (i.righe) imp = el('span', {class:'vr-i testo-i'}, i.righe.map(r => el('span', {style:'display:block'}, r)));
  else imp = el('span', {class:'vr-i'+(i.n && !i.parola?'':' testo-i')}, i.n || (i.no ? v.edittale : 'Vedi scheda'));
  const a = el('a', {class:'vr'+(spenta?' spenta':''), href:'#'+v.sez+'/'+v.id, 'data-id':v.id},
    el('span', {class:'vr-t'}, v.titolo), imp,
    el('span', {class:'vr-s'}, el('span', {class:'tg '+c}, v.verbale==='PG'?'Reato':v.verbale==='—'?'Atti':v.verbale),
      v.violata ? el('span', null, v.violata) : null,
      v.stato==='ver' ? el('span', {class:'avv'}, 'Da verificare') : null,
      vg ? el('span', {class:vg.cls==='b-scad'?'scad':vg.cls==='b-vig'?'vig':'avv'}, vg.txt) : null));
  if (attiva) a.setAttribute('aria-current','true');
  return a;
}

/* ---------- testo del verbale con i dati da completare ----------
   I valori restano in memoria finché la pagina è aperta: non vengono salvati né inviati. */
const COMPILATI = {};
/* stampatello con apostrofo al posto dell'accento, come nel campo del verbale */
function stampatello(s){ return s.toUpperCase().normalize('NFD').replace(/([A-Z])[\u0300\u0301]/g,"$1'").normalize('NFC').replace(/[’‘]/g,"'"); }
function foglioVerbale(v){
  const st = COMPILATI[v.id] || (COMPILATI[v.id] = {valori:[], mano:null});
  const pezzi = v.testo.split('___');
  const testo = () => st.mano != null ? st.mano : pezzi.map((p,i) => p + (i<pezzi.length-1 ? (st.valori[i] ? stampatello(st.valori[i].trim()) : '___') : '')).join('');
  const conta = el('span', {role:'status'}), corpo = el('div');
  const mano = el('button', {type:'button'}), pulisci = el('button', {type:'button'}, 'Svuota');
  const aggiorna = () => {
    const t = testo(), n = (t.match(/___/g)||[]).length;
    conta.textContent = (n ? n+(n===1?' dato da scrivere':' dati da scrivere') : 'Completo')+', '+t.length+' caratteri';
  };
  const disegna = () => {
    if (st.mano != null){
      const ta = el('textarea', {class:'fv-mano', 'aria-label':'Testo del verbale'}); ta.value = st.mano;
      ta.addEventListener('input', () => { st.mano = ta.value; aggiorna(); });
      corpo.replaceChildren(ta);
    } else {
      const f = el('div', {class:'fv'});
      pezzi.forEach((p,i) => {
        f.append(p);
        if (i===pezzi.length-1) return;
        const largo = x => { x.style.width = x.value ? 'calc('+(x.value.length*1.02+0.6).toFixed(1)+'ch + 16px)' : ''; x.classList.toggle('pieno', !!x.value.trim()); };
        const inp = el('input', {type:'text', autocomplete:'off', autocapitalize:'characters', spellcheck:'false', enterkeyhint:'next', 'aria-label':'Dato '+(i+1)+', dopo: '+p.trim().split(/\s+/).slice(-4).join(' ')});
        inp.value = st.valori[i] || ''; largo(inp);
        inp.addEventListener('input', () => { st.valori[i] = inp.value; largo(inp); aggiorna(); });
        inp.addEventListener('change', () => { inp.value = st.valori[i] = stampatello(inp.value); largo(inp); });
        inp.addEventListener('keydown', e => { if (e.key!=='Enter') return; e.preventDefault(); const t=[...f.querySelectorAll('input')], n=t[t.indexOf(inp)+1]; n ? n.focus() : inp.blur(); });
        f.append(inp);
      });
      corpo.replaceChildren(f);
    }
    mano.textContent = st.mano != null ? 'Torna ai campi' : 'Modifica a mano';
    aggiorna();
  };
  mano.addEventListener('click', () => { st.mano = st.mano != null ? null : testo(); disegna(); });
  pulisci.addEventListener('click', () => { st.valori = []; st.mano = null; disegna(); });
  disegna();
  return {nodo: el('div', {class:'foglio-v'}, corpo, el('div', {class:'fv-p'}, conta, mano, pulisci)), testo};
}

/* ---------- scheda ---------- */
let COPIA_ORA = null;   // testo della scheda aperta, per il pulsante in basso
let COPIA_TIPO = 'vv';
function pulsanteCopia(cls){
  const t = el('span', null, 'Copia il verbale');
  const b = el('button', {type:'button', class:cls+' '+COPIA_TIPO}, ico('copia'), t);
  b.addEventListener('click', () => { copia(COPIA_ORA(), t); try { navigator.vibrate && navigator.vibrate(15); } catch(e){} });
  return b;
}
function elenco(x){ return el('ul', null, [].concat(x).map(y => el('li', null, y))); }
function scheda(v){
  const [c, nome] = tipo(v), i = importo(v), vg = statoVigenza(v.vigenza), sez = SEZIONI.find(s=>s.id===v.sez);
  const mostraEd = v.edittale && v.edittale !== '—';
  const lungo = i.righe || !i.n || i.parola;
  const soldi = el('div', {class:'soldi'+(lungo?' lunghi':'')},
    i.n && !i.parola ? el('div', null, el('b', null, i.righe ? i.righe.map(r=>el('span',{style:'font:inherit;margin:0'},r)) : i.n), el('span', null, 'Misura ridotta'+(i.nota?': '+i.nota:''))) : null,
    mostraEd && lungo && !i.righe ? el('div', null, el('b', null, v.edittale), el('span', null, v.verbale==='PG'?'Pena prevista':i.no?'Edittale. Misura ridotta non ammessa':'Edittale')) : null);
  if (!lungo) soldi.style.setProperty('--n', Math.max(5, i.n.replace(/[.,]/g,'').length + (i.n.match(/[.,]/g)||[]).length*.5));
  const avvisi = [v.stato==='ver' ? 'Da verificare prima di contestare: leggi «Attenzione» e «Autorità».' : null,
    vg && vg.cls!=='b-vig' ? vg.txt : null, vg && /deroga/.test(vg.txt) && vg.cls==='b-vig' ? vg.txt : null].filter(Boolean);
  const testa = el('div', {class:'testa '+c}, el('div', null,
    el('div', {class:'t-tipo'}, nome + (vg && vg.cls==='b-vig' && !/deroga/.test(vg.txt) ? '. '+vg.txt : '')),
    el('h1', null, v.titolo), soldi.childNodes.length ? soldi : null,
    avvisi.map(a => el('div', {class:'t-avviso'}, a))));

  const parti = [];
  const parte = (k, ...n) => { const kids = n.flat().filter(Boolean); if (kids.length) parti.push([k, el('section', {class:'pt-s'}, el('h2', null, k), kids)]); };
  COPIA_ORA = null; COPIA_TIPO = c;
  if (v.testo){ const f = foglioVerbale(v); COPIA_ORA = f.testo; parte('Verbale', f.nodo, pulsanteCopia('copia-largo')); }
  parte('Quando si contesta', v.descr ? el('p', {class:'sommario'}, v.descr) : null,
    v.note ? el('div', {class:'nota'}, el('b', null, 'Attenzione'), v.note) : null);
  parte('Approfondimento', (v.approf||[]).map(([t, p]) => [el('h3', null, t), elenco(p)]).flat());
  parte('Verifiche', v.verifiche && v.verifiche.length ? elenco(v.verifiche) : null);
  parte('Norma', v.norma && v.norma.length ? elenco(v.norma) : null);
  parte('Sentenze', v.casi && v.casi.length ? elenco(v.casi) : null);
  parte('Atti', v.atti && v.atti.length ? elenco(v.atti) : null, v.misure ? [el('h3', null, 'Misure e provvedimenti'), el('p', null, v.misure)] : null);
  parte('Autorità', v.proventi ? el('p', null, v.proventi) : null);

  const bott = parti.map(([k, n]) => el('button', {type:'button', on:{click:()=>n.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}, k));
  const salti = el('div', {class:'salti', role:'navigation', 'aria-label':'Parti della scheda'}, bott);
  spia = () => {
    let k = 0; parti.forEach(([,n], j) => { if (n.getBoundingClientRect().top < 130) k = j; });
    bott.forEach((b,j) => { if (b.classList.contains('on') !== (j===k)) { b.classList.toggle('on', j===k); if (j===k) salti.scrollTo({left:b.offsetLeft-60}); } });
  };
  setTimeout(() => spia && spia(), 0);
  return el('article', null, testa, el('div', {class:'pagina'},
    el('div', {class:'norme'}, v.violata ? el('div', null, el('span', null, 'Norma violata'), el('b', null, v.violata)) : null,
      v.sanzionatoria ? el('div', null, el('span', null, 'Norma sanzionatoria'), el('b', null, v.sanzionatoria)) : null,
      mostraEd && (!lungo || i.righe) ? el('div', null, el('span', null, 'Edittale'), el('b', null, v.edittale)) : null),
    salti, parti.map(p=>p[1]), segnala(v),
    el('p', {class:'fonte'}, (STATI[v.stato]||STATI.ver).txt+'. Fonte: '+(v.fonte||'—')+' · '+sez.titolo+(v.rev?' · Rivista il '+v.rev:''))));
}
let spia = null;
window.addEventListener('scroll', () => { if (spia) spia(); }, {passive:true});

/* ---------- segnalazione di un errore sulla scheda ----------
   Il repository è pubblico: su GitHub scrive chi ha un account e leggono tutti.
   Gli altri condividono o copiano il testo. */
const SEGNALA_URL = 'https://github.com/polammslorenzo/prontuario-unico/issues/new';
function segnala(v){
  const box = el('div', {class:'segnala'});
  const apri = el('button', {class:'btn-seg', type:'button'}, '⚑ Segnala un errore o un aggiornamento');
  const nota = el('p', {class:'seg-nota'}, 'Scrivi solo cosa correggere nella scheda. Non inserire nomi, attività, indirizzi, targhe o numeri di verbale: su GitHub la segnalazione è pubblica e serve un account. Senza account usa l\'altro pulsante.');
  const area = el('textarea', {rows:'3', placeholder:'Cosa non va? (norma, importo, testo, ordinanza nuova…)'});
  const invia = el('button', {class:'btn', type:'button'}, 'Invia su GitHub');
  const altro = el('button', {class:'btn', type:'button'}, navigator.share ? 'Condividi il testo' : 'Copia il testo');
  const esito = el('span', {class:'seg-esito', role:'status'});
  const form = el('div', {class:'seg-form', hidden:''}, nota, area, el('div', {class:'seg-az'}, altro, invia, esito));
  const prepara = () => {
    const msg = area.value.trim();
    if (!msg){ esito.textContent = 'Scrivi prima cosa non va.'; area.focus(); return null; }
    return {titolo:'Segnalazione: '+v.titolo+' ['+v.id+']',
      testo:'Prontuario unico – segnalazione\nScheda: '+v.titolo+' ['+v.id+']'+(v.rev?'\nRivista il: '+v.rev:'')+'\n\n'+msg};
  };
  apri.addEventListener('click', ()=>{ form.hidden = !form.hidden; if (!form.hidden) area.focus(); });
  invia.addEventListener('click', ()=>{
    const s = prepara(); if (!s) return;
    window.open(SEGNALA_URL+'?title='+encodeURIComponent(s.titolo)+'&body='+encodeURIComponent(s.testo), '_blank', 'noopener');
    esito.textContent = 'Si apre GitHub: accedi e conferma l\'invio.';
  });
  altro.addEventListener('click', ()=>{
    const s = prepara(); if (!s) return;
    if (navigator.share){ navigator.share({title:s.titolo, text:s.testo}).then(()=>{ esito.textContent = 'Condiviso.'; }, ()=>{}); return; }
    copia(s.testo, altro); esito.textContent = 'Testo copiato: incollalo in un messaggio.';
  });
  box.append(apri, form);
  return box;
}

/* ---------- la notte: limiti orari ricavati dalle schede ----------
   La notte appartiene al giorno in cui il locale ha aperto: fino alle 6 vale il giorno prima. */
function spostaGiorno(iso, n){ const d = new Date(iso+'T12:00:00Z'); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); }
function oraRoma(){ const p = new Intl.DateTimeFormat('it-IT', {timeZone:'Europe/Rome', hour:'2-digit', minute:'2-digit', hourCycle:'h23'}).format(new Date()).split(':'); return +p[0] + p[1]/60; }
function limiteChiusura(v, g){   // «(01:00 dom–gio, 02:00 ven, 03:00 sab)» nel titolo della scheda
  const k = ['dom','lun','mar','mer','gio','ven','sab'], gs = new Date(g+'T12:00:00Z').getUTCDay();
  for (const m of v.titolo.matchAll(/(\d\d):00 ([a-z]{3})(?:–([a-z]{3}))?/g)){
    const a = k.indexOf(m[2]), b = m[3] ? k.indexOf(m[3]) : a;
    if (a<=b ? gs>=a && gs<=b : gs>=a || gs<=b) return +m[1];
  }
  return null;
}
function statoNotte(){
  const h = oraRoma(), adesso = !DATA_RIF;
  const g = DATA_RIF || (h<6 ? spostaGiorno(oggi(),-1) : oggi()), dopo = spostaGiorno(g,1);
  const vale = v => v.vigenza && g>=v.vigenza.dal && dopo<=v.vigenza.al;
  const ch = VOCI.find(v => /^os32|^os/.test(v.id) && /chiusura/.test(v.id) && /movida/.test(v.titolo) && vale(v) && limiteChiusura(v,g)!=null);
  const asp = VOCI.find(v => /asporto/.test(v.id) && /movida/.test(v.titolo) && vale(v));
  const deroga = !!(ch && (ch.vigenza.deroghe||[]).some(d => d[0]===g));
  return {h, adesso, g, ch, asp, deroga, lim: ch ? limiteChiusura(ch,g) : null, festa:/-(12-31|08-15)$/.test(g)};
}
function giornoIt(iso){ return new Intl.DateTimeFormat('it-IT', {weekday:'long', day:'numeric', month:'long', timeZone:'UTC'}).format(new Date(iso+'T12:00:00Z')); }
function bandaNotte(){
  const n = statoNotte(), pc = o => (o<6 ? o+24-20 : o-20)*10;   // 20:00 = 0%, 06:00 = 100%
  const g2 = spostaGiorno(n.g,1), stessoMese = n.g.slice(0,7)===g2.slice(0,7);
  const notteDel = 'Notte tra '+(stessoMese ? giornoIt(n.g).replace(/ \S+$/,'') : giornoIt(n.g))+' e '+giornoIt(g2)+'. ';
  const os = n.ch ? n.ch.titolo.split(' movida')[0] : '';
  /* prima riga piccola, seconda gigante: l'orario si legge a colpo d'occhio */
  const [sopra, grande] = n.deroga ? ['Movida: orari', 'in deroga'] : n.ch ? ['Movida: chiusura entro le ore', String(n.lim).padStart(2,'0')+':00'] : ['Movida', 'nessuna ordinanza in elenco'];
  const titolo = [el('span', null, sopra+' '), el('b', {class:n.ch && !n.deroga ? 'ora' : grande.length<12 ? 'parola' : ''}, grande)];
  const sub = notteDel+(n.deroga ? os+' non si applica in questa notte di festa. Restano ferme le altre norme, per esempio quelle sul rumore.'
    : n.ch ? os+', solo nelle aree movida.'+(n.g===n.ch.vigenza.dal?' Primo giorno: controlla l\'ora di pubblicazione all\'Albo.':'')
    : 'Controlla l\'Albo Pretorio prima di contestare gli orari.');
  const V = id => VOCI.find(v=>v.id===id);
  const righe = [];
  if (n.ch && !n.deroga) righe.push(['Locali in area movida', n.lim, n.ch]);
  if (n.asp && !n.deroga) righe.push(['Alcolici da asporto, area movida', 24, n.asp]);
  if (!n.festa) righe.push(['Alcolici da asporto, negozi di vicinato', 24, V('alc-asporto24')]);
  righe.push(['Asporto in vetro e lattine', 24, V('alc-vetro-vendita')]);
  if (!n.festa) righe.push(['Alcolici serviti nei locali', 3, V('alc-somm36')]);
  const inScala = n.adesso && (n.h>=20 || n.h<6);
  const hh = String(Math.floor(n.h)).padStart(2,'0')+':'+String(Math.floor(n.h%1*60+.01)).padStart(2,'0');
  return el('section', {class:'notte'}, el('div', null,
    el('div', {class:'n-top'}, el('b', null, 'Prontuario unico'), tastoLuce()),
    el('div', {class:'n-griglia'},
      el('div', null, el('h1', null, titolo), el('p', {class:'n-sub'}, sub)),
      el('div', {class:'n-corpo'},
        el('div', {class:'n-ore', 'aria-hidden':'true'}, ['20','22','24','02','04','06'].map(o=>el('span', null, o))),
        righe.filter(r=>r[2]).map(([l,o,v]) => el('a', {class:'n-riga', href:'#'+v.sez+'/'+v.id},
          el('span', {class:'n-lab'}, l, el('b', null, 'fino alle '+String(o).padStart(2,'0'))),
          el('span', {class:'n-bar'}, el('i', {style:'width:'+pc(o)+'%'}), inScala ? el('u', {style:'left:'+pc(n.h)+'%'}) : null))),
        inScala ? el('div', {class:'n-ora', style:'left:'+Math.max(6,Math.min(94,pc(n.h)))+'%'}, el('span', null, 'ora '+hh)) : null)),
    el('p', {class:'n-piede'}, 'Tocca una riga per aprire la scheda. Salvo diversa disposizione del Questore.')));
}

/* ---------- benvenuto e novità ----------
   Un solo riquadro alla volta, in prima pagina: prima il benvenuto, poi le novità non ancora viste.
   Non blocca la pagina: orario, ricerca e sezioni restano utilizzabili. */
const MEMO = {};
function leggi(k){ try { return JSON.parse(localStorage.getItem(k)) || MEMO[k]; } catch(e){ return MEMO[k]; } }
function scrivi(k, v){ MEMO[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function riquadro(titolo, corpo, tasti, chiudi, fuoco){
  const vecchio = $('.benv'); if (vecchio) vecchio.remove();
  const box = el('section', {class:'benv', 'aria-labelledby':'benv-t', on:{keydown:e=>{ if (e.key==='Escape') chiudi(); }}},
    el('h2', {id:'benv-t', tabindex:'-1'}, titolo), corpo, el('div', {class:'benv-az'}, tasti));
  main.append(box);
  if (fuoco) $('#benv-t').focus({preventScroll:true});
}
function benvenuto(da){
  const chiudi = () => { scrivi('prontuario-benvenuto', 1); $('.benv').remove(); if (da) da.focus({preventScroll:true}); else avvisoNovita(); };
  riquadro(da ? 'Informazioni' : 'Benvenuto', [
    el('p', null, 'Norme, importi e verbali per i controlli di polizia amministrativa a Napoli. Strumento di lavoro, non pubblicazione ufficiale.'),
    el('ul', null,
      el('li', null, el('b', null, 'Cerca'), ' una parola, un articolo o una sezione'),
      el('li', null, el('b', null, 'Completa'), ' i campi gialli e copia il verbale'),
      el('li', null, el('b', null, 'Segnala un errore'), ' in fondo a ogni scheda'))],
    el('button', {class:'btn', type:'button', on:{click:chiudi}}, da ? 'Chiudi' : 'Ho capito'), chiudi, da);
}
const linkVoce = id => { const v = VOCI.find(x=>x.id===id); return v ? '#'+v.sez+'/'+v.id : '#novita'; };
const quandoVale = n => (n.dal>oggi() ? 'In vigore dal ' : 'Dal ')+fmtData(n.dal);
function avvisoNovita(){
  const viste = leggi('prontuario-novita') || [], limite = spostaGiorno(oggi(), -60);
  const nuove = NOVITA.filter(n => !viste.includes(n.id) && n.dal >= limite);
  if (!nuove.length) return;
  const n = nuove[0], segna = () => scrivi('prontuario-novita', NOVITA.map(x=>x.id));
  const chiudi = () => { segna(); $('.benv').remove(); };
  riquadro('Novità', [
    el('p', null, el('b', null, n.titolo)), el('p', null, quandoVale(n)+'. '+n.testo),
    nuove.length>1 ? el('p', null, el('a', {href:'#novita', on:{click:segna}}, nuove.length===2 ? 'Vedi un\'altra novità' : 'Vedi altre '+(nuove.length-1)+' novità')) : null],
    [el('a', {class:'btn', href:linkVoce(n.schede[0]), on:{click:segna}}, 'Apri la scheda'), el('button', {class:'btn-seg', type:'button', on:{click:chiudi}}, 'Chiudi')], chiudi);
}
function paginaNovita(){
  main.replaceChildren(barra('#','Indice'), el('div', {class:'pagina'},
    el('div', {class:'sez-t'}, el('h1', null, 'Novità'), el('p', null, 'Ordinanze e modifiche inserite nel prontuario, dalla più recente.')),
    NOVITA.map(n => el('section', {class:'nov'}, el('p', {class:'nov-d'}, quandoVale(n)), el('h2', null, n.titolo), el('p', null, n.testo),
      el('div', {class:'righe'}, n.schede.map(id=>VOCI.find(v=>v.id===id)).filter(Boolean).map(v=>rigaVoce(v)))))));
}

/* ---------- home ---------- */
const GRUPPI = [['Attività e locali',['comm','somm','ric','unesco','cap']],['Notte e rumore',['ord','alcol','spett','acu']],['Strada e decoro',['suolo','rpu','arte']],['Strumenti',['isp','doc','gen','all']]];
const quante = id => VOCI.filter(v=>v.sez===id || (v.sez2||[]).includes(id)).length;
const NOMI_SPEC = {isp:'Guidata', doc:'Fac-simili', gen:'Regole e calcolo', all:'Importi e fonti'};
function home(){
  main.replaceChildren(bandaNotte(), el('div', {class:'casa'},
    GRUPPI.flatMap(([t, ids]) => [el('h2', null, t), el('div', {class:'pezzi'}, ids.map(id => { const s = SEZIONI.find(x=>x.id===id);
      return el('a', {class:'pezzo', href:'#'+id}, el('b', null, s.titolo), el('span', {class:'pz'}, NOMI_SPEC[id] || quante(id)+' schede', ico(id))); }))]),
    el('div', {class:'piede'},
      el('p', null, 'Strumento di consultazione per il personale: non sostituisce i testi normativi. Norme e importi vanno riscontrati sul testo vigente alla data del fatto; le voci «Da verificare» prima della contestazione.'),
      el('p', null, 'Ideato da A.C. Ferrara. Versione '+VERSIONE+', aggiornata al '+fmtData(AGGIORNATO)+', '+VOCI.length+' schede.'),
      el('div', {class:'piede-az'}, el('a', {class:'btn-seg', href:'#novita'}, 'Novità'),
        el('button', {class:'btn-seg', type:'button', on:{click:e=>benvenuto(e.currentTarget)}}, 'Informazioni')))));
  if (leggi('prontuario-benvenuto')) avvisoNovita(); else benvenuto();
}

/* ---------- sezione: elenco e scheda ---------- */
const EXTRA = {};
const LARGO = matchMedia('(min-width:1024px)');
const FILTRO = {};
function barra(href, testo){ return el('div', {class:'barra'}, el('a', {class:'ind', href}, ico('freccia'), el('span', null, testo)), tastoLuce()); }
function sezione(id, voceId){
  const s = SEZIONI.find(x=>x.id===id);
  if (!s) return home();
  const voci = VOCI.filter(v=>v.sez===id || (v.sez2||[]).includes(id));
  if (id==='ord'){ const peso = v => { const g = statoVigenza(v.vigenza); return !g ? 1 : g.cls==='b-scad' ? 2 : 0; }; voci.sort((a,b)=>peso(a)-peso(b)); }
  /* pubblico spettacolo: le schede sono raccolte per tipo di violazione */
  const gruppiVoci = id==='spett' ? GRUPPI_SPETT : null;
  if (gruppiVoci){ const ord = gruppiVoci.flatMap(g=>g[1]), pos = v => { const i = ord.indexOf(v.id); return i<0 ? 999 : i; }; voci.sort((a,b)=>pos(a)-pos(b)); }
  const voce = voceId && VOCI.find(v=>v.id===voceId);
  const titolo = el('div', {class:'sez-t'}, el('h1', null, s.titolo), el('p', null, s.desc));
  const guida = EXTRA[id] ? el('div', {class:'guida', id:'guida'}, EXTRA[id]()) : null;
  if (!voci.length){ main.replaceChildren(barra('#','Indice'), el('div', {class:'pagina'}, titolo, guida)); return; }

  const righe = el('div', {class:'righe'}), chips = el('div', {class:'chips lista-h'});
  let filtro = FILTRO[id] || 'tutte';
  const aperta = voce || (LARGO.matches && !guida ? voci[0] : null);
  const disegna = () => {
    FILTRO[id] = filtro;
    let ultimo = null;
    righe.replaceChildren(...voci.filter(v => filtro==='tutte' || v.verbale===filtro || v.stato===filtro).flatMap(v => {
      const r = rigaVoce(v, aperta && v.id===aperta.id), g = gruppiVoci && (gruppiVoci.find(x=>x[1].includes(v.id))||['Altre'])[0];
      if (!g || g===ultimo) return [r];
      ultimo = g; return [el('h2', {class:'vr-g'}, g), r];
    }));
    chips.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b.dataset.f===filtro); b.setAttribute('aria-pressed', b.dataset.f===filtro); });
  };
  const gruppi = [['VV','VV'],['CC','CC'],['PG','Reati'],['ver','Da verificare']].map(([k,l]) => [k,l,voci.filter(v=>v.verbale===k||v.stato===k).length]).filter(x=>x[2] && x[2]<voci.length);
  if (gruppi.length) [['tutte','Tutte',voci.length],...gruppi].forEach(([k,l,n]) => chips.append(el('button', {type:'button','data-f':k,on:{click:()=>{filtro=k;disegna();}}}, l, el('span',{class:'chip-n'},n))));
  disegna();
  /* sul telefono la data dell'accertamento viene prima dell'elenco, le altre guide dopo */
  const vaiGuida = guida ? el('button', {type:'button', class:'salto solo-tel', on:{click:()=>document.getElementById('guida').scrollIntoView()}}, id==='ord'?'Data dell\'accertamento e regole comuni ↓':id==='unesco'?'Cerca la strada e calcola il punteggio ↓':id==='spett'?'Circolo o spettacolo? Titoli, numeri, sentenze ↓':'Guida della sezione ↓') : null;
  const sx = el('div', {class:'elenco'}, barra('#','Indice'), el('div', {class:'pagina'}, titolo, voce?null:vaiGuida, gruppi.length?chips:null, righe));
  const dx = el('div', {class:'dett'+(!voce && !guida?' auto':'')},
    aperta ? [barra('#'+id, s.titolo), scheda(aperta)] : el('div', {class:'pagina'}, guida));
  if (guida && voce && LARGO.matches) sx.querySelector('.sez-t').append(el('a', {class:'salto', href:'#'+id}, 'Strumenti e guida della sezione'));
  main.replaceChildren(el('div', {class:'coppia'+(voce?' ha-voce':'')}, sx, dx));
  if (!voce && !LARGO.matches) { COPIA_ORA = null; spia = null; }
}

/* ---------- parte generale ---------- */
function euro(n){ const [i,d]=n.toFixed(2).split('.'); return '€ '+i.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+','+d; }
EXTRA.gen = () => {
  const min = el('input', {type:'number', min:'0', step:'0.01', inputmode:'decimal', placeholder:'minimo'});
  const max = el('input', {type:'number', min:'0', step:'0.01', inputmode:'decimal', placeholder:'massimo'});
  const out = el('div', {class:'calc-out'}, 'Inserisci minimo e massimo edittale.');
  function calc(){
    const a = parseFloat(min.value), b = parseFloat(max.value);
    if (!(a>=0) || !(b>0)) { out.textContent = 'Inserisci minimo e massimo edittale.'; return; }
    const terzo = Math.round(b/3*100)/100, doppio = a*2;
    const pmr = Math.min(terzo, doppio);
    out.replaceChildren(
      el('div', null, 'Un terzo del massimo: ', el('b', null, euro(terzo))),
      el('div', null, 'Doppio del minimo: ', el('b', null, euro(doppio))),
      el('div', {class:'calc-ris'}, 'Misura ridotta (art. 16 L. 689/1981): ', el('b', null, euro(pmr))),
      el('div', {class:'piccolo'}, 'Codice della Strada (art. 202): il minimo, ', euro(a), '; entro 5 giorni, dove ammesso, ', euro(Math.round(a*70)/100), '.'));
  }
  min.addEventListener('input', calc); max.addEventListener('input', calc);
  return el('div', null,
    el('div', {class:'box'},
      el('h3', null, 'Misura ridotta'),
      el('ul', null,
        el('li', null, 'Regola generale (art. 16 c.1 L. 689/1981): la somma più favorevole tra un terzo del massimo e il doppio del minimo, entro 60 giorni.'),
        el('li', null, 'Regolamenti e ordinanze comunali: la Giunta o il regolamento possono fissare un importo diverso (art. 16 c.2). Reg. P.U. e Reg. convivenza, dove prevedono la misura massima del 7-bis (€ 500): misura ridotta 5/10 = € 250. Per le violazioni del Reg. P.U. senza sanzione propria (art. 18 c.1): doppio del minimo, € 50.'),
        el('li', null, 'Art. 7-bis D.Lgs. 267/2000 senza importo fissato: € 25 – € 500, misura ridotta € 50.'),
        el('li', null, 'Norme speciali che fissano la misura ridotta: vale quella (es. art. 147 c.3-bis L.R. 7/2020, € 308: comma da riscontrare sul testo vigente).'),
        el('li', null, 'C.d.S. (art. 202): il minimo edittale; riduzione del 30% entro 5 giorni, esclusa se sono previste confisca o sospensione della patente.')),
      el('div', {class:'calc'}, el('label', null, 'Minimo € ', min), el('label', null, 'Massimo € ', max), out)),
    el('div', {class:'box'},
      el('h3', null, 'VV o CC'),
      el('ul', null,
        el('li', null, el('b', null, 'VV'), ': leggi statali e regionali, regolamenti e ordinanze comunali (L. 689/1981). Il testo va dopo «Si rendeva responsabile del seguente illecito amministrativo».'),
        el('li', null, el('b', null, 'CC'), ': Codice della Strada (nella nostra materia soprattutto artt. 20, 21, 22, 23 e 25). Il testo va nel campo «Condotta».'),
        el('li', null, 'Lo stesso fatto può richiedere entrambi: es. vendita senza titolo da chiosco sul marciapiede = VV art. 147 L.R. 7/2020 + CC art. 20 C.d.S.'))),
    el('div', {class:'box'},
      el('h3', null, 'Come si scrive il campo del verbale'),
      el('ul', null,
        el('li', null, 'STAMPATELLO MAIUSCOLO, apostrofo semplice al posto degli accenti (ATTIVITA\', E\').'),
        el('li', null, 'Si apre con «ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\',» e poi la violazione, con tutti gli elementi che la integrano: cosa, dove, con che cosa, quanti mq o pezzi, senza quale titolo.'),
        el('li', null, 'Niente insegna, nomi, codici fiscali o residenze: stanno nei loro campi.'),
        el('li', null, 'Suolo: «OCCUPAVA (ABUSIVAMENTE) IL SUOLO PUBBLICO IN UN\'AREA (PROSPICIENTE / ANTISTANTE / NELLE VICINANZE) ALL\'ATTIVITA\', ...». In fondo: «MISURAZIONE EFFETTUATA CON RULLINA METRICA STANLEY IN DOTAZIONE. IL TRASGRESSORE E\' DIFFIDATO A RIMUOVERE AD HORAS L\'OCCUPAZIONE ABUSIVA / ECCEDENTE / LA DIFFORMITA\'.»'),
        el('li', null, 'I dati che non hai restano ___ : non si inventano.'),
        el('li', null, 'Chiudi con le conseguenze (cessazione, sequestro con verbale a parte, ordine di rimozione).'),
        el('li', null, 'Deve stare nel campo: 3-6 righe, circa 450 caratteri.'))),
    el('div', {class:'box'},
      el('h3', null, 'Contestazione, termini e sequestro'),
      el('ul', null,
        el('li', null, 'Contestazione immediata; altrimenti motivo e notifica entro 90 giorni (art. 14 L. 689/1981; artt. 200-201 C.d.S.).'),
        el('li', null, 'Obbligato in solido (art. 6 c.3 L. 689/1981) quando il fatto è commesso nell\'esercizio di un\'impresa: l\'impresa (ditta individuale o società, in persona del legale rappresentante), non il legale rappresentante come persona fisica.'),
        el('li', null, 'VV: scritti difensivi entro 30 giorni all\'autorità competente (art. 18 L. 689/1981). L\'autorità dipende dalla materia: verificala sulla norma (commercio L.R. 7/2020 → Comune; artigianato → Regione, da riscontrare). CC: ricorso al Prefetto entro 60 giorni o al Giudice di Pace entro 30 (artt. 203 e 204-bis C.d.S.), non l\'art. 18.'),
        el('li', null, 'Sequestro cautelare (art. 13 L. 689/1981) quando la norma prevede la confisca: cose descritte e contate, custode, luogo di custodia, verbale distinto.'),
        el('li', null, 'Più violazioni nello stesso fatto: ciascuna con norma e importo; concorso e specialità (artt. 8-9 L. 689/1981) da valutare.')))
  );
};

/* ---------- pubblico spettacolo: quale titolo serve ---------- */
EXTRA.spett = () => {
  const li = (forte, testo) => el('li', null, forte ? el('b', null, forte) : null, testo);
  const ul = (...x) => el('ul', null, x);
  const h = t => el('h4', null, t);
  const p = (...x) => el('p', null, x), pp = (...x) => el('p', {class:'piccolo'}, x);
  const sk = (id, t) => { const v = VOCI.find(x=>x.id===id); return el('a', {href:'#'+v.sez+'/'+id}, t); };
  const tab = (testa, righe) => el('div', {class:'scroll'}, el('table', {class:'tab'},
    el('thead', null, el('tr', null, testa.map(x=>el('th', null, x)))),
    el('tbody', null, righe.map(r=>el('tr', null, r.map(x=>el('td', null, x)))))));
  const cap = (titolo, aperto, ...n) => el('details', {class:'box cap', open: aperto ? '' : null}, el('summary', null, el('h3', null, titolo)), n);
  const RL = ' (da rileggere)';
  return el('div', null,

  cap('Circolo privato o pubblico spettacolo?', true,
    p('Decide chi può entrare davvero, non lo statuto. Se entra chiunque paghi tessera e biglietto, è un luogo aperto al pubblico e servono licenza e agibilità.'),
    tab(['','Circolo vero','Circolo solo di nome'], [
      ['Come si diventa soci','Domanda, ammissione deliberata, tempi reali','Tessera data alla cassa a chi la chiede, insieme al biglietto'],
      ['Vita associativa','Assemblee, libro soci tenuto, rendiconto approvato','Verbali assenti o fatti in serie, libro soci incompleto'],
      ['Attività','Culturale, sportiva, ricreativa, assistenziale','Serate da ballo a pagamento'],
      ['Pubblicità','Avvisi ai soci','Social, volantini, siti di biglietti'],
      ['Locale','Sede del circolo, bar all\'interno','Pista, consolle, luci, guardaroba, addetti all\'ingresso, insegne e porta sulla strada'],
      ['Bar','Solo per i soci','Per chiunque, con listino e consumazioni maggiorate'],
      ['Presenze','Compatibili con i soci iscritti','Centinaia di persone, molte più dei soci']]),
    h('Cosa contesti in ogni caso'),
    tab(['Cosa trovi','Cosa fai'], [
      ['Circolo vero, serata riservata ai soci','Nessuna violazione per lo spettacolo. Controlla titolo del bar e sicurezza dei locali'],
      ['Circolo vero, molti non soci con invito',sk('sp-circolo-ospiti','Art. 666 c.p. con l\'art. 118 Reg. TULPS')],
      ['Aperto di fatto a tutti, senza licenza',sk('sp-circolo','Art. 666 c.p., verbale VV')],
      ['Aperto di fatto a tutti, senza agibilità',sk('sp-circolo-agib','Art. 681 c.p., notizia di reato, insieme all\'art. 666')],
      ['Il bar serve anche i non soci',sk('sp-circolo-nonsoci','Somministrazione al pubblico senza titolo')],
      ['Il bar serve i soci, ma senza titolo',sk('sp-circolo-somm','D.P.R. 235/2001')],
      ['Insegna del bar o ingresso dalla strada',sk('sp-circolo-insegna','Segnalazione al SUAP, D.M. 564/1992')],
      ['Troppe persone o uscite chiuse',sk('sp-prescrizioni','Art. 681 c.p.')]]),
    pp('Gli indizi del Ministero dell\'Interno (circolare 30/4/1996): biglietto pagato volta per volta anche da non soci, tessere rilasciate senza formalità, pubblicità rivolta a tutti, locale con struttura da impresa, molte persone (riferimento: oltre 100 posti).')),

  cap('Circolo: come si svolge l\'accertamento', false,
    h('Prima di entrare'),
    ul(li('', 'Visura camerale, registro del Terzo settore, pratiche SUAP su somministrazione, licenza e agibilità.'),
       li('', 'Schermate datate di post, eventi, prezzi e siti di biglietti.'),
       li('', 'Osservazione esterna di 30-60 minuti: fila, addetti, insegne, modo di entrare. Fotografie con l\'ora.')),
    h('Dentro'),
    ul(li('', 'Come viene fatta la tessera: chi la rilascia, quali dati chiede, quanto tempo passa, quanto si paga.'),
       li('', 'Legale rappresentante, gestore di fatto, DJ, baristi e addetti.'),
       li('', 'Conta dei presenti e confronto con libro soci, capienza e superficie utile.'),
       li('', 'Dichiarazioni di 5-10 avventori.')),
    h('Domande agli avventori'),
    el('ol', null, ['È iscritto al circolo? Da quando?','Quanto ha pagato per entrare?','La tessera le è stata fatta stasera all\'ingresso?','Come ha saputo della serata?','Ha mai partecipato a un\'assemblea dei soci?'].map(x=>el('li', null, x))),
    h('Documenti da acquisire'),
    ul(li('', 'Statuto, atto costitutivo e libro soci.'),
       li('', 'Verbali di assemblee e direttivo degli ultimi 24 mesi, rendiconto.'),
       li('', 'Registro di cassa e corrispettivi.'),
       li('', 'Titolo per la somministrazione, eventuali licenza, agibilità e SCIA antincendio.'),
       li('', 'Contratti di DJ e organizzatori, documenti SIAE.')),
    h('Dopo'),
    ul(li('', 'Annotazione di P.G. con ogni indizio descritto (art. 357 c.p.p.).'),
       li('', 'Un verbale per ogni illecito amministrativo.'),
       li('', 'Atti al SUAP; segnalazioni a Ispettorato del lavoro, Guardia di Finanza, SIAE e Vigili del Fuoco.'))),

  cap('Musica nel bar o spettacolo?', false,
    p('Conta quello che vedi durante il controllo, non il nome del locale o il titolo che mostra.'),
    el('ol', null,
      li('L\'attività principale è servire cibi e bevande?', ' Se no, è pubblico spettacolo.'),
      li('C\'è musica?', ' Se no, è un normale pubblico esercizio.'),
      li('Restano vere tutte queste condizioni?', ' Musica non prevalente, nessuno spazio dedicato, disposizione della sala invariata, non più di 100 persone. Se sì, la musica è accessoria. Se ne manca una, l\'inquadramento va rivisto.'),
      li('È spettacolo?', ' Servono licenza o SCIA e la verifica del locale (artt. 68 e 80 TULPS).')),
    tab(['','Bar o ristorante','Discoteca o sala da ballo'], [
      ['Attività principale','Somministrazione','Ballo e trattenimento'],
      ['Pubblico','Consuma e ascolta','Balla e partecipa'],
      ['Spazi per lo spettacolo','Assenti, anche di fatto','Presenti e attrezzati'],
      ['Disposizione della sala','Quella di sempre','Pensata per l\'evento'],
      ['Irregolarità tipica','La musica diventa prevalente','Manca un titolo o non corrisponde']]),
    h('Tre parole da non confondere'),
    ul(li('Allietamento:', ' musica di sottofondo, radio, TV, anche dal vivo, ascoltata mentre si consuma. È libero.'),
       li('Spettacolo:', ' il pubblico assiste, come a un concerto o a teatro.'),
       li('Trattenimento:', ' il pubblico partecipa, come nel ballo o nel karaoke organizzato.')),
    p('Scheda da usare: ', sk('sp-bar','bar o ristorante che diventa locale da ballo'), '.'),
    pp('La serata per una singola ricorrenza, come l\'ultimo dell\'anno, è esente se è accessoria alla ristorazione e il locale non viene trasformato. Non lo è più se si ripete, per esempio ogni fine settimana. La musica richiede comunque il titolo acustico: vedi ', el('a', {href:'#acu'}, 'Inquinamento acustico'), '.')),

  cap('Quale titolo serve', false,
    tab(['Caso','Titolo','Sicurezza del locale'], [
      ['Fino a 200 partecipanti, entro le ore 24 del giorno di inizio (artt. 68 e 69 TULPS)','SCIA al SUAP','Relazione di un tecnico abilitato, se il locale tiene fino a 200 persone'],
      ['Spettacolo dal vivo o proiezione, tra le 8 e l\'1, fino a 2.000 partecipanti, in luogo senza vincoli ambientali, paesaggistici o culturali (art. 7 D.L. 201/2024)','SCIA al SUAP con numero massimo di partecipanti, luogo e orario','Relazione di un tecnico abilitato'],
      ['Tutti gli altri casi, fino a 200 persone di capienza','Licenza del Comune','Relazione di un tecnico abilitato'],
      ['Tutti gli altri casi, oltre 200 persone','Licenza del Comune','Verifica della commissione di vigilanza']]),
    h('Documenti da chiedere'),
    tab(['Locale','Documenti'], [
      ['Bar, ristorante, pub','SCIA o autorizzazione di somministrazione, notifica sanitaria, titolo acustico se c\'è musica, concessione di suolo e insegne se presenti'],
      ['Discoteca, sala da ballo','Licenza, agibilità, SCIA antincendio, impatto acustico, titolo e notifica sanitaria del bar'],
      ['Evento temporaneo','SCIA o licenza, relazione del tecnico, idoneità statica delle strutture, conformità elettrica, mezzi antincendio, SCIA per la somministrazione']]),
    ul(li('Serate da ballo:', ' la regola dei 2.000 partecipanti non vale quando è il pubblico a ballare (circolare Min. Interno n. 15015 del 7/5/2024, scritta per la norma precedente, che aveva le stesse parole).'),
       li('Un evento, una SCIA:', ' ripresentarla ogni notte per lo stesso evento aggira la regola (stessa circolare).'),
       li('Tempi:', ' la SCIA dello spettacolo dal vivo vale dalla presentazione, il Comune può vietare entro 60 giorni. La domanda per i locali di trattenimento va definita in 30 giorni (art. 65 c.3 L. 182/2025), salva la verifica dell\'art. 80.'),
       li('Licenza:', ' l\'art. 68 nomina ancora il Questore, ma la funzione è del Comune (art. 19 D.P.R. 616/1977).'),
       li('Centro storico:', ' controlla i vincoli del singolo luogo.'))),

  cap('Commissione di vigilanza', false,
    p('Verifica solidità, uscite e impianti prima della licenza, e può tornare a controllare. Il parere è scritto e collegiale.'),
    tab(['','Comunale (art. 141-bis Reg. TULPS)','Provinciale (art. 142 Reg. TULPS)'], [
      ['Nomina','Sindaco','Prefetto'],
      ['Quando','Oltre 200 persone, sotto le soglie provinciali','Oltre 1.300 spettatori per cinema, teatri e spettacoli viaggianti; oltre 5.000 per gli altri; attrazioni meccaniche con forti sollecitazioni; dove manca la comunale'],
      ['Fino a 200 persone','Relazione di un tecnico iscritto all\'albo','']]),
    ul(li('Chi ne fa parte, a livello comunale:', ' Sindaco o delegato, comandante della polizia municipale o delegato, medico dell\'ASL, dirigente dell\'ufficio tecnico, Vigili del Fuoco, esperto di elettrotecnica.'),
       li('Allestimenti che si ripetono:', ' nessuna nuova verifica se l\'agibilità è stata data da non più di due anni nello stesso Comune, salvo luoghi che la richiedono.')),
    h('Di norma non interviene'),
    ul(li('', 'Piazze e aree urbane senza strutture per il pubblico: restano idoneità statica, impianti elettrici e mezzi antincendio (titolo IX D.M. 19/8/1996).'),
       li('', 'Sedi di associazioni usate solo per riunioni operative.'),
       li('', 'Trattenimenti occasionali accessori alla ristorazione.'),
       li('', 'Bar con karaoke in sala non allestita, fino a 100 persone.'))),

  cap('Numeri da ricordare', false,
    tab(['Soglia','Cosa cambia'], [
      ['Più di 50 persone presenti','Piano di emergenza antincendio, anche in un bar (D.M. 2/9/2021)'],
      ['Fino a 100 persone','Il locale di trattenimento rispetta comunque le regole su uscite, strutture e impianti, con idoneità da mostrare a ogni controllo (titolo XI D.M. 19/8/1996)'],
      ['Più di 100 persone o 200 mq','SCIA antincendio per i locali di spettacolo (D.P.R. 151/2011, n. 65). Escluse le manifestazioni temporanee'],
      ['Più di 116 kW','SCIA antincendio per l\'impianto di calore, anche in un bar'],
      ['Più di 200 persone','Commissione di vigilanza al posto della relazione del tecnico; la SCIA dell\'art. 68 non basta'],
      ['Più di 1.300 spettatori','Commissione provinciale per cinema, teatri e spettacoli viaggianti'],
      ['Più di 2.000 partecipanti','Fuori dalla SCIA semplificata per gli spettacoli dal vivo'],
      ['Più di 5.000 spettatori','Commissione provinciale per gli altri locali; biglietti nominativi (L. 232/2016, da rileggere)'],
      ['Ore 24','Oltre, la SCIA fino a 200 persone non basta; servono etilometro e tabelle alcolemiche'],
      ['Ore 1','Limite della SCIA semplificata per gli spettacoli dal vivo']]),
    p(el('b', null, 'Capienza stimata.'), ' Se nessun titolo la indica: superficie utile per 1,2 nelle sale da ballo e discoteche, per 0,7 nei locali di trattenimento (D.M. 19/8/1996, p. 4.1). Con 200 mq sono 240 e 140 persone. Nei teatri e cinema contano i posti autorizzati. Serve a documentare l\'affollamento, non sostituisce la capienza autorizzata.')),

  cap('Quadro delle violazioni', false,
    tab(['Violazione','Tipo','Sanzione'], [
      [sk('sp-senza-licenza','Spettacolo senza licenza o SCIA'),'VV','€ 258 – € 1.549'],
      [sk('sp-licenza-negata','Licenza negata, revocata o sospesa'),'VV','€ 413 – € 2.478'],
      [sk('sp-bar','Bar diventato locale di spettacolo'),'VV','€ 258 – € 1.549'],
      [sk('sp-agibilita','Senza agibilità'),'Reato','Arresto fino a 6 mesi e ammenda da € 103'],
      [sk('sp-prescrizioni','Prescrizioni di sicurezza'),'Reato','Arresto fino a 6 mesi e ammenda da € 103'],
      [sk('sp-prescr-interesse','Altre prescrizioni'),'Reato','Arresto fino a 3 mesi o ammenda fino a € 206'],
      [sk('sp-discoteca','Discoteca con un titolo mancante'),'Reato e VV','Una sanzione per ogni titolo'],
      [sk('sp-circolo-agib','Circolo che lavora come discoteca'),'Reato e VV','Artt. 681 e 666 c.p. insieme'],
      [sk('sp-scia-falsa','SCIA o relazione falsa'),'Reato','Reclusione da 1 a 3 anni'],
      [sk('sp-rumore-limiti','Rumore oltre i limiti'),'VV','€ 1.000 – € 10.000'],
      [sk('sp-rumore-ordinanza','Ordinanza sul rumore non rispettata'),'VV','€ 2.000 – € 20.000'],
      [sk('cp-659','Disturbo del riposo'),'Reato','Arresto fino a 3 mesi o ammenda fino a € 309'],
      [sk('alc-etilometro','Etilometro e tabelle dopo le 24'),'VV','€ 300 – € 1.200'],
      [sk('sp-fiamme','Fuochi e fontane scintillanti'),'Reato','Arresto fino a 1 mese, se c\'è pubblico']]),
    h('Contestarne più di una'),
    ul(li('Licenza e agibilità:', ' gli artt. 666 e 681 c.p. non si assorbono, perché proteggono interessi diversi. Si contestano entrambi.'),
       li('Troppe persone:', ' l\'art. 681 c.p. concorre con gli artt. 46 e 55 D.Lgs. 81/2008.'),
       li('Bar, igiene, rumore, suolo:', ' ogni titolo ha la sua sanzione, in aggiunta a quelle sullo spettacolo.')),
    h('Sequestro d\'urgenza'),
    p('Solo per il reato, se lasciare il locale aperto aggrava il pericolo e non si può attendere il giudice. Gli atti vanno al P.M. entro 48 ore, il P.M. chiede la convalida entro altre 48 (art. 321 c.p.p.).')),

  cap('Norme e circolari', false,
    tab(['Norma','A cosa serve'], [
      ['Art. 68 TULPS','Licenza per spettacoli, balli, circoli, scuole di ballo'],
      ['Art. 69 TULPS','Licenza per piccoli trattenimenti, esposizioni, musica all\'aperto'],
      ['Art. 71 TULPS','Il titolo vale solo per quel locale e quel tempo'],
      ['Art. 80 TULPS','Agibilità del locale'],
      ['Art. 9 TULPS','Prescrizioni: di sicurezza (art. 681 c.p.) o di pubblico interesse (art. 17 TULPS)'],
      ['Artt. 10 e 100 TULPS','Sospensione e revoca'],
      ['Artt. 118, 141, 141-bis, 142 Reg. TULPS','Circoli con invitati, verifiche, commissioni'],
      ['D.M. 19/8/1996 e D.M. 22/11/2022','Regole antincendio dei locali: si applica l\'uno o l\'altro'],
      ['D.P.R. 151/2011, art. 20 D.Lgs. 139/2006','SCIA antincendio e conseguenze'],
      ['D.M. 2/9/2021','Piano di emergenza'],
      ['Art. 7 D.L. 201/2024, art. 34 L. 182/2025','SCIA semplificata per gli spettacoli dal vivo'],
      ['D.P.R. 235/2001, D.M. 564/1992','Bar dei circoli'],
      ['L. 447/1995, D.P.R. 227/2011','Impatto acustico']]),
    h('Circolari'),
    ul(li('30/4/1996, n. 559/C.19144:', ' indizi di circolo solo di nome e di attività d\'impresa. Letta attraverso materiali di studio che la riportano.'),
       li('17/11/1998, n. 3469:', ' musica di sottofondo e allietamento'+RL+'.'),
       li('27/9/2002, n. 3605:', ' relazione del tecnico valida due anni'+RL+'.'),
       li('21/2/2013:', ' ricorrenze occasionali e locali fino a 200 persone. Letta attraverso materiali che la riportano.'),
       li('7/5/2024, n. 15015, e 17/7/2024, n. 24547:', ' SCIA semplificata, ballo escluso, una SCIA per evento. La seconda è da rileggere.'),
       li('Vigili del Fuoco, 15/1/2026, n. 674:', ' quando bar e ristoranti diventano locali di spettacolo.'),
       li('Min. Interno, 19/1/2026 e 5/2/2026:', ' controlli su locali e capienza, attività complementari diventate prevalenti. La seconda è da rileggere.'),
       li('Prefettura di Napoli, 19/1/2026, n. 19410:', ' agibilità e sicurezza dei locali'+RL+'.'))),

  cap('Sentenze', false,
    h('Circoli e luoghi aperti al pubblico'), elenco([CASS.c3314, CASS.c20268, CASS.c36647, 'Cons. Stato sez. V n. 204/1998: nome di circolo e tessera non escludono l\'impresa'+RL+'.', 'TAR Lombardia-Brescia sez. II, 10/12/2012: limite di 100 persone senza parere della commissione'+RL+'.']),
    h('Bar e spettacolo'), elenco([CASS.cs818, CASS.tarav, 'Cass. pen. sez. I nn. 3778/1994 e 2902/1994: televisore e musica registrata nel bar, nessuna licenza.', 'Cass. pen. sez. I nn. 9371/1996 e 10610/1997: karaoke organizzato e musica dal vivo in un\'impresa, licenza necessaria.']),
    h('Agibilità e sicurezza (art. 681 c.p.)'), elenco([CASS.c218, CASS.c25519, CASS.c27633, CASS.c3128, CASS.c34208, CASS.c43712, CASS.c2196, CASS.c31571, 'Cass. pen. 25/2/1997: le prescrizioni della commissione devono essere recepite in un atto che le imponga'+RL+'. Stesso principio in Cass. pen. nn. 40678/2023 e 38867/2024.', 'Trib. Genova 27/1/2017: spettacolo occasionale in un\'area annessa, art. 681 escluso'+RL+'.']),
    h('Licenza (art. 666 c.p.) e rapporti tra le norme'), elenco([CASS.c13541, CASS.c6275, 'Corte cost. n. 56/1970: niente licenza per i trattenimenti in luogo aperto al pubblico non organizzati in forma di impresa.', 'Corte cost. n. 142/1967: feste da ballo in luogo solo esposto al pubblico'+RL+'.']),
    h('Commissioni e responsabilità del Comune'), elenco(['Cass. pen. sez. I n. 383/1999: il parere viene prima della licenza'+RL+'.', 'Cass. pen. sez. IV 19/10/2018: la SCIA non esime dai controlli'+RL+'.', 'Cass. civ. sez. III n. 3951/2012: il Comune risponde dei danni da crollo di un palco, se non ha verificato'+RL+'.'])));
};

/* ---------- UNESCO: stradario e punteggio ---------- */
const POS = {"I":"interamente","?":"da accertare sulla cartografia","P":"solo in parte"};
const ZN = {A1:'Zona A · Area 1',A2:'Zona A · Area 2',A3:'Zona A · Area 3',B:'Zona B · Buffer zone',C:'Zona C'};
function normU(s){
  return s.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/[.'’,\-()]/g,' ').split(/\s+/).filter(Boolean).map(w=>U_SYN[w]||w);
}
const IDX = U_STRADE.map(([n,c]) => ({ n, z:[...c.matchAll(/(A[123]|B)([I?P])/g)].map(m=>[m[1],m[2]]), t:normU(n) }));
function cercaStrada(q){
  const qt = normU(q).filter(w=>!U_STOP.has(w));
  if (!qt.length) return [];
  const out = [];
  for (const s of IDX){
    let ok = true, score = 0;
    for (const w of qt){
      const i = s.t.findIndex(x=>x.startsWith(w));
      if (i<0){ ok=false; break; }
      score += (s.t[i]===w ? 2 : 1);
    }
    if (ok) out.push([score, s]);
  }
  return out.sort((a,b)=>b[0]-a[0] || a[1].n.localeCompare(b[1].n)).slice(0,30).map(x=>x[1]);
}
EXTRA.unesco = () => {
  const inp = el('input', {type:'search', placeholder:'es. tribunali, costantinopoli, s gregorio', autocomplete:'off'});
  const res = el('div', {class:'strade'});
  inp.addEventListener('input', () => {
    const r = cercaStrada(inp.value);
    if (!inp.value.trim()) { res.replaceChildren(); return; }
    if (!r.length) { res.replaceChildren(el('div', {class:'nota'}, 'Strada non trovata: il locale è in Zona C (regime ordinario, SCIA), salvo diverso riscontro sulla cartografia.')); return; }
    res.replaceChildren(...r.map(s => el('div', {class:'strada'+(s.z.length>1?' cavallo':'')},
      el('b', null, s.n),
      el('div', null, s.z.map(([a,p]) => el('span', {class:'zona z-'+a}, ZN[a]+' · '+POS[p]))))));
  });

  // punteggio
  const selZ = el('select', null, ['A1','A2','A3','B'].map(z=>el('option',{value:z},ZN[z])));
  const selA = el('select', null, el('option',{value:'somm'},'Somministrazione'), el('option',{value:'lab'},'Laboratorio / vicinato con consumo'));
  const selS = el('select', null, el('option',{value:'le'},'Fino a 150 mq'), el('option',{value:'gt'},'Oltre 150 mq'));
  const lista = el('div', {class:'crit'});
  const tot = el('div', {class:'calc-out'});
  function soglia(){
    if (selA.value==='somm'){ const s=U_SOGLIE.somm[selZ.value]; return selS.value==='le' ? s[1] : s[0]; }
    return U_SOGLIE.lab[selZ.value];
  }
  function ricalc(){
    let p = 0; lista.querySelectorAll('input:checked').forEach(c=>p+= +c.value);
    const s = soglia();
    tot.replaceChildren(el('div', {class: p>=s ? 'ok':'ko'}, 'Totale ', el('b', null, p), ' punti su soglia ', el('b', null, s), ' · ',
      p>=s ? 'il punteggio regge' : 'sotto soglia: requisito perso (art. 4 c.4), relazione al SUAP'));
  }
  function disegna(){
    selS.parentElement.hidden = selA.value!=='somm';
    lista.replaceChildren(...U_CRIT[selA.value].map(c => el('label', {class:'crit-r'},
      el('input', {type:'checkbox', value:c.p, 'data-g':c.g||'', on:{change:e=>{
        /* criteri dello stesso gruppo (superficie, fumi) sono alternativi: art. 9 Piano */
        if (c.g && e.target.checked) lista.querySelectorAll(`input[data-g="${c.g}"]`).forEach(x=>{ if (x!==e.target) x.checked=false; });
        ricalc(); }}}),
      el('span', null, el('b', null, c.n+'. '), c.t, el('span', {class:'piccolo'}, ' · sul posto: '+c.h)),
      el('span', {class:'pt'}, '+'+c.p))));
    ricalc();
  }
  [selZ, selA, selS].forEach(s=>s.addEventListener('change', disegna));
  const box2 = el('div', {class:'box'},
    el('h3', null, 'Il punteggio regge?'),
    el('p', {class:'piccolo'}, 'Spunta i criteri dichiarati nell\'asseverazione (chiedine copia al SUAP), poi togli quelli che sul posto non trovi.'),
    el('div', {class:'calc'}, el('label', null, 'Area ', selZ), el('label', null, 'Attività ', selA), el('label', null, 'Superficie ', selS)),
    lista, tot);
  setTimeout(disegna, 0);

  return el('div', null,
    el('div', {class:'box'},
      el('h3', null, 'In sintesi'),
      el('ul', null,
        el('li', null, 'Delib. C.C. n. 79 del 29/06/2026, in vigore dal 25/07/2026. Sostituisce il blocco triennale della delibera 246/2023.'),
        el('li', null, 'Zona A = Centro Storico UNESCO (aree 1 rosso, 2 arancione, 3 giallo); Zona B = Buffer zone; Zona C = resto della città.'),
        el('li', null, 'In Zona A e B apertura, trasferimento, ampliamento e subingresso richiedono autorizzazione (artt. 4 e 6), non SCIA.'),
        el('li', null, 'Requisiti e criteri dichiarati vanno mantenuti per tutta la vita dell\'autorizzazione (art. 4 cc.3-4).'),
        el('li', null, 'Locale all\'incrocio o al limite fra aree: vale l\'area più restrittiva (art. 1 c.6).'),
        el('li', null, 'Requisiti minimi somministrazione (art. 7): almeno 20 mq per i clienti, accessibilità ai disabili, nulla osta acustico richiesto, un sistema di sicurezza. Laboratorio (art. 8): 7 mq per il pubblico; vicinato: 20% della superficie per il consumo. Il dehors non conta.'),
        el('li', null, 'La P.M. accerta e contesta; diffida, revoca, divieto di prosecuzione e decadenza sono atti del SUAP.'))),
    el('div', {class:'box'},
      el('h3', null, 'In che zona si trova?'),
      el('p', {class:'piccolo'}, 'Stradario SUAP, luglio 2026 ('+U_STRADE.length.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' strade). Vale per consultazione: se non coincide con la cartografia della delibera, vale la cartografia.'),
      inp, res),
    box2);
};

/* ---------- strutture ricettive ---------- */
EXTRA.ric = () => el('div', null,
  el('div', {class:'box'},
    el('h3', null, 'Prima del controllo'),
    el('ul', null,
      el('li', null, 'Individua la tipologia effettiva dai servizi offerti e dal numero di camere: la tipologia decide la legge e gli importi.'),
      el('li', null, 'CIN, rilevatori di gas e monossido, estintori, Alloggiati Web e imposta di soggiorno valgono per tutte le strutture.'),
      el('li', null, 'Le sanzioni dell\'art. 13-ter D.L. 145/2023 non si applicano se lo stesso fatto è già punito dalla legge regionale (c.10).'),
      el('li', null, 'Immobili ante-1975 o vincolati: la non conformità al D.M. Sanità 1975 non è di per sé violazione (art. 10 cc.2 e 2-bis D.L. 76/2020). Verifica anno di costruzione e titoli edilizi prima di contestare rilievi igienico-sanitari.'))),
  el('h3', {style:'margin-top:26px'}, 'Requisiti per tipologia'),
  el('div', {class:'tipi'}, RIC_TIPI.map(t => el('div', {class:'tipo'}, el('h4', null, t.t), el('div', {class:'tn'}, t.n), el('ul', null, t.r.map(x=>el('li', null, x))))))
);

/* ---------- Reg. P.U.: mappa ---------- */
EXTRA.rpu = () => el('div', {class:'box'},
  el('h3', null, 'Mappa degli articoli'),
  el('p', {class:'piccolo'}, 'MAX = misura massima art. 7-bis TUEL, € 500, misura ridotta € 250. A18 = sanzione generale dell\'art. 18 c.1, € 25 – € 500, misura ridotta € 50. Numeri del testo coordinato vigente. Riverifica la lettera sul testo prima di scriverla.'),
  el('table', {class:'tab'}, el('thead', null, el('tr', null, el('th',null,'Art.'), el('th',null,'Condotta'), el('th',null,'Sanzione'))),
    el('tbody', null, MAPPA_RPU.map(r => el('tr', null, el('td',null,r[0]), el('td',null,r[1]), el('td',null,r[2]))))));

/* ---------- ordinanze ---------- */
EXTRA.ord = () => {
  const ord = VOCI.filter(v=>v.sez==='ord' && v.vigenza);
  const scadute = ord.filter(v=>statoVigenza(v.vigenza).cls==='b-scad');
  const vigenti = ord.filter(v=>statoVigenza(v.vigenza).cls==='b-vig');
  const inDeroga = ord.filter(v=>statoVigenza(v.vigenza).cls==='b-der');
  const inp = el('input', {type:'date', value:dataRif(), max:'2099-12-31', 'aria-label':'Data dell\'accertamento'});
  const cambia = () => { const x = inp.value; DATA_RIF = (x && x !== oggi()) ? x : ''; ridisegna(); };
  inp.addEventListener('change', cambia);
  const btnOggi = el('button', {class:'btn', type:'button'}, 'Oggi');
  btnOggi.addEventListener('click', ()=>{ DATA_RIF=''; ridisegna(); });
  const quando = DATA_RIF ? 'al '+fmtData(DATA_RIF) : 'oggi ('+fmtData(oggi())+')';
  return el('div', null,
    el('div', {class:'box data-acc'+(DATA_RIF?' passata':'')},
      el('h3', null, 'Data dell\'accertamento'),
      el('p', {class:'piccolo'}, 'Scegli la data del controllo per vedere quali ordinanze erano in vigore quel giorno. Conta la data di calendario del fatto: dopo mezzanotte è già il giorno dopo, mentre gli orari di chiusura si riferiscono al giorno in cui il locale ha aperto.'),
      el('div', {class:'data-riga'}, inp, DATA_RIF ? btnOggi : null),
      el('p', {class:'data-esito'}, 'In vigore '+quando+': '+(vigenti.length ? vigenti.length+' voci di ordinanza' : inDeroga.length ? 'nessuna voce applicabile, '+inDeroga.length+' in deroga' : 'nessuna delle ordinanze del prontuario')+'.'+(DATA_RIF?' La data scelta vale anche per i badge delle altre sezioni finché non premi «Oggi» o ricarichi la pagina.':''))),
    inDeroga.length ? el('div', {class:'nota forte'}, 'Deroga '+quando+': '+inDeroga.length+' voci di ordinanza non si applicano nelle ore dopo la mezzanotte (festività). Non contestarle per quella notte; restano ferme le altre norme, per esempio quelle su alcol e rumore.') : null,
    scadute.length ? el('div', {class:'nota forte'}, 'Attenzione: '+quando+' '+scadute.length+' voci riguardano ordinanze non in vigore. Restano qui per i verbali di fatti avvenuti durante la vigenza. Prima di contestare controlla l\'ordinanza in vigore alla data del fatto.') : null,
    el('div', {class:'box'},
      el('h3', null, 'Regole comuni'),
      el('ul', null,
        el('li', null, 'Gli orari si riferiscono al giorno in cui il locale apre: chiusura alle 02:00 di venerdì = notte tra venerdì e sabato.'),
        el('li', null, 'Asporto: non lo è la somministrazione ai tavoli del dehors autorizzato; lo è la consegna a chi si allontana col bicchiere o la bottiglia.'),
        el('li', null, 'Dove valgono più ordinanze, per ogni regola vince la più restrittiva.'),
        el('li', null, 'Reiterazione: sospensione ex art. 10 TULPS; inottemperanza ai provvedimenti: art. 650 c.p.'))));
};

/* ---------- allegati ---------- */
EXTRA.all = () => el('div', null,
  el('div', {class:'box'},
    el('h3', null, 'Tabella riepilogativa degli importi'),
    el('div', {class:'scroll'}, el('table', {class:'tab t-imp'},
      el('thead', null, el('tr', null, [['Sez.','c-sez'],['Fattispecie'],['Sanzionatoria','c-san'],['Edittale','c-ed'],['Misura ridotta'],['Verb.'],['Stato','c-st']].map(h=>el('th',{class:h[1]},h[0])))),
      el('tbody', null, VOCI.filter(v=>v.edittale && v.edittale!=='—').map(v => {
        const s = SEZIONI.find(x=>x.id===v.sez);
        return el('tr', null,
          el('td', {class:'c-sez'}, s.n),
          el('td', null, el('a', {href:'#'+v.sez+'/'+v.id}, v.titolo)),
          el('td', {class:'c-san'}, v.sanzionatoria), el('td', {class:'c-ed'}, v.edittale),
          el('td', null, (v.pmr||'').split(' — ')[0]), el('td', null, v.verbale),
          el('td', {class:'c-st'}, STATI[v.stato].txt));
      }))))),
  el('div', {class:'box'},
    el('h3', null, 'Autorità e proventi'),
    el('table', {class:'tab'}, el('tbody', null,
      [['L.R. 7/2020 commercio e somministrazione','Comune di Napoli'],
       ['Regolamenti e ordinanze comunali (art. 7-bis TUEL)','Comune di Napoli (art. 17 L. 689/1981)'],
       ['L. 447/1995 acustica (Disp. 12/2024)','Comune di Napoli, scritti al Sindaco'],
       ['Codice della Strada','Prefetto di Napoli (60 gg) o Giudice di Pace (30 gg)'],
       ['Artigianato','Regione Campania'],
       ['Etichettatura alimenti (D.Lgs. 231/2017)','ICQRF, proventi all\'Erario'],
       ['Igiene alimenti, alcol (L. 125/2001, D.L. 117/2007)','Da verificare sulla norma']
      ].map(r=>el('tr', null, el('td',null,r[0]), el('td',null,r[1])))))),
  el('div', {class:'box'},
    el('h3', null, 'Punti aperti'),
    el('ol', null, PUNTI_APERTI.map(p=>el('li', null, p)))),
  el('div', {class:'box'},
    el('h3', null, 'Fonti unite in questo prontuario'),
    el('ul', null,
      el('li', null, 'Prontuario Operativo Piazza Bellini v3.1 (O.S. 872/2026)'),
      el('li', null, 'Prontuario Piano UNESCO (Delib. C.C. 79/2026, stradario SUAP luglio 2026)'),
      el('li', null, 'Schemi del revisore dei verbali: aree pubbliche, Reg. P.U., Reg. serena convivenza'),
      el('li', null, 'Reg. P.U. (Del. C.C. 75/2022, testo coordinato) e art. 20 C.d.S. riletti il 20/12/2026')))
);

/*DOCUMENTI*/

/* ---------- ricerca ----------
   «art. 20», «art 20 cds», «artt. 13», «20»: prima le schede che hanno quell'articolo
   nella norma violata o sanzionatoria, poi quelle che lo citano altrove. Gli anni e i
   numeri di legge («L.R. 20/2025», «7/2020») non contano come articolo. */
function norm(s){ return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function testoVoce(v){ return [v.titolo,v.descr,v.violata,v.sanzionatoria,v.testo,v.note,(v.verifiche||[]).join(' ')].join(' '); }
const SUFF = '(?:-?(?:bis|ter|quater|quinquies|sexies))?';
const RE_ART = new RegExp('\\bartt?\\.?\\s*((?:\\d+'+SUFF+'(?![\\d/])(?:\\s*(?:,|e|-)\\s*(?=\\d))?)+)', 'g');
function articoli(s){
  const out = new Set(); let m; RE_ART.lastIndex = 0;
  const t = norm(s);
  while ((m = RE_ART.exec(t))) {
    const parti = m[1].split(/\s*(?:,|e)\s*/);
    parti.forEach(p => {
      const r = p.match(/^(\d+)-(\d+)$/);                      // intervallo: artt. 37-39
      if (r && +r[2] > +r[1] && +r[2] - +r[1] < 30) { for (let k=+r[1]; k<=+r[2]; k++) out.add(String(k)); }
      else { const x = p.replace(/\s+/g,'').replace(/^(\d+)-?(bis|ter|quater|quinquies|sexies)$/,'$1-$2'); if (x) out.add(x); }
    });
  }
  return out;
}
const IDX_V = VOCI.map(v => ({v,
  t: norm([testoVoce(v), v.norma||[], v.approf||[], v.casi||[]].flat(3).join(' ')),
  tit: norm(v.titolo),
  artN: articoli((v.violata||'')+' ; '+(v.sanzionatoria||'')),
  artA: articoli(testoVoce(v))}));
function parolaIntera(t, w){ return new RegExp('(^|[^\\w/])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\w/])').test(t); }
function ricerca(q){
  let qn = norm(q).trim();
  if (!qn) return null;
  /* articolo cercato: «art 20», «art. 20 bis», oppure un numero da solo */
  let art = null;
  const ma = qn.match(/\bartt?\.?\s*(\d+)(?:\s*-?\s*(bis|ter|quater|quinquies|sexies))?\b/);
  if (ma) { art = ma[1]+(ma[2]?'-'+ma[2]:''); qn = qn.replace(ma[0],' '); }
  const parole = qn.split(/\s+/).filter(w=>w.length>1 || /^\d$/.test(w));
  if (!art && parole.length===1 && /^\d+$/.test(parole[0])) { art = parole[0]; parole.length = 0; }
  const altre = x => parole.every(w => /^\d+$/.test(w) ? parolaIntera(x.t, w) : x.t.includes(w));
  let prime = [], seconde = [];
  if (art) {
    IDX_V.forEach(x => { if (!altre(x)) return;
      if (x.artN.has(art)) prime.push(x); else if (x.artA.has(art)) seconde.push(x); });
  } else {
    const r = IDX_V.filter(altre);
    const punti = x => parole.reduce((s,w)=>s+(x.tit.includes(w)?3:0)+(norm(x.v.violata+' '+x.v.sanzionatoria).includes(w)?2:0),0);
    prime = r.sort((a,b)=>punti(b)-punti(a));
  }
  const titolo = art ? 'Art. '+art.replace('-',' ')+(parole.length?' + «'+parole.join(' ')+'»':'') : '«'+q+'»';
  return {art, prime:prime.map(x=>x.v), seconde:seconde.map(x=>x.v), tot:prime.length+seconde.length, titolo};
}

/* ---------- pagina di ricerca ---------- */
let QUERY = '';
const RECENTI = 'prontuario-recenti';
function recenti(){ try { return (JSON.parse(localStorage.getItem(RECENTI))||[]).map(id=>VOCI.find(v=>v.id===id)).filter(Boolean); } catch(e){ return []; } }
function ricorda(id){ try { localStorage.setItem(RECENTI, JSON.stringify([id,...recenti().map(v=>v.id).filter(x=>x!==id)].slice(0,6))); } catch(e){} }
function paginaCerca(){
  const inp = el('input', {id:'q', type:'search', placeholder:'Parola o articolo', autocomplete:'off', enterkeyhint:'search', 'aria-label':'Cerca nel prontuario'});
  inp.value = QUERY;
  const ris = el('div', {class:'ris', 'aria-live':'polite'});
  const mostra = () => {
    QUERY = inp.value.trim();
    const r = ricerca(QUERY);
    if (!r){
      const rec = recenti();
      ris.replaceChildren(...[el('h2', null, 'Prova con'),
        el('div', {class:'chips'}, ['asporto','dehors','minori','vetro','musica','B&B','art. 20 cds','art. 145'].map(t => el('button', {type:'button', on:{click:()=>{ inp.value=t; mostra(); }}}, t))),
        rec.length ? el('h2', null, 'Aperte di recente') : null,
        rec.length ? el('div', {class:'righe'}, rec.map(v=>rigaVoce(v))) : null].filter(Boolean));
      return;
    }
    ris.replaceChildren(...[
      el('h2', null, r.tot+(r.tot===1?' risultato per ':' risultati per ')+r.titolo),
      r.art && r.prime.length ? el('p', {class:'piccolo', style:'margin-bottom:10px'}, 'Violazioni con l\'art. '+r.art.replace('-',' ')+' nella norma') : null,
      el('div', {class:'righe'}, r.prime.map(v=>rigaVoce(v))),
      r.seconde.length ? el('h2', null, 'Lo citano solo nelle note o nelle verifiche ('+r.seconde.length+')') : null,
      el('div', {class:'righe'}, r.seconde.map(v=>rigaVoce(v))),
      r.tot ? null : el('p', null, 'Nessuna scheda. Prova con un\'altra parola, per esempio asporto, dehors, minori, vetro, oppure con «art. 20 cds».'),
      r.art && r.tot ? el('p', {class:'piccolo', style:'margin-top:14px'}, 'Per restringere aggiungi la legge: «art. 20 cds», «art. 13 reg. p.u.», «art. 145 l.r.».') : null].filter(Boolean));
  };
  let t; inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(mostra, 120); });
  inp.addEventListener('keydown', e => { if (e.key==='Enter') inp.blur(); });
  mostra();
  main.replaceChildren(el('div', {class:'pagina'}, el('div', {class:'cerca-c'}, el('label', null, ico('cerca'), inp), el('a', {href:'#'}, 'Chiudi')), ris));
}
/* apertura dal pulsante: disegna e mette il cursore nello stesso tocco, così la tastiera si apre anche su iPhone */
function apriCerca(e){
  if (e) e.preventDefault();
  if (location.hash !== '#cerca') { location.hash = 'cerca'; route(); }
  const q = $('#q'); q.focus(); q.select();
}

/* ---------- giorno e notte ---------- */
function tastoLuce(){
  const b = el('button', {type:'button', class:'luce'}), giorno = () => document.documentElement.dataset.luce==='giorno';
  const segna = () => { b.replaceChildren(ico(giorno()?'luna':'sole')); b.setAttribute('aria-label', giorno()?'Passa ai colori per la notte':'Passa ai colori per il sole'); b.title = b.getAttribute('aria-label'); };
  b.addEventListener('click', () => {
    const n = giorno()?'notte':'giorno', cambia = () => { document.documentElement.dataset.luce = n; segna(); };
    try { localStorage.setItem('prontuario-luce', n); } catch(e){}
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) { cambia(); return; }
    const q = b.getBoundingClientRect(), x = q.left+q.width/2, y = q.top+q.height/2, raggio = Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y));
    document.startViewTransition(cambia).ready.then(() => document.documentElement.animate(
      {clipPath:[`circle(0 at ${x}px ${y}px)`, `circle(${raggio}px at ${x}px ${y}px)`]},
      {duration:480, easing:'cubic-bezier(.3,0,.2,1)', pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
  });
  segna(); return b;
}
try { document.documentElement.dataset.luce = localStorage.getItem('prontuario-luce')==='giorno' ? 'giorno' : 'notte'; } catch(e){}

/* su iPhone lo stato premuto dei tasti funziona solo se la pagina ascolta il tocco */
document.addEventListener('touchstart', ()=>{}, {passive:true});

/* ---------- navigazione fissa ---------- */
function disegnaDock(id, voce){
  const cerca = (cls, t) => el('a', {class:cls, href:'#cerca', 'aria-label':'Cerca', on:{click:apriCerca}}, ico('cerca'), t);
  $('#dock').replaceChildren(...[
    el('a', {class:'q', href:'#', 'aria-label':'Indice'}, ico('casa')),
    COPIA_ORA ? cerca('q') : cerca('lungo', 'Cerca parola o articolo'),
    COPIA_ORA ? pulsanteCopia('azione') : el('a', {class:'q', href:'#isp', 'aria-label':'Checklist di ispezione'}, ico('isp'))]);
  const l = $('#lato'), y = l.scrollTop;
  l.replaceChildren(el('b', null, el('a', {href:'#'}, 'Prontuario unico')),
    el('a', {class:'l-c', href:'#cerca', on:{click:apriCerca}}, ico('cerca'), 'Cerca', el('kbd', null, '/')),
    ...GRUPPI.flatMap(([t, ids]) => [el('h2', null, t), ...ids.map(k => { const s = SEZIONI.find(x=>x.id===k);
      return el('a', {class:'l-v', href:'#'+k, 'aria-current':k===id?'page':null}, ico(k), el('span', null, s.titolo), el('span', null, quante(k)||'')); })]), tastoLuce());
  l.scrollTop = y;
}

/* ---------- routing ----------
   Tornando indietro si ritrova il punto in cui si era; aprendo una pagina nuova si parte dall'alto. */
try { history.scrollRestoration = 'manual'; } catch(e){}
const PILA = [], POS_Y = {};
let ORA = null;
window.addEventListener('scroll', () => { if (ORA != null && location.hash === ORA) POS_Y[ORA] = scrollY; }, {passive:true});
function route(){
  const hash = location.hash;
  if (hash === ORA) return;
  const el0 = $('.coppia > .elenco'), yEl = el0 ? el0.scrollTop : 0, sezPrima = (ORA||'').slice(1).split('/')[0];
  const indietro = PILA.length > 1 && PILA[PILA.length-2] === hash;
  if (indietro) PILA.pop(); else PILA.push(hash);
  ORA = hash; COPIA_ORA = null; spia = null;
  const [id, voce] = decodeURIComponent(hash.slice(1)).split('/');
  if (id==='cerca') paginaCerca(); else if (id==='novita') paginaNovita(); else if (!id) home(); else sezione(id, voce);
  if (voce) ricorda(voce);
  disegnaDock(id, voce);
  const el1 = $('.coppia > .elenco'); if (el1 && id===sezPrima) el1.scrollTop = yEl;
  window.scrollTo(0, indietro ? (POS_Y[hash]||0) : 0);
}
function ridisegna(){ ORA = null; PILA.pop(); const y = scrollY; route(); window.scrollTo(0, y); }
window.addEventListener('hashchange', route);
LARGO.addEventListener('change', ridisegna);
document.addEventListener('keydown', e => {
  if ((e.key==='/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) || (e.key==='k' && (e.metaKey||e.ctrlKey))) apriCerca(e);
});
route();
})();
