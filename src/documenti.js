/* ══════════════════════════════════════════════════════════════════════
   DOCUMENTI — fac-simile schematici con i punti da controllare.
   Impaginazione indicativa, dati inventati: servono a sapere DOVE guardare.
   Ogni documento: righe del fac-simile [etichetta, valore, n. del punto]
   e punti [titolo, cosa controllare].
   ══════════════════════════════════════════════════════════════════════ */
SEZIONI.splice(SEZIONI.findIndex(s=>s.id==='all'), 0,
  { id:'doc', titolo:'Cosa controllare', icona:'📄',
    desc:'Il controllo passo per passo: identificare l\'attività con lo scontrino, confrontare denominazione e P.IVA con la SCIA, poi i titoli. Con fac-simili ricostruiti su documenti veri, tutti i dati inventati, e lo zoom sui punti da verificare.' });
SEZIONI.forEach((s,i)=>{ s.n = i+1; });

const DOCUMENTI = [
{ id:'scia', titolo:'SCIA commerciale (modulo unificato)', sotto:'Quadri principali del modulo',
  intesta:['SEGNALAZIONE CERTIFICATA DI INIZIO ATTIVITÀ','Esercizio di vicinato / Somministrazione di alimenti e bevande'],
  righe:[
    ['Quadro A — Titolare','Cognome ___ Nome ___ · in qualità di ___',1],
    ['Quadro B — Ubicazione','Via ___ n. ___ · dati catastali ___',2],
    ['Quadro C — Tipo di segnalazione','☐ Avvio  ☐ Subingresso  ☐ Trasferimento  ☐ Ampliamento',3],
    ['Quadro D — Settore','☐ Alimentare  ☐ Non alimentare · Superficie di vendita mq ___',4],
    ['Quadro E — Requisiti','Morali ☑ · Professionali (alimentare) ☑ — preposto ___',5],
    ['Allegati','Notifica sanitaria ☐ · Planimetria ☐ · Procura ☐',6],
    ['Firma','Firmato digitalmente',null]
  ],
  punti:[
    ['Titolare','Chi è il titolare e in che veste (titolare, legale rappresentante). L\'obbligato in solido nel verbale è l\'impresa (ditta o società), in persona del legale rappresentante.'],
    ['Ubicazione','Indirizzo e civico del locale. Per il Piano UNESCO serve per zona e area.'],
    ['Tipo di segnalazione','Un subingresso deve dirlo. Se il gestore è cambiato e la SCIA è ancora del precedente, il subingresso non è stato comunicato.'],
    ['Settore merceologico e superficie','Se vende alimenti il settore alimentare deve essere spuntato. La superficie dichiarata va confrontata con quella effettiva.'],
    ['Requisiti professionali','Per l\'alimentare serve il requisito professionale del titolare o di un preposto: annota il nome.'],
    ['Allegati','Senza la parte sanitaria la SCIA commerciale non basta per gli alimenti: serve anche la notifica sanitaria.']
  ]},

{ id:'concessione', titolo:'Concessione con QR code (schema)', sotto:'Le concessioni più recenti riportano il QR code collegato alla planimetria',
  intesta:['COMUNE DI NAPOLI — SUAP','PROVVEDIMENTO DI CONCESSIONE DI SUOLO PUBBLICO'],
  righe:[
    ['Provvedimento','N. ___ del 00/00/2026',1],
    ['Concessionario','DENOMINAZIONE ___ (insegna ___)',null],
    ['Ubicazione','Via ___ n. ___ — lato ___',2],
    ['Superficie','mq ___ (ml ___ × ml ___)',3],
    ['Periodo','dal 00/00/2026 al 00/00/2026 · orario ___',4],
    ['Elementi','n. ___ tavoli · n. ___ sedie · ombrelloni · pedane ☐',5],
    ['QR code','▣ collega alla planimetria presentata',6]
  ],
  qr:true,
  punti:[
    ['Numero e data','Gli estremi del provvedimento vanno nel verbale per l\'eccedente o il difforme.'],
    ['Ubicazione e lato','Il dehors deve stare dove dice il titolo, nel lato indicato.'],
    ['Superficie','Misura con la rullina e confronta: la differenza in mq è l\'eccedenza da scrivere e da recuperare col C.U.P.'],
    ['Periodo','Una concessione scaduta equivale a nessuna concessione: è occupazione senza titolo.'],
    ['Elementi autorizzati','Pedane, coperture, chiusure laterali o fioriere non previste sono difformità.'],
    ['QR code','Va esposto in modo ben visibile (art. 3, primo capoverso, Reg. serena convivenza, Del. C.C. 54/2022; sanzione art. 5: € 500, misura ridotta € 250). Inquadralo: apre la planimetria sul sito verificadehors del Comune. Se il provvedimento non ha il QR, la mancata esposizione non si contesta.']
  ]},

{ id:'sanitaria', titolo:'Notifica sanitaria (registrazione Reg. CE 852/2004)', sotto:'Notifica ai fini della registrazione dell\'operatore alimentare',
  intesta:['NOTIFICA AI FINI DELLA REGISTRAZIONE','Art. 6 Reg. CE 852/2004 — ASL Napoli 1 Centro'],
  righe:[
    ['Operatore (OSA)','DENOMINAZIONE ___ · C.F./P.IVA ___',null],
    ['Stabilimento','Via ___ n. ___ — Napoli',1],
    ['Attività','☐ Somministrazione  ☐ Vendita  ☐ Laboratorio  ☐ Deposito',2],
    ['Tipo di notifica','☐ Avvio  ☐ Subingresso  ☐ Modifica significativa',3],
    ['Protocollo SUAP','SUAP/2026/0000000 del 00/00/2026',4],
    ['N. registrazione ASL','___________',5]
  ],
  punti:[
    ['Stabilimento','La notifica è per lo stabilimento: un altro indirizzo non vale.'],
    ['Attività','Deve comprendere quello che si fa: chi prepara cibi deve aver notificato la preparazione, non solo la vendita.'],
    ['Tipo di notifica','Al cambio di gestore e per le modifiche rilevanti la registrazione va aggiornata. Se manca del tutto la notifica: € 1.500 – € 9.000; se manca l\'aggiornamento: € 500 – € 3.000 (art. 6 c.3 D.Lgs. 193/2007). Quale delle due si applica al subingresso va chiarito con l\'ASL.'],
    ['Protocollo','È la prova della presentazione, come per la SCIA.'],
    ['Numero di registrazione','Se c\'è, annotalo. Può comparire anche esposto nel locale.']
  ]},

{ id:'cin', titolo:'CIN — Codice Identificativo Nazionale', sotto:'Strutture ricettive e locazioni turistiche',
  intesta:['MINISTERO DEL TURISMO — BDSR','CODICE IDENTIFICATIVO NAZIONALE'],
  righe:[
    ['CIN','IT063049X0XXXXXXXX',1],
    ['Tipologia','B&B / Casa vacanze / Affittacamere / Locazione turistica',2],
    ['Indirizzo','Via ___ n. ___ — Napoli',3],
    ['Esposizione','Targa o cartello all\'esterno dello stabile',4],
    ['Annunci','Il CIN va riportato in ogni annuncio',5]
  ],
  punti:[
    ['Il codice','Inizia con IT e contiene il codice ISTAT del Comune (Napoli 063049). Riscontralo sulla banca dati nazionale.'],
    ['Tipologia','Deve corrispondere a come la struttura lavora davvero.'],
    ['Indirizzo','Ogni unità ha il suo CIN: un CIN di un\'altra unità non copre quella controllata.'],
    ['Esposizione','Mancata esposizione: art. 13-ter c.6 e c.9 D.L. 145/2023.'],
    ['Annunci','Annuncio senza CIN: stessa sanzione e rimozione dell\'annuncio.']
  ]}
];

const DOC_REALI = /*REALI*/[];
const DOC_IMG = /*IMG*/{};
(function(){
  /* una regola CSS per pagina: l'immagine è nel file una volta sola */
  const st = document.createElement('style');
  st.textContent = Object.entries(DOC_IMG).map(([k,u]) => `.pg-${k}{background-image:url(${u})}`).join('\n');
  document.head.append(st);
})();
const PAG_R = 842/595;   /* A4: altezza / larghezza */

function docReale(d){
  let pagina = d.pagine[0];
  const img = el('div', {class:'r-img', role:'img', 'aria-label':d.titolo+' — fac-simile con dati inventati'});
  const box = el('div', {class:'r-box'});
  const pins = el('div', {class:'r-pins'});
  const tabs = el('div', {class:'r-tabs'});
  const lista = el('ol', {class:'doc-punti'});
  const vai = (n, idx) => {
    pagina = n;
    img.className = 'r-img pg-'+d.id+'-'+n;
    tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.p === n));
    pins.replaceChildren(...d.punti.map((p,i) => p.pag !== n ? null : el('button', {type:'button', class:'pin', style:`left:${p.box[0]*100}%;top:${p.box[1]*100}%`, 'aria-label':'Punto '+(i+1), on:{click:()=>scegli(i, true)}}, i+1)).filter(Boolean));
    if (idx == null) box.style.display = 'none';
  };
  const scegli = (i, daPin) => {
    const p = d.punti[i];
    if (p.pag !== pagina) vai(p.pag, i);
    const [x,y,w,h] = p.box;
    Object.assign(box.style, {display:'block', left:x*100+'%', top:y*100+'%', width:w*100+'%', height:h*100+'%'});
    lista.querySelectorAll('li').forEach((li,k) => li.classList.toggle('on', k === i));
    if (daPin) lista.children[i].scrollIntoView({block:'nearest', behavior:'smooth'});
  };
  d.pagine.forEach(n => tabs.append(el('button', {type:'button', 'data-p':n, on:{click:()=>vai(n)}}, 'Pag. '+n)));
  d.punti.forEach((p,i) => {
    const [x,y,w,h] = p.box;
    const zoom = el('div', {class:'r-zoom pg-'+d.id+'-'+p.pag, style:
      `aspect-ratio:${(w/(h*PAG_R)).toFixed(3)};width:min(100%,${Math.round(200*w/(h*PAG_R))}px);background-size:${(100/w).toFixed(2)}% auto;`+
      `background-position:${w<1?(x/(1-w)*100).toFixed(2):0}% ${h<1?(y/(1-h)*100).toFixed(2):0}%`});
    zoom.addEventListener('click', e => { e.stopPropagation(); scegli(i); ingrandisci(zoom); });
    lista.append(el('li', {on:{click:()=>scegli(i)}},
      el('span', {class:'pin'}, i+1),
      el('div', {class:'r-testo'}, el('b', null, p.t), el('p', null, p.d), zoom)));
  });
  vai(pagina);
  const foglio = el('div', {class:'r-foglio'}, tabs, el('div', {class:'r-pag'}, img, box, pins),
    el('div', {class:'piccolo'}, 'Fac-simile: tutti i dati sono inventati. Tocca un numero o un punto della lista.'));
  return el('div', {class:'doc', id:'d-r-'+d.id},
    el('div', {class:'doc-h'}, el('h4', null, d.titolo), el('span', {class:'piccolo'}, d.sotto)),
    el('div', {class:'doc-g'}, foglio, lista));
}

function ingrandisci(z){
  const c = z.cloneNode(); c.className += ' big'; c.style.width = ''; 
  const ov = el('div', {class:'r-ov', on:{click:()=>ov.remove()}}, c, el('div', {class:'piccolo'}, 'Tocca per chiudere'));
  document.addEventListener('keydown', function esc(e){ if(e.key==='Escape'){ ov.remove(); document.removeEventListener('keydown', esc);} });
  document.body.append(ov);
}


/* ── Il controllo passo per passo ─────────────────────────────────── */
const PASSI = [
  { t:'Da fuori, prima di entrare', d:'Guarda insegna, tipo di attività, dehors e arredi esterni, QR code della concessione esposto, musica udibile fuori, targa del CIN per le strutture ricettive. Annota ora e indirizzo con il civico.', vai:[] },
  { t:'Entra e identifica l\'attività', d:'Qualificati e chiedi uno scontrino (documento commerciale) o fattene emettere uno. È il modo più rapido per sapere CHI gestisce davvero il locale: denominazione, indirizzo e P.IVA sono stampati in testa. L\'insegna da sola non basta: spesso è diversa dalla ragione sociale.', vai:['scontrino'] },
  { t:'Identifica chi è presente', d:'Chiedi un documento a chi trovi e in che veste è lì: titolare, legale rappresentante, preposto o dipendente. Serve per il verbale e per sapere a chi contestare.', vai:[] },
  { t:'Chiedi i titoli', d:'Ricevuta SUAP della SCIA (con la parte sanitaria se si trattano alimenti), concessione di suolo se c\'è un dehors, nulla osta acustico se c\'è musica, CIN per le strutture ricettive. Una bozza, una mail o la sola domanda non sono titoli: serve la ricevuta con il protocollo.', vai:['r-ricevuta-somm','r-ricevuta-vic','r-concessione','r-acustico'] },
  { t:'Confronta scontrino e SCIA', d:'Denominazione e P.IVA dello scontrino devono coincidere con il quadro "Impresa" della ricevuta SUAP, e l\'indirizzo con quello dell\'impianto. Se la P.IVA è diversa, il locale è gestito da un soggetto diverso da chi ha presentato la SCIA: verifica se c\'è un subingresso o un affitto d\'azienda comunicato. Usa il confronto qui sotto.', vai:['confronto'] },
  { t:'Confronta quello che vedi con i titoli', d:'L\'attività svolta deve essere tra gli "interventi attivati" della ricevuta (somministrazione, sanitaria, alcolici; vicinato alimentare o non alimentare). Per il dehors misura i mq e controlla tipologia, prescrizioni e scadenza. Per la musica controlla impianti e prescrizioni del nulla osta.', vai:['r-ricevuta-somm','r-concessione','r-acustico'] },
  { t:'Annota gli estremi', d:'Per ogni titolo: numero di protocollo e data, codice pratica, intestatario. Sono i dati che vanno nel verbale o nella relazione. Poi passa alla scheda della fattispecie nelle altre sezioni del prontuario.', vai:[] }
];

/* scontrino di esempio: dati inventati */
const SCONTRINO = {
  testa:['PIZZERIA ESEMPIO S.R.L.','VIA DEGLI ESEMPI, 10','80138 NAPOLI (NA)','P.IVA 01234567897'],
  righe:[["1 X CAFFE'",'1,20'],['1 X ACQUA NAT. 0,5L','1,00'],['1 X CORNETTO','1,50']],
  totale:'3,70', iva:'0,49', data:'20-12-2026 10:42', num:'0012-0034', rt:'RT 99MEX000000'
};

function cifraPiva(p){
  if (!/^\d{11}$/.test(p)) return false;
  let s = 0;
  for (let i=0;i<11;i++){ let d = +p[i]; if (i%2){ d*=2; if (d>9) d-=9; } s+=d; }
  return s%10 === 0;
}

function scontrinoFac(){
  const r = (n, ...k) => el('div', {class:'sc-r'+(n?' hl':''), 'data-n':n||''}, ...k, n?el('span',{class:'pin'},n):null);
  return el('div', {class:'scontrino'},
    el('div', {class:'filigrana'}, 'FAC-SIMILE'),
    r(1, el('b', null, SCONTRINO.testa[0])),
    r(3, el('span', null, SCONTRINO.testa[1]+' — '+SCONTRINO.testa[2])),
    r(2, el('span', null, SCONTRINO.testa[3])),
    el('div', {class:'sc-t'}, 'DOCUMENTO COMMERCIALE', el('br'), 'di vendita o prestazione'),
    el('div', {class:'sc-g'}, SCONTRINO.righe.map(([a,b]) => el('div', {class:'sc-l'}, el('span',null,a), el('span',null,b)))),
    el('div', {class:'sc-l sc-tot'}, el('span',null,'TOTALE COMPLESSIVO'), el('span',null,SCONTRINO.totale)),
    el('div', {class:'sc-l'}, el('span',null,'di cui IVA'), el('span',null,SCONTRINO.iva)),
    el('div', {class:'sc-l'}, el('span',null,'Pagamento contante'), el('span',null,SCONTRINO.totale)),
    r(4, el('span', null, SCONTRINO.data)),
    el('div', {class:'sc-l'}, el('span',null,'DOCUMENTO N. '+SCONTRINO.num), el('span',null,'')),
    el('div', {class:'sc-c'}, SCONTRINO.rt));
}

function confrontoPiva(){
  const out = el('div', {class:'cf-out'});
  const campo = (lab, ph) => el('label', {class:'cf-f'}, el('span', null, lab), el('input', {inputmode:'numeric', maxlength:'13', placeholder:ph, autocomplete:'off'}));
  const a = campo('P.IVA sullo scontrino', '11 cifre');
  const b = campo('P.IVA sulla ricevuta SUAP (quadro 3)', '11 cifre');
  const pulisci = v => v.replace(/\D/g,'');
  const aggiorna = () => {
    const x = pulisci(a.querySelector('input').value), y = pulisci(b.querySelector('input').value);
    const stato = (v) => !v ? null : v.length!==11 ? 'deve avere 11 cifre' : cifraPiva(v) ? 'cifra di controllo corretta' : 'cifra di controllo ERRATA: rileggi il numero';
    const riga = (lab,v) => { const st = stato(v); return st ? el('div', {class:'cf-r '+(st.startsWith('cifra di controllo c')?'ok':'ko')}, lab+': '+st) : null; };
    let esito = null;
    if (x.length===11 && y.length===11 && !(cifraPiva(x) && cifraPiva(y))) esito = el('div', {class:'cf-esito'}, 'Prima di confrontarle, rileggi la partita IVA con la cifra di controllo errata: probabilmente è stata trascritta male.');
    else if (x.length===11 && y.length===11) esito = x===y
      ? el('div', {class:'cf-esito ok'}, 'Coincidono: il locale è gestito dallo stesso soggetto che ha presentato la SCIA. Controlla anche la denominazione e l\'indirizzo.')
      : el('div', {class:'cf-esito ko'}, 'NON coincidono: chi gestisce il locale non è chi ha presentato la SCIA. Chiedi se c\'è un subingresso o un affitto d\'azienda comunicato al SUAP, con la sua ricevuta. Se non c\'è, il gestore attuale opera senza un proprio titolo: valuta la fattispecie nella sezione Commercio o Somministrazione.');
    out.replaceChildren(...[riga('Scontrino',x), riga('Ricevuta SUAP',y), esito].filter(Boolean));
  };
  [a,b].forEach(f => f.querySelector('input').addEventListener('input', aggiorna));
  return el('div', {class:'confronto', id:'d-confronto'},
    el('h4', null, 'Confronto P.IVA: scontrino e SCIA'),
    el('p', {class:'piccolo'}, 'Scrivi le due partite IVA: il prontuario controlla la cifra di controllo di ciascuna e se coincidono. Funziona offline e non salva niente.'),
    el('div', {class:'cf-g'}, a, b), out);
}

function percorso(){
  const vaiA = id => { const t = document.getElementById('d-'+id); if (t) t.scrollIntoView({block:'start', behavior:'smooth'}); };
  const nomi = {scontrino:'Scontrino', confronto:'Confronto P.IVA', 'r-ricevuta-somm':'Ricevuta somministrazione', 'r-ricevuta-vic':'Ricevuta vicinato', 'r-concessione':'Concessione dehors', 'r-acustico':'Nulla osta acustico'};
  return el('ol', {class:'passi'}, PASSI.map((p,i) => el('li', null,
    el('span', {class:'passo-n'}, i+1),
    el('div', null, el('b', null, p.t), el('p', null, p.d),
      p.vai.length ? el('div', {class:'chips'}, p.vai.map(id => el('a', {href:'#doc', class:'chipl', on:{click:e=>{e.preventDefault(); vaiA(id);}}}, nomi[id]+' →'))) : null))));
}

function bloccoScontrino(){
  const punti = [
    ['Denominazione','La ragione sociale di chi incassa. Confrontala con il quadro 3 "Impresa" della ricevuta SUAP. L\'insegna sul locale può essere diversa: conta questa.'],
    ['Partita IVA','Deve essere la stessa della ricevuta SUAP. Undici cifre: l\'ultima è di controllo, il confronto qui sotto la verifica.'],
    ['Indirizzo del punto vendita','Deve coincidere con l\'indirizzo dell\'impianto (quadro 5 della ricevuta) e con il locale in cui sei.'],
    ['Data e ora','Prova che in quel momento il locale era aperto e vendeva. Allega lo scontrino o fotografalo per la relazione.']
  ];
  const lista = el('ol', {class:'doc-punti'});
  punti.forEach((p,i) => lista.append(el('li', null, el('span', {class:'pin'}, i+1), el('div', null, el('b', null, p[0]), el('p', null, p[1])))));
  return el('div', {class:'doc', id:'d-scontrino'},
    el('div', {class:'doc-h'}, el('h4', null, 'Lo scontrino: chi gestisce davvero il locale'), el('span', {class:'piccolo'}, 'Fac-simile con dati inventati')),
    el('div', {class:'doc-g'}, scontrinoFac(), lista));
}

EXTRA.doc = () => {
  const wrap = el('div', null,
    el('h3', {class:'doc-sez'}, 'Il controllo, passo per passo'), percorso(),
    el('h3', {class:'doc-sez'}, 'Identificare l\'attività'), bloccoScontrino(), confrontoPiva());
  const indice = el('div', {class:'chips doc-chips'});
  const tutti = [...DOC_REALI.map(d=>({id:'r-'+d.id, titolo:d.titolo})), ...DOCUMENTI];
  tutti.forEach(d => indice.append(el('a', {href:'#doc', class:'chipl', on:{click:e=>{e.preventDefault(); document.getElementById('d-'+d.id).scrollIntoView({block:'start'});}}}, d.titolo)));
  wrap.append(el('h3', {class:'doc-sez'}, 'I titoli da chiedere: fac-simili con dati inventati'));
  wrap.append(el('div', {class:'nota'}, 'Ricostruiti sull\'impaginazione di documenti veri: nomi, codici fiscali, P.IVA, indirizzi, numeri di pratica, firme e QR sono tutti inventati. Ogni punto ha lo zoom sulla parte da controllare: toccalo per ingrandirlo.'));
  wrap.append(indice);
  DOC_REALI.forEach(d => wrap.append(docReale(d)));
  wrap.append(el('h3', {class:'doc-sez'}, 'Schemi (fac-simile con dati inventati)'));
  DOCUMENTI.forEach(d => {
    const lista = el('ol', {class:'doc-punti'});
    d.punti.forEach((p,i) => lista.append(el('li', {id:'dp-'+d.id+'-'+(i+1)}, el('span', {class:'pin'}, i+1), el('div', null, el('b', null, p[0]), el('p', null, p[1])))));
    const foglio = el('div', {class:'foglio'},
      el('div', {class:'filigrana'}, 'FAC-SIMILE'),
      el('div', {class:'f-int'}, d.intesta.map((t,i)=>el('div', {class:i===0?'f-t1':i===d.intesta.length-1?'f-t3':'f-t2'}, t))),
      el('div', {class:'f-righe'}, d.righe.map(([k,v,n]) => el('div', {class:'f-riga'+(n?' hl':''), 'data-n':n||''},
        el('span', {class:'f-k'}, k), el('span', {class:'f-v'}, v),
        n ? el('button', {type:'button', class:'pin', on:{click:()=>evidenzia(d.id,n)}}, n) : null))),
      d.qr ? el('div', {class:'f-qr'}, qrFinto(), el('span', null, 'QR code della concessione')) : null);
    wrap.append(el('div', {class:'doc', id:'d-'+d.id},
      el('div', {class:'doc-h'}, el('h4', null, d.titolo), el('span', {class:'piccolo'}, d.sotto)),
      el('div', {class:'doc-g'}, foglio, lista)));
  });
  return wrap;
};
function evidenzia(id, n){
  const li = document.getElementById('dp-'+id+'-'+n);
  if (!li) return;
  li.parentElement.querySelectorAll('li').forEach(x=>x.classList.remove('on'));
  li.classList.add('on');
  li.scrollIntoView({block:'nearest', behavior:'smooth'});
}
function qrFinto(){
  /* motivo decorativo a forma di QR, non codifica nulla */
  const N=21, c=document.createElement('canvas'); c.width=c.height=N*6; const g=c.getContext('2d');
  g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.fillStyle='#0a0c12';
  let x=7; const rnd=()=>{ x=(x*9301+49297)%233280; return x/233280; };
  for(let i=0;i<N;i++) for(let j=0;j<N;j++) if(rnd()>.55) g.fillRect(i*6,j*6,6,6);
  [[0,0],[N-7,0],[0,N-7]].forEach(([a,b])=>{ g.fillStyle='#0a0c12'; g.fillRect(a*6,b*6,42,42); g.fillStyle='#fff'; g.fillRect(a*6+6,b*6+6,30,30); g.fillStyle='#0a0c12'; g.fillRect(a*6+12,b*6+12,18,18); });
  return c;
}
