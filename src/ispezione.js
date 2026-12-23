/* ══════════════════════════════════════════════════════════════════════
   CHECKLIST DI ISPEZIONE — si costruisce da sola in base al tipo di
   attività e alle condizioni (dehors, musica, alcol, notte, UNESCO,
   movida). Ogni punto rimanda alle schede del prontuario: se è "non
   conforme" mostra norma, misura ridotta e testo del verbale.
   Lo stato resta solo su questo dispositivo (localStorage), senza dati
   personali: solo le risposte ai punti.
   ══════════════════════════════════════════════════════════════════════ */
SEZIONI.splice(SEZIONI.findIndex(s=>s.id==='all'), 0,
  { id:'isp', titolo:'Checklist di ispezione', icona:'✅',
    desc:'Scegli il tipo di attività e le condizioni: la checklist si compone da sola, passo per passo. Ogni punto non conforme apre la scheda con norma, importo e testo del verbale, e alla fine hai il riepilogo da copiare.' });
SEZIONI.forEach((s,i)=>{ s.n = i+1; });
ICO.isp = '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2 2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2zM9 13l2 2 4-4"/>';

const ISP_TIPI = [
  ['somm',     'Bar, ristorante, pizzeria, pub (somministrazione)'],
  ['vic',      'Negozio di vicinato non alimentare'],
  ['vic-alim', 'Vicinato alimentare (salumeria, alimentari, frutta e verdura)'],
  ['vic-prep', 'Vicinato alimentare con preparazione da asporto (friggitoria, pizzeria al taglio, rosticceria)'],
  ['bb',       'B&B'],
  ['l17',      'Casa vacanze, affittacamere, ostello'],
  ['loc',      'Locazione breve o turistica'],
  ['cap',      'Commercio su area pubblica (ambulante, chiosco)'],
  ['circolo',  'Circolo privato o associazione'],
  ['disco',    'Discoteca, sala da ballo o locale di spettacolo'],
  ['evento',   'Spettacolo o evento temporaneo']
];
const ISP_COND = [
  ['dehors', 'Occupa suolo pubblico (dehors, tavoli, espositori)', ['somm','vic','vic-alim','vic-prep','disco']],
  ['alcol',  'Vende o somministra alcolici', ['somm','vic','vic-alim','vic-prep','cap','circolo','disco','evento']],
  ['notte',  'Controllo dopo mezzanotte', ['somm','vic','vic-alim','vic-prep','cap','circolo','disco','evento']],
  ['musica', 'Musica o diffusione sonora', ['somm','vic','vic-alim','vic-prep','circolo','disco','evento']],
  ['spett',  'Ballo, DJ set o spettacolo', ['somm','circolo']],
  ['cibo',   'C\'è un bar o somministrazione', ['disco','evento']],
  ['folla',  'Più di 50 persone presenti', ['somm','circolo','disco','evento']],
  ['schermi','Schermi o proiettori verso la strada', ['somm','vic','vic-alim','vic-prep']],
  ['unesco', 'In Zona A o B del Piano UNESCO', ['somm','vic','vic-alim','vic-prep']],
  ['movida', 'In area di ordinanza movida', ['somm','vic','vic-alim','vic-prep']]
];
const ESERCIZI = ['somm','vic','vic-alim','vic-prep'], ALIM = ['somm','vic-alim','vic-prep'], RIC = ['bb','l17','loc'], VIC = ['vic','vic-alim','vic-prep'];
const tra = (...l) => t => l.flat().includes(t);

/* Punti: [passo, chiave, domanda, voci collegate, quando(tipo, c)] */
const ISP_PASSI = ['Da fuori','Chi gestisce','Persone presenti','Titoli','Dentro l\'esercizio','Alcol e orari','Rumore e musica'];
const ISP_PUNTI = [
  [0,'insegna','Insegna e vetrina coerenti con l\'attività dichiarata (settore, tipo di esercizio)',(t)=>t==='somm'?['sab-noscia']:['vic-settore'],(t)=>tra(ESERCIZI)(t)],
  [0,'orario-c','Cartello dell\'orario esposto',['vic-orari'],(t)=>tra(VIC)(t)],
  [0,'prezzi-c','Prezzi esposti sulla merce in vetrina e sui banchi',['vic-prezzi'],(t)=>tra(VIC)(t)],
  [0,'cartelli-s','Orario esposto anche fuori; menù esposto o leggibile dall\'esterno',['somm-cartelli'],(t)=>t==='somm'],
  [0,'suolo','Concessione di suolo: c\'è, è vigente, i mq misurati rientrano e la disposizione è quella della planimetria',['suolo-abusivo','suolo-eccedente','suolo-difforme'],(t,c)=>c.dehors],
  [0,'qr','QR code della concessione esposto in modo ben visibile',['suolo-qr'],(t,c)=>c.dehors],
  [0,'conv','Area concessa pulita, cartellonistica del Comune esposta, arredi resi inutilizzabili alla chiusura',['suolo-conv-obblighi'],(t,c)=>c.dehors],
  [0,'pulizia','Spazio pubblico antistante pulito per almeno 2 m',['rpu-pulizia'],(t)=>tra(ESERCIZI)(t)],
  [0,'decoro-un','Zona A/B: aree esterne pulite durante l\'apertura ed entro un\'ora dalla chiusura',['un-decoro'],(t,c)=>c.unesco],
  [0,'schermi','Schermi o proiettori verso la strada solo con concessione di suolo',['rpu-schermi'],(t,c)=>c.schermi],
  [0,'distr','Nessun distributore automatico di alimenti o bevande in Zona A',['un-distributori'],(t,c)=>c.unesco],
  [0,'gregorio','A S. Gregorio Armeno o Port\'Alba: attività ammessa',['un-gregorio-portalba'],(t,c)=>c.unesco],
  [0,'cin-esp','CIN esposto all\'esterno e indicato negli annunci',['ric-cin-esposizione'],(t)=>tra(RIC)(t)],
  [0,'cap-luogo','Posizione: non in zona interdetta, distanze rispettate, merce non a terra',['cap-interdetta','cap-modalita'],(t)=>t==='cap'],
  [0,'cap-2ore','Itinerante: non fermo nello stesso punto oltre 2 ore (annota ora di inizio e fine)',['cap-2ore'],(t)=>t==='cap'],
  [0,'circ-est','Circolo: nessuna insegna del bar all\'esterno e nessun ingresso diretto dalla strada',['sp-circolo-insegna'],(t)=>t==='circolo'],
  [0,'circ-pubbl','Circolo: serate non pubblicizzate al pubblico e ingresso ai soli soci (pochi ospiti con invito)',['sp-circolo','sp-circolo-ospiti'],(t)=>t==='circolo'],
  [1,'scontrino','Scontrino o ricevuta: denominazione e P.IVA uguali a quelle della SCIA (vedi Cosa controllare)',(t)=>({somm:['sab-noscia'],vic:['vic-generico'],'vic-alim':['vic-alim'],'vic-prep':['vic-noscia']})[t],(t)=>tra(ESERCIZI)(t)],
  [1,'subingr','Se il gestore è cambiato: subingresso comunicato (in Zona A/B serve l\'autorizzazione)',['un-subingresso'],(t,c)=>tra(ESERCIZI)(t)&&c.unesco],
  [2,'documento','Documento di chi è presente e suo ruolo (titolare, legale rappresentante, delegato, dipendente)',[],(t)=>t!=='loc'],
  [2,'addetti','Addetti alla sicurezza iscritti nell\'elenco del Prefetto e comunicati',['sp-addetti'],(t,c)=>c.spett],
  [2,'disordini','Nessuna rissa, disordine o fatto grave ricorrente nel locale',['sp-pericolo'],(t,c)=>c.spett],
  [2,'requisiti','Requisiti professionali per il settore alimentare (titolare o preposto)',['vic-requisiti'],(t)=>tra(ALIM)(t)],
  [3,'tit-somm','SCIA o autorizzazione di somministrazione',['sab-noscia'],(t,c)=>t==='somm'||!!c.cibo],
  [3,'tit-somm-un','In Zona A/B: autorizzazione per apertura, trasferimento o ampliamento',['un-somm-noaut'],(t,c)=>t==='somm'&&c.unesco],
  [3,'tit-vic','SCIA di vicinato',['vic-generico'],(t)=>t==='vic'],
  [3,'tit-alim','SCIA di vicinato alimentare',['vic-alim'],(t)=>t==='vic-alim'],
  [3,'tit-prep','SCIA di vicinato con preparazione da asporto',['vic-noscia'],(t)=>t==='vic-prep'],
  [3,'tit-lab-un','In Zona A/B con consumo sul posto: autorizzazione',['un-lab-noaut'],(t,c)=>(t==='vic-prep'||t==='vic-alim')&&c.unesco],
  [3,'settore','Merce in vendita dei settori dichiarati nella SCIA',['vic-settore'],(t)=>tra(VIC)(t)],
  [3,'sanitaria','Notifica sanitaria (SCIA sanitaria) a nome di chi gestisce oggi',['notifica-san'],(t,c)=>tra(ALIM,'circolo')(t)||!!c.cibo],
  [3,'circ-tit','Circolo: SCIA o autorizzazione per la somministrazione ai soci, statuto e libro soci',['sp-circolo-somm'],(t)=>t==='circolo'],
  [3,'circ-soci','Circolo: il bar serve solo i soci',['sp-circolo-nonsoci'],(t)=>t==='circolo'],
  [3,'sp-lic','Licenza o SCIA per lo spettacolo o il trattenimento, valida per quella data, quell\'orario e quel locale',(t)=>({circolo:['sp-circolo','sp-licenza-negata'], somm:['sp-bar','sp-fuori-limiti','sp-licenza-negata'], evento:['sp-temporaneo','sp-dal-vivo','sp-fuori-limiti','sp-licenza-negata']})[t]||['sp-senza-licenza','sp-discoteca','sp-fuori-limiti','sp-licenza-negata'],(t,c)=>c.spett],
  [3,'sp-agib','Agibilità del locale o relazione del tecnico abilitato, con capienza e vie di fuga',(t)=>t==='circolo'?['sp-circolo-agib','sp-scia-falsa']:['sp-agibilita','sp-scia-falsa'],(t,c)=>c.spett],
  [3,'sp-relaz','Evento temporaneo: idoneità statica di palchi, pedane e tribune; conformità degli impianti elettrici; estintori',['sp-agibilita','sp-prescrizioni'],(t)=>t==='evento'],
  [3,'nulla-osta','Nulla osta di impatto acustico o dichiarazione semplificata, con diffusori uguali a quelli dichiarati',['acu-a','acu-d'],(t,c)=>c.musica],
  [3,'tit-bb','SCIA del B&B',['ric-bb-noscia'],(t)=>t==='bb'],
  [3,'bb-res','Titolare residente o domiciliato nella struttura',['ric-bb-residenza'],(t)=>t==='bb'],
  [3,'tit-l17','SCIA della struttura',['ric-l17-noscia'],(t)=>t==='l17'],
  [3,'tit-loc','Comunicazione al Comune; dal 3° immobile in forma d\'impresa, SCIA',['ric-loc-comunic','ric-loc-impresa'],(t)=>t==='loc'],
  [3,'cin','CIN assegnato',['ric-cin-privo'],(t)=>tra(RIC)(t)],
  [3,'tit-cap','Titolo per il commercio su area pubblica (posteggio o itinerante) e sua esibizione',['cap-abusivo','cap-modalita'],(t)=>t==='cap'],
  [4,'consumo','Consumo sul posto senza servizio assistito (niente servizio al tavolo)',['vic-consumo'],(t)=>t==='vic-alim'||t==='vic-prep'],
  [4,'cartelli-int','Tariffa dei prezzi all\'interno; listino consegnato prima dell\'ordinazione; turni e riposo settimanale esposti',['somm-cartelli'],(t)=>t==='somm'],
  [4,'saldi','Saldi o vendite promozionali regolari (periodo, comunicazione, cartellini)',['vic-saldi'],(t)=>tra(VIC)(t)],
  [4,'sp-capienza','Presenze entro la capienza, uscite di sicurezza aperte e libere, prescrizioni rispettate',['sp-prescrizioni','sp-lavoro'],(t,c)=>c.spett],
  [4,'sp-allest','Impianti, arredi, tendaggi e allestimenti uguali a quelli verificati',['sp-prescrizioni'],(t,c)=>c.spett],
  [4,'sp-vvf','SCIA antincendio, se il locale supera 100 persone o 200 mq',['sp-antincendio'],(t,c)=>c.spett&&t!=='evento'],
  [4,'sp-piano','Oltre 50 persone presenti: piano di emergenza e addetti antincendio',['sp-antincendio'],(t,c)=>c.folla],
  [4,'sp-fiamme','Nessun fuoco d\'artificio, fontana scintillante o fiamma libera in sala',['sp-fiamme'],(t,c)=>c.spett||c.folla],
  [4,'sp-interesse','Altre prescrizioni della licenza rispettate (pulizia dell\'area, riapertura della strada)',['sp-prescr-interesse'],(t,c)=>t==='evento'||t==='disco'],
  [4,'differenziata','Contenitori per la differenziata dentro i locali, niente contenitori su suolo pubblico',['rpu-differenziata'],(t)=>tra(ESERCIZI)(t)],
  [4,'conferimento','Rifiuti conferiti secondo orari e regole del Comune',['rpu-conferimento'],(t)=>tra(ESERCIZI)(t)],
  [4,'unesco-req','Requisiti strutturali e criteri gestionali dichiarati per la Zona A/B mantenuti',['un-requisito'],(t,c)=>c.unesco],
  [4,'ric-sic','Rilevatori di gas e monossido ed estintori',['ric-sicurezza'],(t)=>tra(RIC)(t)],
  [4,'ric-ospiti','Ospiti comunicati alla Questura (Alloggiati Web) e all\'ISTAT',['ric-alloggiati','ric-istat'],(t)=>tra(RIC)(t)],
  [4,'ric-cap','Ospiti e posti letto entro quelli dichiarati',['ric-capacita'],(t)=>tra(RIC)(t)],
  [4,'ric-prezzi','Tabella dei prezzi esposta e prezzi applicati uguali a quelli dichiarati',['ric-prezzi','ric-prezzi-diversi'],(t)=>t==='bb'||t==='l17'],
  [4,'ric-tipo','Tipologia e servizi pubblicizzati uguali a quelli dichiarati',['ric-tipologia'],(t)=>tra(RIC)(t)],
  [4,'ric-legio','Registro per la prevenzione della legionellosi',['ric-legionella'],(t)=>t==='bb'||t==='l17'],
  [4,'ric-sogg','Imposta di soggiorno: iscrizione e informativa agli ospiti',['ric-soggiorno'],(t)=>tra(RIC)(t)],
  [5,'minori','Nessuna vendita o somministrazione di alcolici a minori (chiedi il documento)',['min18','min16'],(t,c)=>c.alcol],
  [5,'asporto24','Nessuna vendita di alcolici per asporto tra le 24 e le 6',['alc-asporto24'],(t,c)=>c.alcol&&c.notte&&tra(VIC)(t)],
  [5,'vetro','Nessuna vendita per asporto in vetro o lattine tra le 24 e le 6',['alc-vetro-vendita'],(t,c)=>c.notte&&tra(ESERCIZI)(t)],
  [5,'somm36','Nessuna somministrazione di alcolici tra le 3 e le 6',['alc-somm36'],(t,c)=>c.alcol&&c.notte&&tra('somm','circolo','disco','evento')(t)],
  [5,'etilometro','Dopo le 24: etilometro a disposizione e tabelle alcolemiche esposte',['alc-etilometro'],(t,c)=>c.alcol&&c.notte&&tra('somm','circolo','disco','evento')(t)],
  [5,'cap-alcol','Su area pubblica: nessuna vendita di alcolici tra le 24 e le 7',['alc-areepub'],(t,c)=>c.alcol&&t==='cap'],
  [5,'movida','Ordinanza movida in vigore alla data del controllo: orario di chiusura e asporto rispettati',['__ord__','rpu-ord-notte'],(t,c)=>c.movida],
  [6,'sp-acces','Musica solo accessoria: si consuma ai tavoli, nessuna pista o palco, sala come sempre, non più di 100 persone',['sp-bar','sp-agibilita'],(t,c)=>t==='somm'&&c.musica&&!c.spett],
  [6,'nulla-osta-p','Prescrizioni del nulla osta rispettate (orari, potenza, finestre chiuse)',['acu-b'],(t,c)=>c.musica],
  [6,'esterno','Nessuna emissione sonora nell\'area esterna oltre quanto permesso',['acu-c'],(t,c)=>c.musica],
  [6,'quiete','Suoni non udibili fuori dal locale oltre i limiti; niente schiamazzi o volume eccessivo',['rpu-quiete','cp-659'],(t,c)=>c.musica]
];

const ISP_KEY = 'prontuario-ispezione';
function ispCarica(){ try { return JSON.parse(localStorage.getItem(ISP_KEY)) || null; } catch(e){ return null; } }
function ispSalva(s){ try { localStorage.setItem(ISP_KEY, JSON.stringify(s)); } catch(e){} }
let ISP = ispCarica() || {tipo:'', cond:{}, esiti:{}};

function ispIds(p){ return typeof p[3]==='function' ? (p[3](ISP.tipo)||[]) : p[3]; }
function ispVoci(p){
  return ispIds(p).flatMap(id => id==='__ord__'
    ? VOCI.filter(v => v.sez==='ord' && v.vigenza && statoVigenza(v.vigenza).cls==='b-vig')
    : VOCI.filter(v => v.id===id));
}
function ispPunti(){
  /* contano solo le condizioni previste per il tipo scelto */
  const c = Object.fromEntries(ISP_COND.filter(x => x[2].includes(ISP.tipo)).map(x => [x[0], ISP.cond[x[0]]]));
  if (ISP.tipo==='disco' || ISP.tipo==='evento') c.spett = true;   // qui lo spettacolo c'è sempre
  return ISP.tipo ? ISP_PUNTI.filter(p => p[4](ISP.tipo, c)) : [];
}

EXTRA.isp = () => {
  const box = el('div', {class:'isp'});
  const disegna = () => { ispSalva(ISP); box.replaceChildren(...ispVista(disegna)); };
  disegna();
  return box;
};

function ispVista(ridisegna){
  const out = [];
  /* 1. tipo di attività */
  const sel = el('select', {'aria-label':'Tipo di attività'}, el('option', {value:''}, 'Scegli il tipo di attività…'),
    ...ISP_TIPI.map(([k,l]) => { const o = el('option', {value:k}, l); if (ISP.tipo===k) o.selected = true; return o; }));
  sel.addEventListener('change', () => { ISP.tipo = sel.value; ISP.esiti = {}; ridisegna(); });
  const conds = ISP_COND.filter(c => ISP.tipo && c[2].includes(ISP.tipo)).map(([k,l]) => {
    const cb = el('input', {type:'checkbox'}); cb.checked = !!ISP.cond[k];
    cb.addEventListener('change', () => { ISP.cond[k] = cb.checked; ridisegna(); });
    return el('label', {class:'isp-cond'+(ISP.cond[k]?' on':'')}, cb, el('span', null, l));
  });
  const nuovo = el('button', {class:'btn-seg', type:'button'}, 'Nuovo controllo');
  nuovo.addEventListener('click', () => { ISP = {tipo:'', cond:{}, esiti:{}}; ridisegna(); });
  out.push(el('div', {class:'box'},
    el('h3', null, 'Attività e condizioni'),
    el('div', {class:'isp-riga'}, sel, ISP.tipo ? nuovo : null),
    conds.length ? el('div', {class:'isp-conds'}, ...conds) : null,
    el('p', {class:'piccolo'}, 'Le ordinanze si valutano alla data scelta in «Movida e ordinanze» ('+fmtData(dataRif())+'). Le risposte restano solo su questo telefono, senza dati personali.')));
  if (!ISP.tipo) return out;

  /* 2. punti, passo per passo */
  const punti = ispPunti();
  const fatti = punti.filter(p => ISP.esiti[p[1]]).length, ko = punti.filter(p => ISP.esiti[p[1]]==='ko');
  out.push(el('div', {class:'isp-prog'},
    el('div', {class:'isp-bar'}, el('span', {style:'width:'+Math.round(100*fatti/(punti.length||1))+'%'})),
    el('span', null, fatti+' di '+punti.length+' punti · '+ko.length+' non conformi')));
  ISP_PASSI.forEach((nome, i) => {
    const pp = punti.filter(p => p[0]===i);
    if (!pp.length) return;
    out.push(el('h3', {class:'ris-h'}, (i+1)+'. '+nome));
    pp.forEach(p => out.push(ispPunto(p, ridisegna)));
  });

  /* 3. riepilogo */
  if (ko.length){
    const righe = [];
    const blocchi = ko.map(p => {
      const vv = ispVoci(p);
      righe.push('• '+p[2]);
      vv.forEach(v => righe.push('   – '+v.titolo+' | '+(v.violata||'')+' | '+(v.sanzionatoria||'')+' | misura ridotta '+String(v.pmr||'—').split(' — ')[0]));
      return el('li', null, el('b', null, p[2]), vv.length ? el('ul', null, ...vv.map(v => el('li', null, el('a', {href:'#'+v.sez+'/'+v.id}, v.titolo), ' — ', v.violata||'', v.pmr ? ' · m.r. '+String(v.pmr).split(' — ')[0] : ''))) : null);
    });
    const testo = 'Controllo del '+fmtData(dataRif())+' – '+ISP_TIPI.find(x=>x[0]===ISP.tipo)[1]+'\nNon conformità:\n'+righe.join('\n');
    const btn = el('button', {class:'btn', type:'button'}, 'Copia il riepilogo');
    btn.addEventListener('click', () => copia(testo, btn));
    out.push(el('div', {class:'box isp-riep'},
      el('div', {class:'testo-h'}, el('h3', null, 'Riepilogo: '+ko.length+' non conformità'), btn),
      el('ol', null, ...blocchi),
      el('p', {class:'piccolo'}, 'Per ogni violazione apri la scheda: lì trovi il testo da scrivere nel campo del verbale. Valuta tu concorso e specialità (artt. 8-9 L. 689/1981).')));
  }
  return out;
}

function ispPunto(p, ridisegna){
  const es = ISP.esiti[p[1]] || '';
  const bottoni = [['ok','✓ Conforme'],['ko','✗ Non conforme'],['na','— N.p.']].map(([k,l]) => {
    const b = el('button', {type:'button', class:'isp-b isp-'+k+(es===k?' on':'')}, l);
    b.addEventListener('click', () => { ISP.esiti[p[1]] = es===k ? '' : k; ridisegna(); });
    return b;
  });
  const vv = ispVoci(p);
  return el('div', {class:'isp-punto'+(es?' es-'+es:'')},
    el('div', {class:'isp-dom'}, p[2]),
    el('div', {class:'isp-bott'}, ...bottoni),
    es==='ko' && vv.length ? el('div', {class:'isp-voci'}, ...vv.map(v => rigaVoce(v))) : null,
    es==='ko' && !vv.length ? el('p', {class:'piccolo'}, 'Nessuna scheda collegata: annota e valuta caso per caso.') : null,
    ispIds(p).includes('__ord__') && !vv.some(v => v.vigenza) ? el('p', {class:'piccolo'}, VOCI.some(v => v.vigenza && statoVigenza(v.vigenza).cls==='b-der') ? 'Notte in deroga ('+fmtData(dataRif())+'): l\'ordinanza movida non si applica.' : 'Nessuna ordinanza movida del prontuario risulta in vigore il '+fmtData(dataRif())+': controlla l\'albo pretorio.') : null);
}
