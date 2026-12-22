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
  gen:'<path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0zM8 21h8"/>',
  comm:'<path d="M3 9l1.5-5h15L21 9M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8M10 21v-5h4v5"/>',
  somm:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
  ric:'<path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 14h18M3 18v2M21 18v2M7 9V6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3"/>',
  unesco:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M2 10h20L12 3z"/>',
  cap:'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
  alcol:'<path d="M8 3h8l-1 7a3 3 0 0 1-6 0zM12 13v6M8 21h8"/>',
  ord:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
  acu:'<path d="M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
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

/* ---------- scheda voce ---------- */
function riga(lbl, val){
  if (!val || (Array.isArray(val) && !val.length)) return null;
  const v = Array.isArray(val) ? el('ul', null, val.map(x=>el('li', null, x))) : val;
  return el('div', {class:'riga'}, el('div', {class:'lbl'}, lbl), el('div', {class:'val'}, v));
}

function scheda(v, aperta){
  const st = STATI[v.stato] || STATI.ver;
  const vg = statoVigenza(v.vigenza);
  const sez = SEZIONI.find(s=>s.id===v.sez);
  const det = el('details', {class:'voce st-'+v.stato+(vg && vg.cls==='b-scad' ? ' scaduta':''), id:'v-'+v.id});
  if (aperta) det.open = true;
  det.append(el('summary', null,
    el('span', {class:'v-tit'}, v.titolo),
    v.descr ? el('span', {class:'v-descr'}, v.descr) : null,
    el('span', {class:'badges'},
      el('span', {class:'b b-'+(v.verbale==='CC'?'cc':v.verbale==='PG'?'pg':'vv')}, v.verbale),
      v.pmr && v.pmr !== '—' ? el('span', {class:'b b-pmr'}, v.pmr.split(' — ')[0].split(';')[0]) : null,
      el('span', {class:'b '+st.cls}, st.txt),
      vg ? el('span', {class:'b '+vg.cls}, vg.txt) : null)
  ));
  const corpo = el('div', {class:'corpo'},
    v.descr ? el('p', {class:'descr'}, v.descr) : null,
    riga('Norma violata', v.violata),
    riga('Sanzionatoria', v.sanzionatoria),
    riga('Edittale', v.edittale),
    riga('Misura ridotta', v.pmr),
    riga('Proventi e autorità', v.proventi),
    riga('Misure e provvedimenti', v.misure),
    riga('Atti da redigere', v.atti),
    riga('Cosa verificare', v.verifiche)
  );
  if (v.testo){
    const btn = el('button', {class:'btn', type:'button'}, 'Copia');
    btn.addEventListener('click', ()=>copia(v.testo, btn));
    corpo.append(el('div', {class:'testo'},
      el('div', {class:'testo-h'}, el('span', null, 'Testo per il campo del verbale ('+v.verbale+')'), btn),
      el('pre', null, v.testo)));
  }
  if (v.note) corpo.append(el('div', {class:'nota'}, v.note));
  corpo.append(segnala(v));
  corpo.append(el('div', {class:'fonte'}, 'Fonte: '+(v.fonte||'—')+' · Sezione '+sez.n+' '+sez.titolo+(v.rev?' · Rivista il '+v.rev:'')));
  det.append(corpo);
  return det;
}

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

/* ---------- home ---------- */
function home(){
  const tot = VOCI.length, ok = VOCI.filter(v=>v.stato==='ok').length, ver = VOCI.filter(v=>v.stato==='ver').length;
  const stat = (n,l,c) => el('div', {class:'stat '+(c||'')}, el('div', {class:'stat-n'}, n), el('div', {class:'stat-l'}, l));
  main.replaceChildren(
    el('section', {class:'hero'},
      el('div', {class:'eyebrow'}, 'Polizia Municipale di Napoli · U.O. San Lorenzo'),
      el('h1', null, 'Prontuario unico di ', el('span', {class:'grad'}, 'polizia amministrativa')),
      el('p', {class:'lead'}, 'Norme, importi, atti e testo del verbale per ogni fattispecie, in un solo posto. Funziona anche offline.'),
      el('div', {class:'stats'}, stat(SEZIONI.length,'sezioni'), stat(tot,'fattispecie'), stat(ok,'riscontrate sul testo','s-ok'), stat(ver,'da verificare','s-ver'))),
    el('div', {class:'griglia'}, SEZIONI.map(s => {
      const n = VOCI.filter(v=>v.sez===s.id || (v.sez2||[]).includes(s.id)).length;
      return el('a', {class:'card', href:'#'+s.id},
        el('div', {class:'card-top'}, ico(s.id,'card-ic'), el('span', {class:'card-num'}, String(s.n).padStart(2,'0'))),
        el('div', {class:'card-t'}, s.titolo), el('div', {class:'card-d'}, s.desc),
        el('div', {class:'card-n'}, n ? n+' fattispecie' : 'Guida e strumenti', el('span', {class:'card-go'}, '→')));
    })),
    el('p', {class:'avviso'}, 'Strumento di consultazione per il personale: non sostituisce i testi normativi. Norme e importi vanno riscontrati sul testo vigente alla data del fatto; le voci «Da verificare» prima della contestazione.')
  );
  window.scrollTo(0,0);
}

/* ---------- sezione ---------- */
const EXTRA = {};
function sezione(id, voceId){
  const s = SEZIONI.find(x=>x.id===id);
  if (!s) return home();
  const voci = VOCI.filter(v=>v.sez===id || (v.sez2||[]).includes(id));
  if (id==='ord'){ const peso = v => { const g = statoVigenza(v.vigenza); return !g ? 1 : g.cls==='b-scad' ? 2 : 0; }; voci.sort((a,b)=>peso(a)-peso(b)); }
  const lista = el('div', {class:'lista'});
  let filtro = 'tutte';
  const FILTRI = [['tutte','Tutte'],['VV','VV'],['CC','CC'],['PG','Reato'],['ver','Da verificare']];
  const chips = el('div', {class:'chips'});
  function disegna(){
    const vv = voci.filter(v => filtro==='tutte' || v.verbale===filtro || v.stato===filtro);
    lista.replaceChildren(...vv.map(v => scheda(v, v.id===voceId)));
    chips.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.f===filtro));
  }
  FILTRI.forEach(([k,l]) => {
    const n = k==='tutte' ? voci.length : voci.filter(v=>v.verbale===k||v.stato===k).length;
    if (!n) return;
    chips.append(el('button', {type:'button', 'data-f':k, on:{click:()=>{filtro=k; disegna();}}}, l, el('span', {class:'chip-n'}, n)));
  });
  main.replaceChildren(...[
    el('div', {class:'sez-h'},
      el('a', {href:'#', class:'indietro'}, ico('freccia'), 'Indice'),
      el('div', {class:'sez-tit'}, ico(id,'sez-ic'), el('div', null,
        el('div', {class:'eyebrow'}, 'Sezione '+String(s.n).padStart(2,'0')),
        el('h2', null, s.titolo))),
      el('p', null, s.desc)),
    EXTRA[id] ? EXTRA[id]() : null,
    voci.length ? el('div', {class:'lista-h'}, el('h3', null, 'Fattispecie'), chips) : null,
    voci.length ? lista : null
  ].filter(Boolean));
  disegna();
  if (voceId){ const t = $('#v-'+voceId); if (t) t.scrollIntoView({block:'start'}); }
  else window.scrollTo(0,0);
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
  const cambia = () => { const x = inp.value; DATA_RIF = (x && x !== oggi()) ? x : ''; sezione('ord'); };
  inp.addEventListener('change', cambia);
  const btnOggi = el('button', {class:'btn', type:'button'}, 'Oggi');
  btnOggi.addEventListener('click', ()=>{ DATA_RIF=''; sezione('ord'); });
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
    el('div', {class:'scroll'}, el('table', {class:'tab'},
      el('thead', null, el('tr', null, ['Sez.','Fattispecie','Sanzionatoria','Edittale','Misura ridotta','Verb.','Stato'].map(h=>el('th',null,h)))),
      el('tbody', null, VOCI.filter(v=>v.edittale && v.edittale!=='—').map(v => {
        const s = SEZIONI.find(x=>x.id===v.sez);
        return el('tr', null,
          el('td', null, s.n),
          el('td', null, el('a', {href:'#'+v.sez+'/'+v.id}, v.titolo)),
          el('td', null, v.sanzionatoria), el('td', null, v.edittale),
          el('td', null, (v.pmr||'').split(' — ')[0]), el('td', null, v.verbale),
          el('td', null, el('span', {class:'b '+STATI[v.stato].cls}, STATI[v.stato].txt)));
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
  t: norm(testoVoce(v)),
  tit: norm(v.titolo),
  artN: articoli((v.violata||'')+' ; '+(v.sanzionatoria||'')),
  artA: articoli(testoVoce(v))}));
function parolaIntera(t, w){ return new RegExp('(^|[^\\w/])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\w/])').test(t); }
function ricerca(q){
  let qn = norm(q).trim();
  if (!qn) return route();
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
  const tot = prime.length + seconde.length;
  const titolo = art ? 'Art. '+art.replace('-',' ')+(parole.length?' + «'+parole.join(' ')+'»':'') : '«'+q+'»';
  main.replaceChildren(...[
    el('div', {class:'sez-h'}, el('a', {href:'#', class:'indietro'}, ico('freccia'), 'Indice'), el('h2', null, tot+' risultati per '+titolo)),
    art && prime.length ? el('h3', {class:'ris-h'}, 'Violazioni con l\'art. '+art.replace('-',' ')+' nella norma ('+prime.length+')') : null,
    ...prime.map(x=>scheda(x.v,false)),
    seconde.length ? el('h3', {class:'ris-h'}, 'Lo citano solo nelle note o nelle verifiche ('+seconde.length+')') : null,
    ...seconde.map(x=>scheda(x.v,false)),
    tot ? null : el('p', {class:'nota'}, 'Nessuna voce. Prova con un\'altra parola (es. asporto, dehors, minori, vetro) o con «art. 20 cds».'),
    art && tot ? el('p', {class:'piccolo'}, 'Per restringere aggiungi la legge: «art. 20 cds», «art. 13 reg. p.u.», «art. 145 l.r.».') : null
  ].filter(Boolean));
}

/* ---------- routing ---------- */
function route(){
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h) return home();
  const [id, voce] = h.split('/');
  sezione(id, voce);
}
window.addEventListener('hashchange', () => { $('#q').value=''; route(); });
let t;
$('#q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(()=>ricerca(e.target.value.trim()), 150); });
document.addEventListener('keydown', e => { if ((e.key==='/' || (e.key==='k' && (e.metaKey||e.ctrlKey))) && document.activeElement!==$('#q')) { e.preventDefault(); $('#q').focus(); } if (e.key==='Escape' && document.activeElement===$('#q')) { $('#q').value=''; $('#q').blur(); route(); } });
$('#search-ico').append(ico('cerca'));
$('#agg').textContent = 'v'+VERSIONE+' · aggiornato al '+fmtData(AGGIORNATO);
route();
})();
