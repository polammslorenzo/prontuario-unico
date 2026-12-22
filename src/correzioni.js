/* ══════════════════════════════════════════════════════════════════════
   REVISIONE DEL 20/12/2026
   Correzioni approvate dopo il ricontrollo sui testi ufficiali
   (elenco completo: prontuario/revisione/rilievi-2026-12-20.md).
   Si applicano sopra dati.js e dati-ricettive.js: ogni voce corretta
   riceve il campo rev con la data.
   ══════════════════════════════════════════════════════════════════════ */
const REVISIONE = '20/12/2026';
const P_STATALE = 'Da verificare: legge statale che non attribuisce la competenza al Comune. Ai sensi dell\'art. 17 L. 689/1981 l\'autorità potrebbe essere la Prefettura di Napoli: riscontrare prima di indicare l\'autorità nel verbale.';

function correggi(id, patch){
  const v = VOCI.find(x => x.id === id);
  if (!v) { console.warn('correzioni: voce non trovata', id); return; }
  Object.assign(v, patch, {rev: REVISIONE});
}
function aggiungiVerifica(id, testo){ const v = VOCI.find(x=>x.id===id); if (v){ v.verifiche = [...(v.verifiche||[]), testo]; v.rev = REVISIONE; } }

/* ── Commercio e somministrazione ─────────────────────────────────── */
correggi('sab-noscia', {
  verifiche:['Copia della SCIA con ricevuta di protocollo SUAP: se manca, la violazione c\'è','Titolo inibito o sospeso e attività proseguita','Tavoli, sedie, bancone con servizio, menù e listino: elementi della somministrazione','Zona A/B UNESCO: per nuove aperture, trasferimenti e ampliamenti dopo l\'entrata in vigore del Piano serve l\'autorizzazione (art. 4 c.1). Restano in SCIA le attività dell\'art. 4 c.5 (mense, stazioni, alberghi, ospedali, scuole, distributori di carburante) e gli esercizi già abilitati'],
  note:'Subingresso senza comunicazione al SUAP: stessa norma (da riscontrare). Se vende anche da asporto, valuta il concorso con la voce del vicinato. Precetto da riscontrare sul testo vigente: probabilmente artt. 91-92 L.R. 7/2020 (l\'art. 92 è «Attività soggette alla presentazione di Scia»).'
});
correggi('vic-generico', {
  violata:'ART. 26 C.2 L.R. 7/2020',
  note:'Se prepara alimenti per l\'asporto vedi la sezione Somministrazione. SCIA presente ma senza il settore della merce venduta: violazione autonoma; il comma (145 c.3 o c.5) e l\'importo vanno riscontrati sul testo vigente.'
});
correggi('vic-noscia', {
  violata:'ART. 26 C.2 L.R. 7/2020',
  note:'Cornetterie, pizzetterie, kebab, friggitorie, gastronomie, sushi, poke. Attenzione: se l\'impresa è artigiana alimentare e produce sul posto, il titolo è la SCIA di produzione alimentare e non quella di vicinato (e l\'autorità può essere diversa): verificalo prima di contestare. SCIA presente ma senza settore alimentare: violazione autonoma, comma (145 c.3 o c.5) da riscontrare.'
});
correggi('notifica-san', {
  violata:'ART. 6 PAR. 2 REG. CE 852/2004',
  misure:'Segnalazione all\'ASL NA1 per i provvedimenti di competenza (la sospensione non è prevista dall\'art. 6 c.3: è un atto autonomo dell\'ASL).',
  note:'Importi confermati sul testo: art. 6 c.3, primo periodo, D.Lgs. 193/2007. Lo stesso c.3 punisce con € 500 – € 3.000 (misura ridotta € 1.000) l\'operatore già registrato che non comunica le variazioni per aggiornare la registrazione: è da qui che venivano gli importi del prontuario Bellini. Cambio di gestore: nuova notifica o aggiornamento? Da chiarire con l\'ASL. Vale sia per il commercio alimentare sia per la somministrazione.'
});

/* ── Piano UNESCO ─────────────────────────────────────────────────── */
correggi('un-subingresso', {
  sanzionatoria:'ART. 149 C.2 L.R. 7/2020 (SOMMINISTRAZIONE) / ART. 145 C.2 (VICINATO E LABORATORIO) – ART. 17 PIANO',
  edittale:'€ 2.500 – € 15.000', pmr:'€ 5.000 — doppio del minimo',
  descr:'Nelle Zone A e B l\'art. 6 del Piano subordina il subingresso ad apposita autorizzazione, ma l\'avviso ufficiale del SUAP dice che il subingresso senza modifiche sostanziali resta in SCIA. Finché il SUAP non chiarisce, chi ha presentato SCIA di subingresso conforme alle istruzioni SUAP non si sanziona: relazione al SUAP.',
  verifiche:['Il subingresso non può cambiare tipologia né aumentare la capacità di somministrazione','SCIA di subingresso presentata secondo le istruzioni del SUAP: in quel caso relazione, non verbale','Regolarità dei tributi locali di chi subentra e di chi cede (art. 6 Piano)'],
  note:'Contrasto tra fonti ufficiali: art. 6 c.1 del Piano (autorizzazione) e avviso SUAP del 27/07/2026 (SCIA). Il verbale si fa solo per il subingresso senza alcun titolo.'
});
aggiungiVerifica('un-somm-noaut', 'Attività tra quelle dell\'art. 4 c.5 del Piano (stazioni, aree di servizio, mense, ospedali, scuole, distributori di carburante, esercizi annessi ad alberghi): basta la SCIA');
aggiungiVerifica('un-lab-noaut', 'Attività tra quelle dell\'art. 4 c.5 del Piano: basta la SCIA');
correggi('un-decoro', {
  titolo:'Decoro dei locali sfitti; aree esterne non pulite durante l\'apertura ed entro un\'ora dalla chiusura',
  note:'L\'art. 18 non ha una sanzione propria e il Piano non è un regolamento (si fonda sull\'art. 64 D.Lgs. 59/2010): l\'applicazione dell\'art. 7-bis TUEL è debole. Per lo spazio antistante durante l\'apertura usa l\'art. 17 Reg. P.U. (€ 500 / € 250). Dopo la chiusura e per i locali sfitti: relazione o segnalazione, in attesa di un parere. Vale solo in Zona A (art. 18 c.1).'
});

/* ── Commercio su aree pubbliche ──────────────────────────────────── */
correggi('cap-2ore', {
  violata:'ART. 14 C.4 REG. C.A.P.',
  sanzionatoria:'ART. 147 C.2 L.R. 7/2020 E ART. 48 C.1 REG. C.A.P.',
  note:'L\'art. 14 c.4 Reg. dice espressamente che la sosta oltre le 2 ore è sanzionata ai sensi dell\'art. 48 c.1: non c\'è una variante più leggera. Recidiva in 12 mesi: importi raddoppiati (art. 147 c.7, da riscontrare).'
});
correggi('cap-modalita', {
  verifiche:['Meno di 500 m da aree mercatali, ospedali, luoghi di cura o cimiteri','Merce posata a terra o su banchi a terra (art. 12 c.11, posteggio): fanno eccezione calzature e fiori','Fuori dall\'orario dell\'itinerante, 8–19 (art. 17 c.2 Reg.)','Mancata esibizione del titolo (art. 61 c.4 L.R.)']
});
correggi('cap-interdetta', {
  misure:'Niente confisca. Caso di particolare gravità (art. 50 c.2 lett. l Reg.): sospensione di 3 giorni alla prima violazione (c.3); recidiva nei 365 giorni: 5, 15 o 20 giorni (c.5). Da segnalare nel rapporto al Comune.'
});

/* ── Alcol e minori ───────────────────────────────────────────────── */
correggi('alc-asporto24', {
  violata:'ART. 6 C.2-BIS D.L. 117/2007 – ART. 13 C.2 REG. P.U.',
  sanzionatoria:'ART. 6 C.3 D.L. 117/2007',
  titolo:'Vicinato: vendita di alcolici per asporto tra le 24 e le 6',
  proventi:P_STATALE,
  note:'La norma statale riguarda gli esercizi di vicinato. L\'estensione a medie e grandi strutture viene solo dall\'art. 13 c.2 Reg. P.U.: applicare € 5.000 – € 20.000 a un supermercato su base regolamentare è dubbio (art. 1 L. 689/1981). Non si applica la notte del 31/12 e il 15-16/8 (art. 6 c.2-ter). Testo letto su fonte non ufficiale: riscontrare in Gazzetta (art. 54 L. 120/2010).'
});
correggi('alc-somm36', {
  violata:'ART. 6 C.2 D.L. 117/2007 – ART. 13 C.3 REG. P.U.',
  sanzionatoria:'ART. 6 C.3 D.L. 117/2007',
  proventi:P_STATALE,
  note:'Non si applica la notte del 31 dicembre e il 15-16 agosto (art. 6 c.2-ter D.L. 117/2007; art. 13 c.5 Reg. P.U.). Testo letto su fonte non ufficiale: riscontrare in Gazzetta.'
});
correggi('alc-distr', {
  titolo:'Distributore automatico di alcolici su area pubblica attivo tra le 24 e le 7',
  violata:'ART. 14-BIS CC.1-2 L. 125/2001', sanzionatoria:'ART. 14-BIS CC.1-2 L. 125/2001',
  proventi:P_STATALE,
  verifiche:['Distributore su spazi o aree pubblici, fuori dagli esercizi con licenza art. 86 TULPS (c.2, secondo periodo)','Distributore funzionante nella fascia 24–7'],
  note:'Divieto dei distributori in Zona A: art. 13 c.2 del Piano UNESCO (Del. C.C. 79/2026), non del Reg. P.U.'
});
correggi('alc-areepub', {
  proventi:P_STATALE,
  misure:'Confisca obbligatoria di merce e attrezzature (art. 14-bis c.2): sequestro cautelare (art. 13 L. 689/1981) con verbale a parte.'
});
correggi('min18', {
  titolo:'Vendita o somministrazione di alcolici a minore di 18 anni (fuori dai casi di reato)',
  descr:'Vendere o servire alcolici a un minore di 18 anni è vietato. È illecito amministrativo salvo che il fatto costituisca reato: per la somministrazione a minori di 16 anni vedi l\'art. 689 c.p. Copre anche la vendita per asporto a minori di 16 anni.',
  proventi:P_STATALE,
  verifiche:['Età del minore (documento)','Bevanda venduta o servita','L\'esercente deve chiedere il documento salvo che la maggiore età sia manifesta (c.1)']
});
correggi('min16', {
  misure:'Se il fatto è commesso più di una volta: sanzione amministrativa da € 1.000 a € 25.000 e sospensione dell\'attività per tre mesi (art. 689 c.3 c.p.). La condanna comporta la sospensione dall\'esercizio. Affidamento del minore al genitore; se non reperibile, avviso telefonico e consenso a tornare a casa da solo.'
});

/* ── Ordinanze ────────────────────────────────────────────────────── */
['os872-asporto','os872-chiusura'].forEach(id => correggi(id, {
  violata:'ART. 9 C.1 L. 447/1995 – O.S. ORDSI/2026/0000872 DEL 29/07/2026',
  sanzionatoria:'ART. 10 C.1 L. 447/1995 (FATTO SALVO L\'ART. 650 C.P.)'
}));
correggi('os25-asporto', { verifiche:['Via Bellini, via C. Doria, via M. Spadaro e Centro Storico Antico (planimetria 3)'] });
correggi('os25-chiusura', { verifiche:['Orario riferito al giorno di apertura'] });
correggi('rpu-ord-notte', {
  pmr:'€ 1.000 — doppio del minimo',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___ DEL ___, L\'ESERCIZIO (INSEGNA ___), SITO IN AREA DELL\'ALLEGATO 1 DEL REG. P.U., RISULTAVA APERTO AL PUBBLICO E IN ATTIVITA\' OLTRE L\'ORARIO DI CHIUSURA DELLE ORE ___ FISSATO DALL\'ORDINANZA N. ___ DEL ___.',
  note:'Attenzione: le ordinanze movida mensili indicano € 25 – € 500 (art. 7-bis TUEL). Leggi il dispositivo dell\'ordinanza vigente per capire su quale base è adottata e quale sanzione si applica.'
});

const OS_NUOVA = 'O.S. N. 27 DEL 20/11/2026';
const REV_OS32 = '22/12/2026';
const AREE_OS32 = [
  'Municipalità I: quadrilatero baretti Chiaia (planimetria 1), via S. Caterina a Chiaia, via Filangieri, piazza S. Luigi, via F. Petrarca',
  'Municipalità II: Quartieri Spagnoli (planimetria 2), Centro Storico Antico (planimetria 3), via Bellini, via C. Doria, via M. Spadaro',
  'Municipalità III: viale dei Pini e viale dei Tigli',
  'Municipalità V: Vomero (planimetria 4), piazza Vanvitelli, via Scarlatti, via E. Alvino (da via Scarlatti a via Solimena), via G. Merliani (da via Cimarosa a via Solimena), via L. Giordano, via A. Falcone, via Bernini, via Morghen, via Kerbaker (tra via Scarlatti e via Cimarosa: aggiunta con questa ordinanza)',
  'Municipalità X: Bagnoli Fuorigrotta (planimetria 5), via G.B. Marino, via Lepanto, via Cariteo, piazzale Tecchio, piazzale D\'Annunzio, via Pirandello'
];
/* notti in deroga: [sera, giorno dopo]. Il divieto cade nelle ore dopo mezzanotte del secondo giorno */
const VIG_OS32 = {dal:'2026-12-22', al:'2027-06-22', deroghe:[['2026-12-24','2026-12-25'],['2026-12-31','2027-01-01'],['2027-01-05','2027-01-06']]};
const COMUNI_OS32 = {
  sez:'ord', verbale:'VV', stato:'ok', rev:REV_OS32, vigenza:VIG_OS32,
  violata:'ART. 50 C.7 D.LGS. 267/2000 – O.S. N. 32 DEL 22/12/2026', sanzionatoria:'ART. 7-BIS C.1-BIS D.LGS. 267/2000 (SALVO ART. 650 C.P.)',
  edittale:'€ 25 – € 500', pmr:'€ 50 — doppio del minimo', proventi:P_COMUNE,
  misure:'Reiterazione: sospensione dell\'attività da 1 a 30 giorni (art. 10 TULPS), poi revoca del titolo.',
  fonte:'O.S. 1102S/2026/32 del 22/12/2026 (ORDSI/2026/0001467), PDF letto il 22/12/2026. Planimetrie 1-5 non incluse nel PDF.'
};
const VER_OS32 = [
  'Notti in deroga, le misure non si applicano: 24-25/12/2026, 31/12/2026-1/1/2027, 5-6/1/2027',
  'Attività: pubblici esercizi di somministrazione, vicinato, artigiani con preparazione di alimenti o bevande per asporto, distributori automatici',
  'Decorrenza: l\'ordinanza ha effetto dalla pubblicazione all\'Albo Pretorio. Per i fatti del 22/12/2026, compresa la notte 21-22/12, controlla data e ora di pubblicazione',
  ...AREE_OS32
];
VOCI.push(
{ ...COMUNI_OS32, id:'os32-chiusura',
  titolo:'O.S. 32/2026 movida: aperto oltre l\'orario (01:00 dom–gio, 02:00 ven, 03:00 sab)',
  descr:'Nelle aree movida delle Municipalità I, II, III, V e X i locali chiudono entro l\'01:00 da domenica a giovedì, le 02:00 il venerdì e le 03:00 il sabato. I 30 minuti di tolleranza servono solo a ritirare le attrezzature e pulire. Riapertura non prima delle 6.',
  atti:['Verbale VV','Segnalazione per la reiterazione'],
  verifiche:['Orario riferito al giorno di apertura: il venerdì si chiude alle 02:00 di sabato','L\'orario di chiusura è inderogabile: nei 30 minuti successivi sono ammessi solo ricovero delle attrezzature e pulizia, senza servizio','Riapertura non prima delle 06:00',...VER_OS32],
  testo:'',
  note:'Se il locale serve ancora dopo l\'orario, la violazione c\'è anche entro i 30 minuti: descrivi nel verbale il servizio in corso. Restano ferme le ordinanze ex art. 9 L. 447/1995.' },
{ ...COMUNI_OS32, id:'os32-asporto',
  titolo:'O.S. 32/2026 movida: asporto di alcolici tra le 24 e le 6',
  descr:'Nelle stesse aree è vietata la vendita e la somministrazione per asporto di bevande alcoliche dalle 24 alle 6. Si contesta a chi consegna alcolici da portare via in quella fascia.',
  atti:['Verbale VV'],
  verifiche:['Bevanda alcolica e consegna per asporto, non servizio ai tavoli',...VER_OS32,'Concorso con l\'art. 6 D.L. 117/2007 per il vicinato (voce Alcol)'],
  testo:'',
  note:'Piazza Bellini: non è nominata nell\'ordinanza. Verifica sulla planimetria 3 se rientra nel «Centro Storico Antico».' },
{ id:'os-dic-chiusura', sez:'ord', verbale:'VV', stato:'ver', rev:REVISIONE,
  titolo:'O.S. 27/2026 movida (21/11 – 21/12/2026): aperto oltre l\'orario',
  descr:'Nelle aree movida delle Municipalità I, II, III, V e X i locali chiudono entro l\'01:00 da domenica a giovedì, le 02:00 il venerdì e le 03:00 il sabato. Dopo l\'orario ci sono 30 minuti solo per ritirare le attrezzature e pulire, senza servizio al pubblico. Riapertura non prima delle 6.',
  violata:OS_NUOVA, sanzionatoria:'ART. 7-BIS D.LGS. 267/2000 IN REL. ALL\'ORDINANZA (DA RISCONTRARE SUL DISPOSITIVO)',
  edittale:'€ 25 – € 500', pmr:'€ 50 — doppio del minimo', proventi:P_COMUNE,
  misure:'Reiterazione: sospensione da 1 a 30 giorni (art. 10 TULPS), poi revoca.',
  atti:['Verbale VV','Segnalazione per la reiterazione'],
  verifiche:['Via compresa nelle aree dell\'ordinanza (II Municipalità: Quartieri Spagnoli, Centro Storico Antico, via Bellini, via C. Doria, via M. Spadaro; Vomero: anche via Bernini e via Morghen; Fuorigrotta: anche piazzale Tecchio, piazzale d\'Annunzio, via Pirandello)','Orario riferito al giorno di apertura','Tolleranza di 30 minuti solo per ricovero attrezzature e pulizia, senza servizio','Base della sanzione: se l\'ordinanza è adottata ex art. 13 cc.11-12 Reg. P.U. vale € 500 – € 5.000 (voce Reg. P.U.)'],
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___ DEL ___, L\'ESERCIZIO (INSEGNA ___) RISULTAVA APERTO AL PUBBLICO E IN ATTIVITA\', CON SERVIZIO AGLI AVVENTORI, OLTRE L\'ORARIO DI CHIUSURA DELLE ORE ___ FISSATO DALL\'ORDINANZA SINDACALE N. ___ DEL ___, DECORSA LA TOLLERANZA DI TRENTA MINUTI.',
  note:'Fonte: comunicato del Comune di Napoli del 20/11/2026 (rinnovo fino al 21/12). Controlla se dal 22/12 esce un nuovo rinnovo.',
  fonte:'https://www.comune.napoli.it/novita/movida-ordinanza-rinnovata-fino-al-21-dicembre-dopo-confronto-con-esercenti-consiglio-comunale-e-consulta-della-notte/',
  vigenza:{dal:'2026-11-21', al:'2026-12-21'} },
{ id:'os-dic-asporto', sez:'ord', verbale:'VV', stato:'ver', rev:REVISIONE,
  titolo:'O.S. 27/2026 movida (21/11 – 21/12/2026): asporto di alcolici tra le 24 e le 6',
  descr:'Nelle stesse aree è vietata la vendita di bevande alcoliche per asporto dalle 24 alle 6. Si contesta a chi consegna alcolici da portare via in quella fascia.',
  violata:OS_NUOVA, sanzionatoria:'ART. 7-BIS D.LGS. 267/2000 IN REL. ALL\'ORDINANZA (DA RISCONTRARE SUL DISPOSITIVO)',
  edittale:'€ 25 – € 500', pmr:'€ 50 — doppio del minimo', proventi:P_COMUNE,
  misure:'Reiterazione: sospensione da 1 a 30 giorni (art. 10 TULPS), poi revoca.',
  atti:['Verbale VV'],
  verifiche:['Via compresa nelle aree dell\'ordinanza','Concorso con l\'art. 6 D.L. 117/2007 per il vicinato (voce Alcol)'],
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, L\'ESERCIZIO (INSEGNA ___) VENDEVA PER ASPORTO BEVANDE ALCOLICHE (___) NELLA FASCIA DALLE 24:00 ALLE 06:00 VIETATA DALL\'ORDINANZA SINDACALE N. ___ DEL ___.',
  note:'Piazza Bellini: dopo la scadenza dell\'O.S. 872 non risulta un\'ordinanza propria. Verifica sulla planimetria se rientra nel «Centro Storico Antico».',
  fonte:'https://www.comune.napoli.it/novita/movida-ordinanza-rinnovata-fino-al-21-dicembre-dopo-confronto-con-esercenti-consiglio-comunale-e-consulta-della-notte/',
  vigenza:{dal:'2026-11-21', al:'2026-12-21'} }
);

/* ── Acustica ─────────────────────────────────────────────────────── */
correggi('acu-d', {
  violata:'ART. 4 C.1 D.P.R. 227/2011 – ART. 8 C.5 L. 447/1995',
  verifiche:['Le attività dell\'Allegato B D.P.R. 227/2011 sono esonerate solo se NON hanno diffusione sonora: bar e ristoranti con impianti devono presentare la documentazione, o la dichiarazione sostitutiva se non superano i limiti','Data di invio della dichiarazione','Diffusore e amplificatore presenti contro quelli asseverati']
});
['acu-a','acu-b','acu-c','acu-d'].forEach(id => { const v = VOCI.find(x=>x.id===id); if (v){ v.note = ((v.note||'') + ' Proventi: il 70% delle somme dei cc.1-3 va al bilancio dello Stato e viene riassegnato ai Comuni (art. 10 c.4 L. 447/1995); confermare l\'autorità con l\'atto di attribuzione.').trim(); v.rev = REVISIONE; } });
correggi('rpu-quiete', { note:'Limitatori di livello: art. 4 Reg. serena convivenza (Del. C.C. 54/2022), solo dove la vigilanza ha accertato il superamento delle soglie.' });
VOCI.push(
{ id:'cp-659', sez:'acu', verbale:'PG', stato:'ver', rev:REVISIONE,
  titolo:'Disturbo delle occupazioni o del riposo delle persone (art. 659 c.p.)',
  descr:'Reato contravvenzionale: chi con schiamazzi, rumori o abuso di strumenti sonori disturba il riposo o le occupazioni di un numero indeterminato di persone. Il gestore risponde anche se non impedisce il rumore degli avventori. Il c.2 punisce chi esercita un mestiere rumoroso contro le prescrizioni dell\'Autorità.',
  violata:'ART. 659 C.1 (O C.2) C.P.', sanzionatoria:'ART. 659 C.P.',
  edittale:'C.1: arresto fino a 3 mesi o ammenda fino a € 309. C.2: ammenda da € 103 a € 516 (da riscontrare)', pmr:'— (reato)',
  proventi:'Notizia di reato alla Procura della Repubblica.',
  misure:'—', atti:['Comunicazione di notizia di reato','Relazione di servizio con orari, durata e persone disturbate'],
  verifiche:['Disturbo potenzialmente percepibile da un numero indeterminato di persone, non da un solo vicino','Fonte del rumore (musica, avventori, impianti) e orario','Esposti, dichiarazioni dei residenti, eventuali misure fonometriche ARPAC'],
  testo:'',
  note:'Testo e importi da riscontrare su Normattiva. Il superamento dei soli limiti acustici è illecito amministrativo (art. 10 L. 447/1995): vedi le altre voci della sezione.' }
);

/* ── Suolo pubblico ───────────────────────────────────────────────── */
correggi('suolo-abusivo', {
  violata:'ART. 20 C.4 CDS (E C.3 SE SUL MARCIAPIEDE NON RESTANO 2 M LIBERI)',
  misure:'Rimozione delle opere abusive a carico del trasgressore (art. 20 c.5 e art. 211 C.d.S.). Indennità e sanzione per occupazione abusiva del C.U.P. (art. 1 c.821 L. 160/2019, da riscontrare). Art. 13 c.6 Reg. P.U.: alla prima violazione diffida; alla reiterazione sospensione di 3 giorni (non è un atto dell\'agente: segnalazione).',
  note:'Importi dal DM 31/12/2020, in vigore dal 01/01/2021 (fonte ACI). Dal 01/01/2027 è possibile l\'aggiornamento biennale ISTAT (art. 195 C.d.S.): ricontrolla a gennaio.',
  fonte:'https://aci.gov.it/codice-della-strada/art-20/'
});
correggi('suolo-eccedente', { note:'Importi dal DM 31/12/2020 (fonte ACI). Dal 01/01/2027 è possibile l\'aggiornamento biennale ISTAT: ricontrolla a gennaio. Recupero del C.U.P.: indennità e sanzione dell\'art. 1 c.821 L. 160/2019 da riscontrare.' });
correggi('suolo-difforme', {
  violata:'ART. 20 C.4 CDS (INOSSERVANZA DELLE PRESCRIZIONI DELLA CONCESSIONE) – ARTT. 13-16 REG. DEHORS (DEL. C.C. 71/2014) PER LA PRESCRIZIONE VIOLATA',
  stato:'ok',
  note:'Il Reg. dehors non ha un articolo sulle sanzioni (l\'art. 11 c.2 rinvia al C.d.S.). Indica l\'articolo della prescrizione violata: 13 tipologie, 14 arredi, 15 collocazione (derogato dalla Del. C.C. 2/2020), 16 manutenzione e rimozione alla chiusura. Regolamento ancora vigente (sito del Comune, 10/02/2026).'
});
correggi('suolo-qr', {
  violata:'ART. 3 (PRIMO CAPOVERSO) REG. SERENA CONVIVENZA (DEL. C.C. 54 DEL 15/11/2022)',
  stato:'ok',
  verifiche:['Il provvedimento riporta il QR code? Se no (concessioni vecchie), non si contesta','Controllo della planimetria anche dalla web app del Comune'],
  note:'L\'art. 3 non ha commi numerati: l\'obbligo è nel primo capoverso, prima delle lettere a-c.'
});
correggi('suolo-conv-obblighi', {
  stato:'ok',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, (INSEGNA ___), CONCESSIONARIO DI SUOLO PUBBLICO CON PROVVEDIMENTO N. ___ DEL ___, NON MANTENEVA PULITI GLI SPAZI CONCESSI E LE AREE IMMEDIATAMENTE ADIACENTI (LETT. A) / NON ESPONEVA LA CARTELLONISTICA DEL COMUNE SU CONVIVENZA, EMISSIONI SONORE E SANZIONI (LETT. B) / NON RENDEVA INUTILIZZABILI TAVOLI, SEDIE E ARREDI ESTERNI NELL\'ORARIO DI CHIUSURA NOTTURNA (LETT. C).',
  note:'Nel testo lascia solo la lettera contestata. Pulizia: si sovrappone all\'art. 17 Reg. P.U. (stessi importi), valuta la norma speciale. Lett. c: coerente con l\'art. 16 Reg. dehors (rimozione degli arredi alla chiusura).'
});
correggi('rpu-schermi', {
  stato:'ok',
  titolo:'Schermi o proiettori verso la strada, tali da distrarre, senza concessione di suolo',
  sanzionatoria:'ART. 19 C.1 REG. P.U. – ART. 7-BIS D.LGS. 267/2000',
  verifiche:['Esercizio senza concessione di suolo','Schermo o proiettore rivolto verso la strada e tale da poter distrarre conducenti o pedoni'],
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, L\'ESERCIZIO (INSEGNA ___), PRIVO DI CONCESSIONE DI SUOLO PUBBLICO, TENEVA IN FUNZIONE UNO SCHERMO / PROIETTORE ___ RIVOLTO VERSO LA STRADA, TALE DA POTER DISTRARRE CONDUCENTI E PEDONI.'
});

/* ── Reg. polizia e sicurezza urbana ──────────────────────────────── */
correggi('rpu-pulizia', {
  misure:'Diffida e, alla reiterazione, sospensione ex art. 13 cc.6-7 Reg. P.U. (disposte dal Sindaco: segnalazione).'
});
correggi('rpu-procacciatore', {
  stato:'ok',
  sanzionatoria:'ART. 6 C.3 REG. P.U. – ART. 7-BIS D.LGS. 267/2000 – ART. 16 C.2 L. 689/81',
  misure:'Autorimessa obbligata in solido (art. 6 L. 689/1981) solo se il procacciatore è suo dipendente o incaricato. L\'autorimessa che indirizza la sosta su strada commette la violazione autonoma dell\'art. 6 c.2 (misura massima).',
  verifiche:['Agevola ingresso e uscita dei veicoli','Rapporto con l\'autorimessa (dipendente, incaricato)','Custodia abusiva nelle infrastrutture di trasporto o nelle aree dell\'Allegato 1: è l\'art. 6 c.1, ordine di allontanamento']
});
/* (righe della mappa Reg. P.U. riscritte in dati.js sul testo coordinato) */

/* ── Arte di strada ───────────────────────────────────────────────── */
const F_ARTE = 'Regolamento comunale per l\'arte di strada, testo emendato dell\'11/09/2014: https://static-www.comune.napoli.it/wp-content/uploads/2025/09/allegato_1___arte_da_strada_testo_emendato.pdf';
correggi('arte-orario', { violata:'ART. 6 CC.1-2 REG. ARTE DI STRADA', fonte:F_ARTE });
correggi('arte-luoghi', {
  violata:'ART. 5 C.3 / C.4 / C.5 REG. ARTE DI STRADA', fonte:F_ARTE,
  verifiche:['c.3: sagrati, monumenti, fontane, edifici monumentali, aree deliberate dalla Giunta','c.4: 30 m da ospedali, case di cura, università, biblioteche e scuole, solo per cantanti, suonatori e simili','c.5: meno di 1 m dal ciglio del marciapiede o meno di 1,5 m dalle vetrine durante l\'apertura']
});
correggi('arte-distanze', {
  fonte:F_ARTE,
  verifiche:['10 m da altro artista; 25 m con musica o recitazione','Massimo 3 ore nello stesso punto, poi 200 m o 2 ore di pausa: la regola dei 200 m non vale per cantanti e suonatori (art. 7 c.2)','Dall\'8/12 al 6/1: massimo 3 ore (art. 7 c.3)']
});
correggi('arte-amplificatori', {
  misure:'Cessazione dell\'esibizione solo se c\'è anche una violazione del Reg. arte di strada (art. 9 c.2): l\'art. 12 Reg. P.U. non la prevede.',
  note:'Il divieto di amplificatori e percussioni su strada parte dalle 23:00 (art. 12 c.4 Reg. P.U.). Si cumula con la sanzione del Reg. arte di strada solo se è violata anche una sua norma.'
});
correggi('arte-acustica', {
  violata:'ART. 7 C.4 REG. ARTE DI STRADA – ART. 12 C.1 REG. P.U.',
  sanzionatoria:'ART. 9 REG. ARTE DI STRADA – ART. 7-BIS D.LGS. 267/2000 (+ ART. 12 C.7 REG. P.U.)',
  fonte:F_ARTE
});

/* ── Strutture ricettive ──────────────────────────────────────────── */
correggi('ric-bb-noscia', {
  violata:'ESERCIZIO SENZA SCIA (ART. 19 L. 241/1990; L.R. 5/2001)',
  sanzionatoria:'ART. 10 C.1 L.R. 5/2001',
  misure:'Il Comune può interdire la struttura (art. 4 L.R. 5/2001).'
});
correggi('ric-bb-residenza', {
  sanzionatoria:'— (NESSUNA SANZIONE PECUNIARIA NELL\'ART. 10 L.R. 5/2001)',
  edittale:'—', pmr:'—', verbale:'VV',
  descr:'Il titolare del B&B deve avere residenza o stabile domicilio nella struttura (art. 1 c.5 L.R. 5/2001). La legge non prevede una sanzione pecuniaria per questo: si fa relazione al Comune/SUAP per l\'interdizione o la sospensione (art. 4).',
  misure:'Relazione al Comune/SUAP per l\'interdizione o la sospensione (art. 4 L.R. 5/2001). La sanzione dell\'art. 10 c.1 (SCIA non regolare) solo se lo decide l\'ufficio.',
  atti:['Relazione al SUAP'],
  testo:'',
  note:'Non si fa verbale VV su questa sola violazione.'
});
correggi('ric-sicurezza', {
  titolo:'Locazione breve o turistica: mancano rilevatori di gas e monossido o estintori',
  descr:'Le unità date in locazione breve o per finalità turistiche devono avere rilevatori di gas combustibili e di monossido di carbonio funzionanti ed estintori portatili. L\'obbligo del c.7 vale solo per queste unità: per B&B, affittacamere e altre strutture ricettive valgono le norme di settore.',
  testo:'ALL\'ATTO DEL CONTROLLO, NELL\'UNITA\' IMMOBILIARE SITA IN ___, CONCESSA IN LOCAZIONE BREVE / PER FINALITA\' TURISTICHE, NON RISULTAVANO INSTALLATI ___ (RILEVATORE DI GAS / RILEVATORE DI MONOSSIDO DI CARBONIO / ESTINTORE PORTATILE).',
  note:'Non contestare il c.7 a B&B o affittacamere (FAQ del Ministero del Turismo; guida della Regione Campania 29/10/2025). Se mancano i requisiti degli impianti (primo periodo del c.7) si applicano le sanzioni della normativa di settore.'
});
correggi('ric-soggiorno', {
  titolo:'Imposta di soggiorno: iscrizione e informativa agli ospiti',
  violata:'ART. 8 C.1 LETT. F (ISCRIZIONE) / LETT. A (INFORMATIVA) REG. IMPOSTA DI SOGGIORNO (D.C.C. 20/2012, TESTO COORD. D.C.C. 13/2019)',
  sanzionatoria:'ART. 9 C.2 (ISCRIZIONE) / C.3 (INFORMATIVA) REG. IMPOSTA DI SOGGIORNO',
  edittale:'Iscrizione € 200 – € 500; informativa € 100 – € 500',
  pmr:'€ 166,67 — un terzo del massimo',
  descr:'Il gestore deve iscriversi al sistema dell\'imposta di soggiorno e informare gli ospiti dell\'imposta. Queste due violazioni si contestano con verbale. Dichiarazione omessa o infedele e mancato versamento sono sanzioni tributarie dell\'ufficio tributi (il gestore è responsabile d\'imposta, art. 180 D.L. 34/2020): si segnalano.',
  misure:'Segnalazione all\'ufficio tributi per dichiarazioni e versamenti (sanzioni tributarie, non da verbale VV).',
  verifiche:['Iscrizione al portale dell\'imposta di soggiorno (GEIS)','Informativa sull\'imposta esposta agli ospiti','Dichiarazioni e versamenti trimestrali: solo da segnalare'],
  testo:'ALL\'ATTO DEL CONTROLLO, GESTORE DELLA STRUTTURA RICETTIVA SITA IN ___, NON RISULTAVA ISCRITTO AL SISTEMA DELL\'IMPOSTA DI SOGGIORNO (ART. 8 C.1 LETT. F) / NON INFORMAVA GLI OSPITI DELL\'IMPOSTA (ART. 8 C.1 LETT. A).',
  note:'Il regolamento prevede anche dichiarazione € 350 – € 500 (c.4) e riversamento € 500 fissi per ogni omesso versamento (c.5), superati dal regime tributario dell\'art. 180 D.L. 34/2020 e dalla D.C.C. 12 del 4/08/2020 (da leggere).',
  fonte:'https://static-www.comune.napoli.it/wp-content/uploads/2025/09/Testo_Coordinato_del_Regolamento_sull_Imposta_di_Soggiorno_2019.pdf'
});
correggi('ric-loc-impresa', {
  note:'Dal 01/01/2026 la soglia è «più di due unità» (art. 1 c.595 L. 178/2020, come modificato dall\'art. 1 c.17 L. 199/2025, richiamato dal c.8). Per i fatti anteriori al 2026 la soglia era la 5ª unità. La L.R. 16/2019 (art. 13 c.5-bis) dice ancora «più di quattro»: per la SCIA del c.8 vale la soglia statale aggiornata.'
});
correggi('ric-loc-comunic', {
  titolo:'Locazione breve senza comunicazione al Comune',
  violata:'ART. 13 C.5-QUATER L.R. 16/2019 (MOD. L.R. 11/2023)',
  sanzionatoria:'ART. 13 C.5-QUINQUIES L.R. 16/2019',
  verifiche:['Comunicazione al Comune (a Napoli tramite il canale indicato dal SUAP) con dati catastali, camere e posti letto'],
  testo:'ALL\'ATTO DEL CONTROLLO, LOCATORE DELL\'UNITA\' IMMOBILIARE SITA IN ___, CONCESSA IN LOCAZIONE TURISTICA BREVE A N. ___ OSPITI PRESENTI, NON AVEVA EFFETTUATO LA PRESCRITTA COMUNICAZIONE AL COMUNE.'
});
correggi('ric-istat', {
  pmr:'€ 33,33 — un terzo della sanzione fissa (art. 16 L. 689/1981)',
  note:'B&B: l\'obbligo è nell\'art. 9 c.2 L.R. 5/2001 (dati all\'EPT ogni quattro mesi) ma non ha sanzione regionale. Piattaforma: Sinfonia Turismo SMART.'
});
correggi('ric-alloggiati', {
  testo:'ALL\'ATTO DEL CONTROLLO, NELLA STRUTTURA RICETTIVA / UNITA\' SITA IN ___, ERANO PRESENTI N. ___ OSPITI ARRIVATI IN DATA ___, PER I QUALI IL GESTORE NON ESIBIVA LA RICEVUTA DI COMUNICAZIONE ALLA QUESTURA TRAMITE IL SERVIZIO ALLOGGIATI WEB.',
  note:'Pena dell\'art. 17 TULPS confermata (arresto fino a 3 mesi o ammenda fino a € 206; l\'art. 109 non è depenalizzato). Termine di 24 ore (6 ore per i soggiorni brevi) da riscontrare sul testo vigente.'
});
['ric-l17-noscia','ric-prezzi','ric-prezzi-diversi','ric-capacita','ric-tipologia','ric-istat'].forEach(id => {
  const v = VOCI.find(x=>x.id===id); if (!v) return;
  if (!/15 c\.8/.test(v.misure||'')) v.misure = ((v.misure && v.misure!=='—' ? v.misure+' ' : '') + 'Reiterazione (strutture L.R. 17/2001): sanzione raddoppiata; dopo la terza nello stesso anno solare, sospensione da 3 a 6 mesi (art. 15 c.8 L.R. 17/2001).');
  v.rev = REVISIONE;
});
correggi('ric-l17-noscia', { misure:'Reiterazione: sanzione raddoppiata; dopo la terza nello stesso anno solare, sospensione da 3 a 6 mesi (art. 15 c.8 L.R. 17/2001). Interdizione: da riscontrare la base normativa (non è nell\'art. 15).', note:'Per queste strutture vale la legge regionale e non la SCIA dell\'art. 13-ter c.8. La clausola di specialità della norma regionale (art. 13-ter c.10) è da riscontrare sul testo ufficiale.' });
['ric-prezzi','ric-capacita'].forEach(id => { const v = VOCI.find(x=>x.id===id); if (v) v.edittale += ' (per ciascuna violazione)'; });

(function(){
  const bb = RIC_TIPI.find(t => t.t === 'Bed & Breakfast');
  if (bb) bb.r = ['Parte della propria abitazione; titolare residente o con stabile domicilio. Ammessa anche la forma imprenditoriale, con iscrizione al Registro Imprese','Max 4 camere e 8 posti letto; camere 9 / 12 / 18 / 24 mq (da 1 a 4 letti)','Soggiorno massimo di 30 giorni consecutivi (art. 1 c.4)','Prima colazione (confezionata; se preparata: notifica sanitaria Reg. CE 852/2004)','Sospensione max 6 mesi, poi l\'attività si intende cessata','Tutte le categorie catastali A tranne A/10','Da riscontrare: soggiorno o cucina di 14 mq e camera riservata al titolare'];
  const lb = RIC_TIPI.find(t => t.t === 'Locazioni brevi');
  if (lb) lb.r = ['Contratti fino a 30 giorni tra persone fisiche, fuori dall\'impresa','Ammessi solo biancheria e pulizia; niente colazione né somministrazione','Comunicazione al Comune (art. 13 c.5-quater L.R. 16/2019), non SCIA','Dal 2026, con più di due unità: forma imprenditoriale, serve la SCIA (art. 13-ter c.8 D.L. 145/2023, art. 1 c.595 L. 178/2020 mod. L. 199/2025)','CUSR: mancato o scorretto uso € 500 – € 1.000 per attività (L.R. 16/2019 art. 13), da riscontrare'];
})();

/* ── Punti aperti aggiornati ──────────────────────────────────────── */
(function(){
  const via = t => { const i = PUNTI_APERTI.findIndex(p => p.startsWith(t)); if (i>=0) PUNTI_APERTI.splice(i,1); };
  via('Reg. convivenza: comma dell'); via('Reg. dehors (Del. C.C. 71/2014)'); via('O.S. 872/2026 e O.S. 25/2026');
  via('UNESCO, subingresso');
  PUNTI_APERTI.push(
    'Movida, O.S. 32/2026: recuperare le planimetrie 1-5 (la 3 per il Centro Storico Antico e Piazza Bellini) e la data di pubblicazione all\'Albo Pretorio.',
    'Movida, 24 e 31 dicembre 2026: la stampa annuncia un\'ordinanza separata su vetro e contenitori rigidi. Non ancora letta.',
    'UNESCO, subingresso: art. 6 del Piano (autorizzazione) contro avviso SUAP (SCIA). Chiedere un chiarimento al SUAP.',
    'L.R. 7/2020: riscontrare sul PDF ufficiale della Regione i commi degli artt. 92, 145, 147 (c.3-bis) e 149.',
    'Leggi statali su alcol e minori: autorità competente e proventi (Comune o Prefettura).',
    'Notifica sanitaria al cambio di gestore: nuova notifica o aggiornamento della registrazione.',
    'C.d.S.: nuovi importi dal 01/01/2027 (aggiornamento ISTAT, forse congelato): ricontrollare a gennaio.',
    'Ordinanza legionella n. 224/2007: testo non reperibile, verificare se è ancora efficace.',
    'Strutture ricettive: valutare una scheda sul CUSR (L.R. 16/2019).'
  );
})();

/* ── Stile dei testi da verbale (20/12/2026) ──
   Niente insegna: "ALL'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA'," poi la violazione.
   Suolo: suolo pubblico, area (prospiciente / antistante / nelle vicinanze) all'attivita',
   misurazione con rullina metrica Stanley in dotazione, diffida a rimuovere ad horas. */
(function(){
  const A = "ALL'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA', ";
  const AO = "ALL'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA', ";
  const AOD = "ALL'ATTO DEL CONTROLLO, ALLE ORE ___ DEL ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA', ";
  const AREA = "IL SUOLO PUBBLICO IN UN'AREA (PROSPICIENTE / ANTISTANTE / NELLE VICINANZE) ALL'ATTIVITA', ";
  const MIS = " MISURAZIONE EFFETTUATA CON RULLINA METRICA STANLEY IN DOTAZIONE. IL TRASGRESSORE E' DIFFIDATO A RIMUOVERE AD HORAS ";
  const T = {
    'vic-generico': A+"EFFETTUAVA VENDITA AL DETTAGLIO DI ___ IN SEDE FISSA, SENZA AVER PRESENTATO SCIA AL SUAP.",
    'sab-noscia': A+"EFFETTUAVA SOMMINISTRAZIONE DI ALIMENTI E BEVANDE CON N. ___ TAVOLI E N. ___ SEDIE A DISPOSIZIONE DEI CLIENTI, SENZA AVER PRESENTATO SCIA AL SUAP NE' ESSERE IN POSSESSO DI ALTRO TITOLO ABILITATIVO.",
    'vic-noscia': A+"EFFETTUAVA VENDITA AL DETTAGLIO DI PRODOTTI ALIMENTARI (___) IN SEDE FISSA, SENZA AVER PRESENTATO SCIA AL SUAP.",
    'notifica-san': A+"ESERCITANDO L'ATTIVITA' DI ___, OPERATORE DEL SETTORE ALIMENTARE, NON AVEVA NOTIFICATO ALL'AUTORITA' SANITARIA COMPETENTE LO STABILIMENTO AI FINI DELLA REGISTRAZIONE.",
    'un-somm-noaut': A+"ESERCITAVA SOMMINISTRAZIONE DI ALIMENTI E BEVANDE IN ZONA ___ AREA ___ DEL PIANO APPROVATO CON DEL. C.C. 79/2026, ATTIVITA' AVVIATA (TRASFERITA / AMPLIATA) IN DATA ___ IN ASSENZA DELLA PRESCRITTA AUTORIZZAZIONE, CON SOLA SCIA PROT. ___.",
    'un-lab-noaut': A+"ESERCITAVA ATTIVITA' DI ___ CON CONSUMO SUL POSTO IN ZONA ___ AREA ___ DEL PIANO APPROVATO CON DEL. C.C. 79/2026, AVVIATA IN DATA ___ IN ASSENZA DELLA PRESCRITTA AUTORIZZAZIONE.",
    'un-subingresso': A+"SUBENTRATO NELL'ATTIVITA' DI ___ IN DATA ___, IN ZONA ___ AREA ___ DEL PIANO APPROVATO CON DEL. C.C. 79/2026, ESERCITAVA IN ASSENZA DELLA PRESCRITTA AUTORIZZAZIONE.",
    'un-requisito': "ALLE ORE ___ L'ESERCIZIO, CHE NELL'ASSEVERAZIONE ALLEGATA ALL'AUTORIZZAZIONE N. ___ HA DICHIARATO ___, RISULTAVA ___.",
    'un-decoro': "ALL'ATTO DEL CONTROLLO, ALLE ORE ___, OLTRE UN'ORA DOPO LA CHIUSURA DELL'ESERCIZIO, L'AREA ESTERNA RISULTAVA NON PULITA, CON ___.",
    'min18': A+"VENDEVA E SOMMINISTRAVA BEVANDE ALCOLICHE (___) A PERSONA MINORE DEGLI ANNI DICIOTTO, SENZA AVERNE PREVENTIVAMENTE RICHIESTO UN DOCUMENTO DI IDENTITA', LA MINORE ETA' NON ESSENDO MANIFESTA.",
    'alc-distr': "ALL'ATTO DEL CONTROLLO, ALLE ORE ___, IL DISTRIBUTORE AUTOMATICO INSTALLATO ___ RISULTAVA IN FUNZIONE ED EROGAVA BEVANDE ALCOLICHE NELLA FASCIA ORARIA DALLE 24:00 ALLE 07:00.",
    'alc-asporto24': AO+"NELL'ESERCIZIO DI VICINATO VENDEVA PER ASPORTO BEVANDE ALCOLICHE (___) NELLA FASCIA ORARIA DALLE 24:00 ALLE 06:00.",
    'alc-somm36': AO+"NEL PUBBLICO ESERCIZIO SOMMINISTRAVA BEVANDE ALCOLICHE (___) NELLA FASCIA ORARIA DALLE 03:00 ALLE 06:00.",
    'alc-vetro-vendita': AO+"VENDEVA PER ASPORTO BEVANDE IN CONTENITORI DI VETRO / LATTINE (___) NELLA FASCIA ORARIA DALLE 24:00 ALLE 06:00.",
    'os872-asporto': AO+"VENDEVA E SOMMINISTRAVA PER ASPORTO BEVANDE ___ OLTRE LE ORE 22:30 CONSENTITE DALLA O.S. N. 872 DEL 29/07/2026, CON AVVENTORI CHE SI ALLONTANAVANO DAL LOCALE E DALL'AREA IN CONCESSIONE CON BICCHIERI E BOTTIGLIE.",
    'os872-chiusura': AOD+"CON AVVENTORI ALL'INTERNO E NELL'AREA ESTERNA, OLTRE L'ORARIO DI CHIUSURA DELLE ORE ___ FISSATO DALLA O.S. N. 872 DEL 29/07/2026, DECORSA LA TOLLERANZA DI TRENTA MINUTI.",
    'os25-asporto': AO+"VENDEVA PER ASPORTO BEVANDE ALCOLICHE NELLA FASCIA DALLE 24:00 ALLE 06:00 VIETATA DALLA O.S. N. 25 DEL 13/10/2026.",
    'os25-chiusura': AOD+"OLTRE L'ORARIO MASSIMO DI CHIUSURA DELLE ORE ___ FISSATO DALLA O.S. N. 25 DEL 13/10/2026.",
    'rpu-ord-notte': AOD+"IN AREA DELL'ALLEGATO 1 DEL REG. P.U., OLTRE L'ORARIO DI CHIUSURA DELLE ORE ___ FISSATO DALL'ORDINANZA N. ___ DEL ___.",
    'acu-a': A+"CONSENTIVA L'ESECUZIONE DI ATTIVITA' MUSICALE ALL'INTERNO DEL LOCALE CON DIFFUSORE SONORO DI TIPO ___ DA ___ WATT, SENZA ESSERE IN POSSESSO DEL PRESCRITTO NULLA OSTA DI IMPATTO ACUSTICO.",
    'acu-b': A+"PUR IN POSSESSO DEL NULLA OSTA DI IMPATTO ACUSTICO PROT. ___ DEL ___, CONSENTIVA L'ESECUZIONE DI ATTIVITA' MUSICALE SENZA RISPETTARE LA PRESCRIZIONE DEL TITOLO: ___.",
    'acu-c': A+"PUR IN POSSESSO DEL NULLA OSTA DI IMPATTO ACUSTICO PROT. ___ DEL ___, EFFETTUAVA EMISSIONE SONORA, ANCHE IN FILODIFFUSIONE, NELL'AREA ESTERNA DI PERTINENZA DEL LOCALE, CON DIFFUSORE DI TIPO ___ DA ___ WATT, IN VIOLAZIONE DELLE PRESCRIZIONI DEL TITOLO.",
    'acu-d': A+"PUR AVENDO PRESENTATO DICHIARAZIONE SEMPLIFICATA AI SENSI DEL D.P.R. 227/2011 IN DATA ___, CONSENTIVA ATTIVITA' MUSICALE CON DIFFUSORE DI TIPO ___ DA ___ WATT, DIFFORME DA QUELLO ASSEVERATO DI TIPO ___ DA ___ WATT.",
    'rpu-quiete': AO+"EMETTEVA MUSICA E SUONI VERSO L'ESTERNO DEL LOCALE, UDIBILI ___.",
    'suolo-abusivo': A+"OCCUPAVA ABUSIVAMENTE "+AREA+"CON N. ___ TAVOLI, N. ___ SEDIE E ___ PER MQ ___ (ML ___ X ML ___), SENZA ALCUNA CONCESSIONE."+MIS+"L'OCCUPAZIONE ABUSIVA.",
    'suolo-eccedente': A+"OCCUPAVA "+AREA+"CON ___ PER MQ ___ (ML ___ X ML ___), IN ECCEDENZA DI MQ ___ RISPETTO AI MQ ___ DELLA CONCESSIONE N. ___ DEL ___."+MIS+"L'OCCUPAZIONE ECCEDENTE.",
    'suolo-difforme': A+"OCCUPAVA "+AREA+"PER MQ ___, IN DIFFORMITA' DALLA CONCESSIONE N. ___ DEL ___, IN QUANTO ___."+MIS+"LA DIFFORMITA'.",
    'suolo-qr': A+"CONCESSIONARIO DI SUOLO PUBBLICO CON PROVVEDIMENTO N. ___ DEL ___ PER MQ ___, NON ESPONEVA IN MODO BEN VISIBILE AL PUBBLICO IL QR CODE RIPORTATO NEL PROVVEDIMENTO DI CONCESSIONE.",
    'suolo-conv-obblighi': AO+"CONCESSIONARIO DI SUOLO PUBBLICO CON PROVVEDIMENTO N. ___ DEL ___, NON MANTENEVA PULITI GLI SPAZI CONCESSI E LE AREE IMMEDIATAMENTE ADIACENTI (LETT. A) / NON ESPONEVA LA CARTELLONISTICA DEL COMUNE SU CONVIVENZA, EMISSIONI SONORE E SANZIONI (LETT. B) / NON RENDEVA INUTILIZZABILI TAVOLI, SEDIE E ARREDI ESTERNI NELL'ORARIO DI CHIUSURA NOTTURNA (LETT. C).",
    'rpu-schermi': AO+"PRIVO DI CONCESSIONE DI SUOLO PUBBLICO, TENEVA IN FUNZIONE UNO SCHERMO / PROIETTORE ___ RIVOLTO VERSO LA STRADA, TALE DA POTER DISTRARRE CONDUCENTI E PEDONI.",
    'rpu-pulizia': AO+"NON PROVVEDEVA ALLA PULIZIA DELLO SPAZIO PUBBLICO ANTISTANTE L'ESERCIZIO PER UN RAGGIO DI DUE METRI, CHE RISULTAVA ___.",
    'rpu-conferimento': AO+"CONFERIVA I RIFIUTI PRODOTTI NELL'ESERCIZIO IN MODO NON CONFORME ALLE DISPOSIZIONI COMUNALI, ___.",
    'rpu-differenziata': A+"NON EFFETTUAVA LA RACCOLTA DIFFERENZIATA ALL'INTERNO DEI LOCALI, ___.",
    'rpu-riparazioni': "ALL'ATTO DEL CONTROLLO, IN ___ (ALTEZZA ___), TITOLARE DELL'ATTIVITA' DI ___, EFFETTUAVA ___ SU SUOLO PUBBLICO, OSTACOLANDO LA CIRCOLAZIONE ___.",
    'rpu-procacciatore': "ALL'ATTO DEL CONTROLLO, IN ___ (ALTEZZA ___), PROCACCIAVA CLIENTI PER L'AUTORIMESSA ___ E AGEVOLAVA L'INGRESSO E L'USCITA DEI VEICOLI DALLA STESSA, ___.",
    'os-dic-chiusura': AOD+"CON SERVIZIO AGLI AVVENTORI IN CORSO, OLTRE L'ORARIO DI CHIUSURA DELLE ORE ___ FISSATO DALLA O.S. N. 27 DEL 20/11/2026, E NON PER IL SOLO RICOVERO DELLE ATTREZZATURE E LA PULIZIA.",
    'os32-chiusura': AOD+"CON SERVIZIO AGLI AVVENTORI IN CORSO, OLTRE L'ORARIO DI CHIUSURA DELLE ORE ___ FISSATO DALLA O.S. N. 32 DEL 22/12/2026, E NON PER IL SOLO RICOVERO DELLE ATTREZZATURE E LA PULIZIA.",
    'os-dic-asporto': AO+"VENDEVA PER ASPORTO BEVANDE ALCOLICHE (___) NELLA FASCIA DALLE 24:00 ALLE 06:00 VIETATA DALLA O.S. N. 27 DEL 20/11/2026.",
    'os32-asporto': AO+"VENDEVA / SOMMINISTRAVA PER ASPORTO BEVANDE ALCOLICHE (___) NELLA FASCIA DALLE 24:00 ALLE 06:00 VIETATA DALLA O.S. N. 32 DEL 22/12/2026."
  };
  for (const id in T) correggi(id, {testo: T[id]});
})();

/* ── Commercio in sede fissa ampliato (20/12/2026) ── */
VOCI.push(
{ id:'vic-alim', sez:'comm', verbale:'VV', stato:'ver', rev:REVISIONE,
  titolo:'Vicinato alimentare senza SCIA (salumeria, alimentari, frutta e verdura)',
  descr:'Chi vende alimenti in un negozio di vicinato, anche senza prepararli (salumeria, alimentari, minimarket, frutta e verdura, enoteca), deve avere la SCIA con il settore alimentare. Si contesta quando la vendita è in corso senza SCIA. Insieme si controlla la notifica sanitaria.',
  violata:'ART. 26 C.2 L.R. 7/2020', sanzionatoria:'ART. 145 C.2 L.R. 7/2020',
  edittale:'€ 2.500 – € 15.000', pmr:'€ 5.000 — doppio del minimo',
  proventi:'Comune di Napoli (art. 17 L. 689/1981). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
  misure:'Cessazione dell\'attività.',
  atti:['Verbale VV','Relazione al SUAP','Se manca anche la notifica sanitaria: secondo VV (vedi la scheda sulla notifica sanitaria)'],
  verifiche:['SCIA con ricevuta SUAP e settore alimentare compreso','Merce in vendita coerente con il settore dichiarato','Notifica sanitaria (Reg. CE 852/2004) per lo stesso locale','Requisiti professionali per il settore alimentare (art. 71 D.Lgs. 59/2010) del titolare o del preposto','Consumo sul posto: solo arredi del locale, senza servizio al tavolo'],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', EFFETTUAVA VENDITA AL DETTAGLIO DI PRODOTTI ALIMENTARI (___) IN SEDE FISSA, SENZA AVER PRESENTATO SCIA AL SUAP.',
  note:'Se prepara cibi da asporto (pizzette, kebab, fritti, gastronomia) vedi la scheda in Somministrazione. SCIA presente ma senza settore alimentare: violazione autonoma, comma (145 c.3 o c.5) da riscontrare sul testo vigente.',
  fonte:'Stessa disciplina della scheda sul vicinato alimentare con preparazione (Prontuario Bellini v3.1); articoli da riscontrare sul testo coordinato della L.R. 7/2020.' },
{ id:'vic-consumo', sez:'comm', sez2:['somm'], verbale:'VV', stato:'ver', rev:REVISIONE,
  titolo:'Vicinato alimentare con servizio al tavolo (somministrazione senza titolo)',
  descr:'Il negozio di vicinato alimentare può far consumare sul posto con gli arredi del locale, ma senza servizio assistito. Se il personale serve ai tavoli, è somministrazione: senza SCIA di somministrazione si contesta come attività abusiva.',
  violata:'ARTT. 89-91 L.R. 7/2020 (ART. 3 C.1 LETT. F-BIS D.L. 223/2006)', sanzionatoria:'ART. 149 C.2 L.R. 7/2020',
  edittale:'€ 2.500 – € 15.000', pmr:'€ 5.000 — doppio del minimo',
  proventi:'Comune di Napoli (art. 17 L. 689/1981). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
  misure:'Cessazione della somministrazione.',
  atti:['Verbale VV','Relazione al SUAP'],
  verifiche:['Titolo: solo SCIA di vicinato, senza SCIA di somministrazione','Servizio assistito: camerieri che prendono le ordinazioni o servono ai tavoli, apparecchiatura, menù al tavolo','Tavoli e sedie: sono del locale o sul suolo pubblico (allora anche la scheda sul suolo)'],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', TITOLARE DI SCIA DI VICINATO ALIMENTARE, EFFETTUAVA SOMMINISTRAZIONE DI ALIMENTI E BEVANDE CON SERVIZIO ASSISTITO AI TAVOLI (N. ___ TAVOLI E N. ___ SEDIE), CON PERSONALE CHE ___, SENZA AVER PRESENTATO SCIA PER LA SOMMINISTRAZIONE.',
  note:'Il consumo sul posto è consentito al vicinato alimentare con i locali e gli arredi dell\'azienda, escluso il servizio assistito e nel rispetto delle norme igienico-sanitarie (art. 3 c.1 lett. f-bis D.L. 223/2006, conv. L. 248/2006). Nel verbale descrivi cosa faceva il personale: è la prova del servizio assistito.',
  fonte:'Art. 3 c.1 lett. f-bis D.L. 223/2006 letto sul testo della L. 248/2006 (Camera di Commercio di Caserta); sanzione come la somministrazione senza titolo, da riscontrare sul testo coordinato della L.R. 7/2020.' }
);
['alc-asporto24','alc-vetro-vendita','min18'].forEach(id => {
  const v = VOCI.find(x => x.id === id);
  if (v) v.sez2 = Array.from(new Set([...(v.sez2||[]), 'comm']));
});
(function(){ const s = SEZIONI.find(x => x.id === 'comm');
  if (s) s.desc = 'Esercizi di vicinato in sede fissa, anche alimentari (salumerie, alimentari, minimarket): SCIA, settori, notifica sanitaria, consumo sul posto, alcol (L.R. Campania 7/2020).'; })();

/* ── L.R. 7/2020 letta sul testo vigente (Regione Campania, aggiornato alla L.R. 20/2025), 20/12/2026 ── */
(function(){
  const F = 'L.R. Campania 7/2020, testo vigente pubblicato dalla Regione Campania (aggiornato alla L.R. 16/10/2025 n. 20), letto il 20/12/2026.';
  const PROV = 'Comune di Napoli (art. 145 c.1 L.R. 7/2020). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.';
  const NOTA_SETT = ' SCIA presente ma senza il settore della merce venduta (ampliamento merceologico senza titolo): art. 145 c.3, stessi importi del c.2.';
  ['vic-generico','vic-alim','vic-noscia'].forEach(id => {
    const v = VOCI.find(x => x.id === id); if (!v) return;
    correggi(id, { stato:'ok', fonte:F, proventi:PROV,
      misure:'Immediata chiusura o cessazione dell\'attività, disposta dal Comune previa contestazione (art. 145 c.2).',
      note:(v.note||'').replace(/ ?SCIA presente ma senza [^.]*\.[^.]*\./,'') + NOTA_SETT });
  });
  correggi('vic-consumo', { stato:'ok', violata:'ART. 37 C.4 L.R. 7/2020 – ARTT. 89-91 L.R. 7/2020', fonte:F+' Art. 37 c.4: consumo immediato con locali e arredi dell\'azienda, escluso il servizio assistito (come l\'art. 3 c.1 lett. f-bis D.L. 223/2006).',
    note:'Nel verbale descrivi cosa faceva il personale (ordinazioni al tavolo, servizio, apparecchiatura): è la prova del servizio assistito. Proventi e rapporto al Comune (art. 149 c.1).' });
  correggi('sab-noscia', { stato:'ok', fonte:F });
})();
VOCI.push(
{ id:'vic-settore', sez:'comm', verbale:'VV', stato:'ok', rev:REVISIONE,
  titolo:'Vendita di merce di un settore non dichiarato nella SCIA',
  descr:'La SCIA di vicinato vale per i settori dichiarati. Chi ha la SCIA non alimentare e vende alimenti (o il contrario) amplia il settore senza titolo. Si contesta con gli stessi importi dell\'attività senza SCIA.',
  violata:'ART. 26 C.2 E C.3 LETT. C L.R. 7/2020', sanzionatoria:'ART. 145 C.3 L.R. 7/2020',
  edittale:'€ 2.500 – € 15.000', pmr:'€ 5.000 — doppio del minimo',
  proventi:'Comune di Napoli (art. 145 c.1 L.R. 7/2020). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
  misure:'Cessazione della vendita della merce del settore non dichiarato.',
  atti:['Verbale VV','Relazione al SUAP'],
  verifiche:['Settori dichiarati nella SCIA (alimentare / non alimentare)','Merce effettivamente in vendita: tipo e quantità','Se vende alimenti: notifica sanitaria e requisiti professionali'],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', TITOLARE DI SCIA DI VICINATO PER IL SETTORE ___, EFFETTUAVA VENDITA AL DETTAGLIO DI ___, APPARTENENTI AL SETTORE ___ NON DICHIARATO, SENZA IL PRESCRITTO TITOLO ABILITATIVO.',
  note:'Art. 145 c.3: l\'ampliamento merceologico o il trasferimento di sede senza titolo sono puniti con le sanzioni del c.2.',
  fonte:'L.R. Campania 7/2020, testo vigente (Regione Campania, agg. L.R. 20/2025), artt. 26 e 145, letto il 20/12/2026.' },
{ id:'vic-requisiti', sez:'comm', sez2:['somm'], verbale:'VV', stato:'ok', rev:REVISIONE,
  titolo:'Vendita di alimenti senza requisiti professionali',
  descr:'Per vendere alimenti al dettaglio, e per la somministrazione, il titolare o un preposto deve avere un requisito professionale (corso, esperienza o titolo di studio). Senza, si contesta come l\'attività senza titolo.',
  violata:'ART. 7 C.2 L.R. 7/2020 (ART. 71 CC.6 E 6-BIS D.LGS. 59/2010)', sanzionatoria:'ART. 145 C.2 L.R. 7/2020 (SOMMINISTRAZIONE: ART. 149 C.2)',
  edittale:'€ 2.500 – € 15.000', pmr:'€ 5.000 — doppio del minimo',
  proventi:'Comune di Napoli (artt. 145 c.1 e 149 c.1 L.R. 7/2020). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
  misure:'Immediata chiusura o cessazione dell\'attività, previa contestazione (art. 145 c.2; per la somministrazione art. 149 c.4).',
  atti:['Verbale VV','Relazione al SUAP'],
  verifiche:['Chi possiede il requisito professionale dichiarato nella SCIA (titolare o preposto)','Il preposto è presente e lavora davvero nell\'esercizio','Subingresso per morte: 12 mesi per acquisire i requisiti, con preposto (art. 26 c.4)'],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', EFFETTUAVA VENDITA AL DETTAGLIO DI PRODOTTI ALIMENTARI (___) IN ASSENZA DEI REQUISITI PROFESSIONALI PRESCRITTI, NON ESSENDO IL TITOLARE NE\' ALTRO PREPOSTO IN POSSESSO DI ___.',
  note:'Il requisito si riscontra sulla SCIA e con il SUAP: prima di contestare verifica chi è stato indicato come preposto.',
  fonte:'L.R. Campania 7/2020, testo vigente, artt. 7, 26, 145 e 149, letto il 20/12/2026.' },
{ id:'vic-prezzi', sez:'comm', verbale:'VV', stato:'ok', rev:REVISIONE,
  titolo:'Prezzi non esposti sulla merce in vetrina o sui banchi',
  descr:'La merce esposta in vetrina, all\'ingresso o sui banchi deve avere il prezzo chiaro e leggibile (cartellino o altro mezzo). Si contesta quando i prodotti esposti sono senza prezzo.',
  violata:'ART. 38 C.1 L.R. 7/2020', sanzionatoria:'ART. 145 C.5 L.R. 7/2020',
  edittale:'€ 500 – € 3.000', pmr:'€ 1.000 — doppio del minimo (uguale a un terzo del massimo)',
  proventi:'Comune di Napoli (art. 145 c.1 L.R. 7/2020). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
  misure:'Nessuna misura accessoria prevista.',
  atti:['Verbale VV'],
  verifiche:['Prodotti esposti in vetrina, all\'ingresso o sui banchi senza prezzo','Esclusi: prezzo già stampato sul prodotto (c.3); arte, antiquariato e gioielli con cartellino visibile solo all\'interno (c.2); catalogo per esigenze di ordine pubblico (c.3bis)','Prodotti identici dello stesso prezzo: basta un cartellino'],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', ESPONEVA PER LA VENDITA ___ (N. ___ PRODOTTI) NELLA VETRINA ESTERNA / SUI BANCHI DI VENDITA SENZA L\'INDICAZIONE, CHIARA E BEN LEGGIBILE, DEL PREZZO DI VENDITA AL PUBBLICO.',
  note:'Restano salve le sanzioni del Codice del consumo (D.Lgs. 206/2005), ad esempio per il prezzo per unità di misura.',
  fonte:'L.R. Campania 7/2020, testo vigente, artt. 38 e 145 c.5, letto il 20/12/2026.' },
{ id:'vic-orari', sez:'comm', verbale:'VV', stato:'ok', rev:REVISIONE,
  titolo:'Cartello dell\'orario non esposto',
  descr:'Gli orari sono liberi, ma l\'esercente deve far conoscere l\'orario di apertura e chiusura con un cartello leggibile anche a negozio chiuso. Si contesta quando il cartello manca.',
  violata:'ART. 39 C.2 L.R. 7/2020', sanzionatoria:'ART. 145 C.5 L.R. 7/2020',
  edittale:'€ 500 – € 3.000', pmr:'€ 1.000 — doppio del minimo (uguale a un terzo del massimo)',
  proventi:'Comune di Napoli (art. 145 c.1 L.R. 7/2020). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
  misure:'Nessuna misura accessoria prevista.',
  atti:['Verbale VV'],
  verifiche:['Cartello o altro mezzo con l\'orario effettivo di apertura e chiusura','Consultabile anche quando il negozio è chiuso','Orario effettivo rispetto a quello esposto','Ordinanze sindacali sugli orari (vedi Movida e ordinanze)'],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', NON RENDEVA NOTO AL PUBBLICO L\'ORARIO DI EFFETTIVA APERTURA E CHIUSURA DELL\'ESERCIZIO, NON ESSENDO ESPOSTO ALCUN CARTELLO O ALTRO MEZZO DI INFORMAZIONE CONSULTABILE ANCHE NELL\'ORARIO DI CHIUSURA.',
  note:'Vale per gli esercizi di vendita al dettaglio. Per bar e ristoranti la cartellonistica obbligatoria è nell\'art. 149 c.2bis (vedi Somministrazione).',
  fonte:'L.R. Campania 7/2020, testo vigente, artt. 39 e 145 c.5, letto il 20/12/2026.' },
{ id:'vic-saldi', sez:'comm', verbale:'VV', stato:'ok', rev:REVISIONE,
  titolo:'Saldi e vendite promozionali irregolari',
  descr:'Nei saldi e nelle vendite straordinarie la merce scontata va separata e il cartellino deve indicare prezzo prima, prezzo nuovo e sconto in percentuale; nei saldi anche il prezzo più basso degli ultimi 30 giorni. I saldi si fanno solo nelle date della Regione.',
  violata:'ARTT. 40 C.2 E 43 CC.2BIS-3 L.R. 7/2020', sanzionatoria:'ART. 145 C.6 L.R. 7/2020',
  edittale:'€ 500 – € 3.000', pmr:'€ 1.000 — doppio del minimo (uguale a un terzo del massimo)',
  proventi:'Comune di Napoli (art. 145 c.1 L.R. 7/2020). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
  misure:'Nessuna misura accessoria prevista.',
  atti:['Verbale VV'],
  verifiche:['Merce in saldo separata da quella a prezzo pieno (art. 40 c.2)','Cartellino: prezzo prima, prezzo nuovo e sconto in percentuale; nei saldi anche il prezzo più basso degli ultimi 30 giorni (art. 43 c.2bis)','Date dei saldi fissate dalla Giunta regionale, durata massima 60 giorni (art. 43 c.3)','Sottocosto: comunicazione al Comune almeno 10 giorni prima, massimo 3 volte l\'anno (art. 41 c.3)'],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', EFFETTUAVA VENDITA DI FINE STAGIONE / PROMOZIONALE DI ___ ESPONENDO I PRODOTTI SENZA L\'INDICAZIONE DEL PREZZO PRATICATO PRIMA DELLA VENDITA E DELLO SCONTO IN PERCENTUALE (___).',
  note:'Per i saldi fuori periodo serve la delibera regionale dell\'anno con le date: indicane gli estremi nel verbale. Restano salve le sanzioni del Codice del consumo.',
  fonte:'L.R. Campania 7/2020, testo vigente, artt. 40-43 e 145 c.6, letto il 20/12/2026.' },
{ id:'somm-cartelli', sez:'somm', verbale:'VV', stato:'ver', rev:REVISIONE,
  titolo:'Cartellonistica obbligatoria non esposta (somministrazione)',
  descr:'Bar e ristoranti devono esporre i cartelli obbligatori per la categoria. Se mancano si paga la misura ridotta fissa di € 308.',
  violata:'ART. 149 C.2BIS L.R. 7/2020 (CARTELLO ___)', sanzionatoria:'ART. 149 C.2BIS L.R. 7/2020',
  edittale:'€ 154 – € 1.032', pmr:'€ 308 — fissata dalla norma',
  proventi:'Comune di Napoli (art. 149 c.1 L.R. 7/2020). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
  misure:'Salvo sanzioni accessorie ove previste.',
  atti:['Verbale VV'],
  verifiche:['Quale cartello manca e quale norma lo prevede (da indicare nel verbale)','Listino prezzi esposto','Cartelli richiesti da altre norme (es. alcol e minori, convivenza): hanno sanzioni proprie, vedi le loro schede'],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', NELL\'ESERCIZIO DELL\'ATTIVITA\' DI SOMMINISTRAZIONE NON ESPONEVA LA CARTELLONISTICA OBBLIGATORIA PREVISTA PER LA CATEGORIA, IN PARTICOLARE ___.',
  note:'La norma dice "cartellonistica obbligatoria prevista per la categoria" senza elencarla: prima di contestare individua la disposizione che impone il cartello mancante.',
  fonte:'L.R. Campania 7/2020, testo vigente, art. 149 c.2bis, letto il 20/12/2026.' }
);

/* ── Seconda verifica con agenti (20/12/2026 sera) ──
   Rilievi: /mnt/project-files/prontuario/revisione/rilievi-2026-12-20-sera.md */
(function(){
  const NRM = ' (Normattiva, testo vigente, letto il 20/12/2026)';
  const AUT = 'Da verificare: nessuna norma indica l\'autorità. Per l\'art. 17 L. 689/1981 (materia statale) sarebbe la Prefettura di Napoli: è un\'interpretazione, riscontrala prima di scriverla nel verbale.';
  const P = (id, patch) => correggi(id, patch);
  const v = id => VOCI.find(x => x.id === id);

  /* Alcol, minori, notifica sanitaria, 659 c.p. */
  P('min16', { stato:'ok', fonte:'Art. 689 c.p.'+NRM, misure:(v('min16').misure||'')+' Se dal fatto deriva l\'ubriachezza, la pena è aumentata (art. 689 c.4 c.p.).' });
  P('min18', { stato:'ver', violata:'ART. 14-TER CC.1-2 L. 125/2001', sanzionatoria:'ART. 14-TER C.2 L. 125/2001',
    misure:'Fatto commesso più di una volta: € 500 – € 2.000 (misura ridotta € 666,67) con sospensione dell\'attività da 15 giorni a 3 mesi (art. 14-ter c.2, secondo periodo).',
    proventi:AUT, note:'Norma e importi riscontrati. Resta da verificare solo l\'autorità competente. Vale anche per l\'asporto ai minori di qualunque età (nota Min. Interno 557/PAS/U/001628 del 30/01/2013).', fonte:'Art. 14-ter L. 125/2001'+NRM });
  P('alc-distr', { stato:'ver', violata:'ART. 14-BIS C.2, SECONDO PERIODO, L. 125/2001', sanzionatoria:'ART. 14-BIS C.2, SECONDO PERIODO, L. 125/2001',
    misure:'Confisca obbligatoria di merce e attrezzature (art. 14-bis c.2, ultimo periodo): sequestro cautelare (art. 13 L. 689/1981).', proventi:AUT, fonte:'Art. 14-bis L. 125/2001'+NRM });
  P('alc-areepub', { stato:'ver', sanzionatoria:'ART. 14-BIS C.2, PRIMO PERIODO, L. 125/2001', proventi:AUT,
    note:'Esclusi fiere, sagre, mercati o altre riunioni straordinarie di persone e manifestazioni di promozione di prodotti tipici locali, purché previamente autorizzate (art. 14-bis c.2). La deroga di San Silvestro e Ferragosto (art. 6 c.2-ter D.L. 117/2007) riguarda solo il D.L. 117/2007, non questo divieto.',
    atti:['Verbale VV','Verbale di sequestro'], fonte:'Art. 14-bis L. 125/2001'+NRM });
  P('alc-asporto24', { stato:'ver', proventi:AUT,
    misure:'Due violazioni contestate nel biennio: sospensione della licenza o autorizzazione, o dell\'attività, da 7 a 30 giorni (art. 6 c.3 D.L. 117/2007).',
    note:'La norma statale riguarda gli esercizi di vicinato. L\'estensione a medie e grandi strutture viene solo dall\'art. 13 c.2 Reg. P.U.: applicare € 5.000 – € 20.000 a un supermercato su base regolamentare è dubbio (art. 1 L. 689/1981). Salvo diversa disposizione del Questore. Non si applica la notte del 31/12 e il 15-16/8 (art. 6 c.2-ter).',
    fonte:'Art. 6 D.L. 117/2007'+NRM+'; Reg. P.U. art. 13.' });
  P('alc-somm36', { stato:'ver', proventi:AUT,
    note:'Non si applica la notte tra il 31 dicembre e il 1° gennaio e tra il 15 e il 16 agosto (art. 6 c.2-ter D.L. 117/2007; art. 13 c.5 Reg. P.U.). Salvo diversa disposizione del Questore.',
    fonte:'Art. 6 D.L. 117/2007'+NRM+'; Reg. P.U. art. 13.' });
  P('cp-659', { stato:'ok', edittale:'C.1: arresto fino a 3 mesi o ammenda fino a € 309. C.2: ammenda da € 103 a € 516.',
    note:'Dal 30/12/2022 il c.1 è procedibile a querela della persona offesa, salvo che riguardi spettacoli, ritrovi o trattenimenti pubblici o persone incapaci per età o infermità (art. 659 c.3 c.p.): acquisisci la querela dei residenti. Il c.2 resta procedibile d\'ufficio. Il superamento dei soli limiti acustici è illecito amministrativo (art. 10 L. 447/1995): vedi le altre voci della sezione.',
    fonte:'Art. 659 c.p.'+NRM+'; importi convertiti: lire × 40 (L. 603/1961) × 5 (art. 113 L. 689/1981).' });
  P('notifica-san', { stato:'ver', violata:'ART. 6 PAR. 2 REG. CE 852/2004 – ART. 6 C.2 D.LGS. 27/2021',
    note:'Sanzione vigente: art. 6 c.3, primo periodo, D.Lgs. 193/2007. Il D.Lgs. 27/2021 (art. 6 c.2) ribadisce l\'obbligo di notifica ma non prevede sanzioni proprie. Stessa sanzione se l\'attività prosegue con registrazione sospesa o revocata. Variazioni non comunicate di uno stabilimento già registrato: € 500 – € 3.000, misura ridotta € 1.000. Cambio di gestore: nuova notifica o aggiornamento? Da chiarire con l\'ASL. Vale sia per il commercio alimentare sia per la somministrazione.',
    proventi:'Da verificare: autorità competente in materia di igiene degli alimenti (art. 2 D.Lgs. 193/2007: Ministero, Regioni, ASL). Per la Campania non è stata trovata una fonte ufficiale (ASL NA1 o Regione).',
    fonte:'Art. 6 c.3 D.Lgs. 193/2007 e art. 6 D.Lgs. 27/2021'+NRM+'; art. 6 par. 2 Reg. CE 852/2004 (EUR-Lex).' });

  /* Acustica e ordinanze */
  const L447 = 'Autorità: Comune di Napoli. Proventi: bilancio dello Stato, 70% riassegnato ai Comuni (art. 10 c.4 L. 447/1995). Scritti difensivi entro 30 gg (art. 18 L. 689/1981).';
  ['acu-a','acu-b','acu-c','acu-d'].forEach(id => P(id, { stato:'ok', fonte:'L. 447/1995 artt. 8 e 10 (testo dal 19/04/2017, D.Lgs. 42/2017); D.P.R. 227/2011 art. 4'+NRM }));
  ['os872-asporto','os872-chiusura'].forEach(id => P(id, { stato:'ok', proventi:L447 }));
  ['os25-asporto','os25-chiusura'].forEach(id => P(id, { stato:'ok', violata:'ART. 50 C.7 D.LGS. 267/2000 – O.S. N. 25 DEL 13/10/2026', sanzionatoria:'ART. 7-BIS C.1-BIS D.LGS. 267/2000 (SALVO ART. 650 C.P.)' }));
  P('os25-chiusura', { note:'Questa ordinanza non prevedeva tolleranza: riordino e pulizia andavano finiti entro l\'orario di chiusura.' });
  ['os-dic-chiusura','os-dic-asporto'].forEach(id => P(id, { stato:'ver',
    violata:'ART. 50 C.7 D.LGS. 267/2000 – O.S. N. 27 DEL 20/11/2026',
    sanzionatoria:'ART. 7-BIS C.1-BIS D.LGS. 267/2000 (SALVO ART. 650 C.P.)',
    note:'Numero, data, orari e tolleranza confermati dalle premesse della O.S. 32/2026. Aree e sanzione (da 25 a 500 euro) dal comunicato del Comune del 20/11/2026: il testo della O.S. 27 non è stato letto. Dal 22/12/2026 vale la O.S. 32/2026.', rev:REV_OS32 }));
  { const x = v('os-dic-chiusura'); if (x) x.verifiche = x.verifiche.filter(s => !/13 cc\.11-12/.test(s)).concat(['Base giuridica sul dispositivo: atteso art. 50 c.7 TUEL (come la O.S. 32/2026)']); }

  /* Strutture ricettive */
  const L5 = 'L.R. Campania 5/2001, testo vigente (Regione Campania, agg. L.R. 11/2023), letto il 20/12/2026.';
  const L17 = 'L.R. Campania 17/2001, testo vigente (Regione Campania), letto il 20/12/2026.';
  const REC = 'Recidiva: sanzione raddoppiata; dopo la terza recidiva nello stesso anno solare, sospensione da 3 a 6 mesi (art. 15 c.8 L.R. 17/2001).';
  P('ric-bb-noscia', { stato:'ok', violata:'ART. 10 C.1 L.R. 5/2001 (ESERCIZIO DI B&B SENZA SCIA)',
    proventi:'Comune di Napoli (art. 11 c.2 L.R. 5/2001). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
    misure:'Il Comune può interdire o, previa diffida, sospendere l\'attività (art. 4 cc.1-2 L.R. 5/2001).', fonte:L5 });
  P('ric-bb-residenza', { stato:'ok', fonte:L5 });
  P('ric-l17-noscia', { stato:'ok', misure:REC+' Ordine di cessazione dell\'attività senza titolo: relazione al SUAP (l\'art. 15 non prevede interdizione).',
    note:'Per queste strutture vale l\'art. 15 c.1 L.R. 17/2001: l\'art. 13-ter c.10 D.L. 145/2023 esclude il c.9 «se lo stesso fatto è sanzionato dalla normativa regionale».',
    verifiche:['Tipologia effettiva (servizi offerti, numero di camere)','Affittacamere oltre 6 camere o 12 posti letto (art. 2 c.1 L.R. 17/2001): attività alberghiera, possibile art. 44 D.P.R. 380/2001'], fonte:L17 });
  P('ric-loc-impresa', { stato:'ok', note:v('ric-loc-impresa').note+' Dal 01/01/2027 il c.595 L. 178/2020 è abrogato dal D.Lgs. 117/2026 (Testo unico imposte sui redditi): la stessa presunzione è nell\'art. 207 c.4 D.Lgs. 117/2026; per i fatti dal 2027 cita «art. 13-ter c.8 D.L. 145/2023 e art. 207 c.4 D.Lgs. 117/2026». Se l\'unità è in realtà una casa vacanze imprenditoriale (art. 3 c.4 lett. a L.R. 17/2001), si applica l\'art. 15 c.1 L.R. 17/2001 e non il c.9 (art. 13-ter c.10).',
    fonte:'Art. 13-ter D.L. 145/2023; c.595 L. 178/2020 (mod. L. 199/2025); art. 207 D.Lgs. 117/2026'+NRM });
  P('ric-loc-comunic', { stato:'ok', violata:'ART. 13 C.5-QUATER LETT. A) L.R. 16/2019 (AGGIUNTO DA L.R. 11/2023)', fonte:'L.R. Campania 16/2019, testo vigente (Regione Campania, agg. L.R. 6/2024), letto il 20/12/2026.' });
  P('ric-alloggiati', { stato:'ok', violata:'ART. 109 C.3 R.D. 773/1931 (TULPS)', sanzionatoria:'ART. 17 C.1 R.D. 773/1931 (TULPS)',
    note:'Termine vigente: 24 ore dall\'arrivo (art. 109 c.3). La regola delle 6 ore per soggiorni fino a 24 ore (art. 5 D.L. 53/2019) non è ancora in vigore: manca il decreto attuativo. Obbligo esteso ai locatori con contratti sotto 30 giorni (art. 19-bis D.L. 113/2018), richiamato dall\'art. 13-ter c.6 D.L. 145/2023.', fonte:'TULPS artt. 17 e 109'+NRM });
  P('ric-legionella', { stato:'ok', violata:'PUNTO 1 ORD. SINDACALE N. 224 DEL 06/02/2007 (ART. 50 D.LGS. 267/2000)', sanzionatoria:'PUNTO 5 ORD. SINDACALE N. 224 DEL 06/02/2007',
    misure:'Dopo la sanzione, specifica ordinanza con i tempi di adeguamento (punto 5); se l\'inottemperanza si ripete, sospensione dell\'attività fino all\'adeguamento (punto 6).',
    verifiche:['Responsabile della valutazione del rischio nominato','Registro dei controlli e delle manutenzioni degli impianti idrici e di condizionamento (punto 1)'],
    note:'Il massimo di € 900 supera il limite dell\'art. 7-bis TUEL (€ 500): la sanzione è contestabile. La vigilanza sui registri è affidata dall\'ordinanza all\'ASL NA1 (punto 4). Ordinanza emessa «nelle more del nuovo Regolamento d\'igiene»: la revoca non risulta. Destinatari: «strutture turistico-ricettive»; dubbia l\'applicazione alle locazioni brevi.',
    fonte:'Ordinanza sindacale n. 224 del 06/02/2007 (archivio del Comune di Napoli), letta il 20/12/2026.' });
  P('ric-prezzi', { stato:'ok', violata:'B&B: ART. 6 C.1 L.R. 5/2001 – ALTRE: ART. 12 C.6 L.R. 17/2001', misure:REC.replace('Recidiva','Recidiva (strutture L.R. 17/2001)'), fonte:L5+' '+L17 });
  P('ric-prezzi-diversi', { stato:'ok', violata:'B&B: ART. 10 C.3 L.R. 5/2001 – ALTRE: ART. 12 CC.1 E 5 L.R. 17/2001', sanzionatoria:'B&B: ART. 10 C.3 L.R. 5/2001 – ALTRE: ART. 15 C.3 L.R. 17/2001',
    testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA SITA IN ___, APPLICAVA ALL\'OSPITE IL PREZZO DI EURO ___ PER ___, SUPERIORE A QUELLO ESPOSTO (B&B) / COMUNICATO (ALTRE STRUTTURE) DI EURO ___.',
    misure:REC.replace('Recidiva','Recidiva (strutture L.R. 17/2001)'),
    note:'Altre strutture: comunicazione delle tariffe non fatta nei termini, art. 12 c.1 e art. 15 c.4 L.R. 17/2001 (€ 300 – € 900, misura ridotta € 300).', fonte:L5+' '+L17 });
  P('ric-capacita', { stato:'ok', sanzionatoria:'B&B: ART. 10 C.4 L.R. 5/2001 – ALTRE: ART. 15 C.5 L.R. 17/2001', misure:REC.replace('Recidiva','Recidiva (strutture L.R. 17/2001)'),
    note:'B&B oltre 4 camere o 8 posti letto, affittacamere oltre 6 camere o 12 posti letto: perde la tipologia, valuta l\'attività senza titolo.', fonte:L5+' '+L17 });
  P('ric-tipologia', { stato:'ok', titolo:'Struttura pubblicizzata con servizi o tipologia diversi da quelli dichiarati',
    descr:'Chi gestisce una struttura ricettiva non può attribuirle, con annunci, insegne o stampati, servizi, attrezzature o una tipologia diversi da quelli dichiarati. Si contesta quando la pubblicità non corrisponde a quanto dichiarato.',
    testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA SITA IN ___, DICHIARATA COME ___, ATTRIBUIVA ALLA STESSA, MEDIANTE ___ (ANNUNCIO / INSEGNA / STAMPATI), SERVIZI / ATTREZZATURE / TIPOLOGIA ___ DIVERSI DA QUELLI DICHIARATI.',
    verifiche:['Annunci sui portali, insegna, stampati: cosa promettono','Servizi e tipologia dichiarati nella SCIA'], misure:REC, fonte:L17 });
  P('ric-istat', { stato:'ok', violata:'ART. 14 C.1 L.R. 17/2001 E ART. 13 C.5 L.R. 16/2019', misure:REC,
    note:'B&B: l\'obbligo è nell\'art. 9 c.2 L.R. 5/2001, senza sanzione nell\'art. 10. Piattaforma: Rilevatore Turistico Regionale (art. 13 c.5 L.R. 16/2019, comunicazione mensile con specifica giornaliera).', fonte:L17+' L.R. 16/2019, testo vigente.' });
  P('ric-soggiorno', { stato:'ok',
    note:'I cc.4 e 5 dell\'art. 9 sono stati abrogati dalla D.C.C. n. 12 del 04/08/2020 (art. 180 D.L. 34/2020): omessa o infedele dichiarazione, dal 100% al 200% dell\'importo dovuto; omesso o tardivo versamento, 30% di ciascun importo. Sono sanzioni tributarie dell\'ufficio tributi. Il testo coordinato 2019 pubblicato riporta ancora i cc.4-5. Tariffe dal 01/05/2026: D.G.C. n. 89 del 12/03/2026.',
    fonte:'Regolamento imposta di soggiorno (testo coordinato D.C.C. 13/2019) e pagina del Comune di Napoli sull\'imposta di soggiorno, letti il 20/12/2026.' });

  /* UNESCO, arte di strada, cartelli */
  const PIANO = 'Piano delle somministrazioni, testo coordinato del SUAP (Del. C.C. 79/2026), riscontrato sulla delibera, letto il 20/12/2026.';
  P('un-somm-noaut', { stato:'ok', violata:'ART. 4 C.1 PIANO (DEL. C.C. 79/2026) – ART. 91 C.3 L.R. 7/2020',
    proventi:'Comune di Napoli (art. 149 c.1 L.R. 7/2020). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
    misure:'Cessazione, chiusura e revoca disposte dal SUAP (art. 149 c.4 L.R. 7/2020); si applicano gli artt. 17-ter e 17-quater TULPS (art. 149 c.5).', fonte:PIANO });
  { const x = v('un-somm-noaut'); if (x) x.verifiche = x.verifiche.map(s => s.replace('esercizi annessi ad alberghi','esercizi annessi ad alberghi, solo per gli alloggiati')); }
  P('un-lab-noaut', { stato:'ok', sanzionatoria:'ART. 145 C.2 L.R. 7/2020 (APERTURA) / ART. 145 C.3 L.R. 7/2020 (TRASFERIMENTO O AMPLIAMENTO)',
    misure:'Chiusura o cessazione dell\'attività e revoca disposte dal Comune (SUAP) (art. 145 c.2 L.R. 7/2020).',
    proventi:'Comune di Napoli (art. 145 c.1 L.R. 7/2020). Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.',
    note:'Art. 145 c.2 per l\'apertura; c.3 per trasferimento e ampliamento (stessi importi).', fonte:PIANO+' L.R. 7/2020 art. 145, testo vigente.' });
  { const x = v('un-lab-noaut'); if (x) x.verifiche = x.verifiche.filter(s => !/art\. 4 c\.5/.test(s)); }
  P('un-subingresso', { stato:'ok', violata:'ART. 6 C.1 PIANO (DEL. C.C. 79/2026) – ART. 97 L.R. 7/2020', sanzionatoria:'ART. 149 C.2 L.R. 7/2020 (SOMMINISTRAZIONE) / ART. 145 C.2 L.R. 7/2020 (VICINATO E LABORATORIO)',
    note:'Contrasto tra fonti ufficiali: art. 6 c.1 del Piano (autorizzazione) e avviso SUAP del 23/07/2026 (SCIA), che richiama la prevalente normativa regionale: art. 97 cc.1-2 L.R. 7/2020, SCIA unica entro 90 giorni dall\'atto di trasferimento. Anche l\'Allegato tecnico operativo indica la SCIA se il subingresso non comporta modifiche sostanziali. Il verbale si fa solo per il subingresso senza alcun titolo (l\'art. 145 c.2 lo nomina espressamente).', fonte:PIANO });
  P('un-requisito', { stato:'ok', note:v('un-requisito').note+' Se il titolare non rispetta il divieto di prosecuzione disposto dal SUAP: art. 149 c.2 L.R. 7/2020 (€ 2.500 – € 15.000).', fonte:PIANO });
  P('un-distributori', { stato:'ok', misure:'Segnalazione al SUAP per divieto di prosecuzione e chiusura (art. 15 Piano).', fonte:PIANO });
  P('un-gregorio-portalba', { stato:'ok', misure:'Segnalazione al SUAP per divieto di prosecuzione e chiusura (art. 15 Piano).', fonte:PIANO });
  P('un-decoro', { stato:'ok', violata:'ART. 18 C.2 PIANO (DEL. C.C. 79/2026) – ART. 16 C.1 REG. POLIZIA E SICUREZZA URBANA',
    sanzionatoria:'ART. 16 C.4 REG. POLIZIA E SICUREZZA URBANA (DEL. C.C. 75/2022) – ART. 7-BIS D.LGS. 267/2000',
    edittale:'€ 500 (misura massima)', pmr:'€ 250 — 5/10 del massimo (art. 16 c.2 L. 689/1981)',
    testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\' (OPPURE: ENTRO UN\'ORA DALLA CHIUSURA), L\'AREA ESTERNA ANTISTANTE L\'ESERCIZIO (ENTRO 2 METRI) / IL SUOLO PUBBLICO OCCUPATO RISULTAVA NON PULITO, CON ___.',
    note:'Art. 16 Reg. P.U. (testo vigente coordinato): pulizia per un raggio di almeno 2 m sia durante l\'apertura sia subito dopo la chiusura; vale in tutta la città. L\'art. 18 c.2 del Piano vale in Zona A e B. Per i locali sfitti (art. 18 c.1, solo Zona A) resta l\'ipotesi del 7-bis (€ 25 – € 500, misura ridotta € 50) oppure la relazione.',
    fonte:PIANO+' Reg. polizia e sicurezza urbana, testo coordinato pubblicato dal Comune, art. 16.' });
  ['arte-orario','arte-luoghi','arte-distanze'].forEach(id => P(id, { stato:'ok', fonte:'Regolamento Arte di strada 2014 (elenco dei regolamenti vigenti del Comune), letto il 20/12/2026.' }));
  P('arte-acustica', { stato:'ok', violata:'ART. 7 C.4 REG. ARTE DI STRADA – ART. 12 CC.1, 3, 4 REG. POLIZIA E SICUREZZA URBANA',
    verifiche:v('arte-acustica').verifiche.concat(['Amplificatori o percussioni in strada: sempre vietati (art. 12 c.4 Reg. P.U., che si applica anche all\'arte di strada)']),
    note:'L\'art. 12 c.4 Reg. P.U. vigente vieta a chiunque amplificatori e percussioni in piazze e strade, anche agli artisti di strada (salvo aree specifiche che il Reg. Arte oggi non prevede): supera l\'art. 7 c.4 del Reg. Arte sui piccoli amplificatori. Per lo stesso fatto fai una sola contestazione (specialità, art. 9 L. 689/1981): il Reg. P.U. per amplificatori, percussioni e disturbo.',
    fonte:'Reg. Arte di strada 2014; Reg. polizia e sicurezza urbana, testo coordinato, art. 12; letti il 20/12/2026.' });
  P('somm-cartelli', { stato:'ok',
    violata:'ART. 98 C.1 / C.3 LETT. A-B L.R. 7/2020 (PREZZI, TARIFFA, MENU\' ESTERNO) / ART. 99 C.2 (ORARIO) / C.5 (TURNI) / C.6 (RIPOSO SETTIMANALE) – ART. 149 C.2BIS L.R. 7/2020',
    verifiche:['Prezzi dei prodotti in vendita da asporto (art. 98 c.1)','Tariffa dei prezzi di bevande e alimenti all\'interno; menù esposto o leggibile dall\'esterno (art. 98 c.3)','Orario esposto all\'interno e all\'esterno (art. 99 c.2)','Turni (art. 99 c.5) e giorno di riposo settimanale (art. 99 c.6)','Listino non consegnato al tavolo prima dell\'ordinazione: non è un cartello, art. 98 c.4 e 149 c.3 (€ 500 – € 3.000, misura ridotta € 1.000)'],
    note:'Altri cartelli con sanzione propria: divieto di fumo (art. 7 L. 584/1975, importi da riscontrare); tabelle alcolemiche ed etilometro per i locali aperti oltre le 24 (art. 6 c.2-quater D.L. 117/2007, € 300 – € 1.200, misura ridotta € 400); cartellonistica sulla convivenza e QR code (Reg. serena convivenza, art. 5, € 500 / € 250); allergeni e prodotti non preimballati (art. 19 e 23 D.Lgs. 231/2017, autorità ICQRF).',
    testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', NELL\'ESERCIZIO DELL\'ATTIVITA\' DI SOMMINISTRAZIONE NON ESPONEVA ___ (TARIFFA DEI PREZZI / MENU\' LEGGIBILE DALL\'ESTERNO / CARTELLO DELL\'ORARIO / TURNO / GIORNO DI RIPOSO), PRESCRITTO DALL\'ART. ___ L.R. 7/2020.',
    fonte:'L.R. Campania 7/2020, testo vigente, artt. 98, 99 e 149, letto il 20/12/2026.' });
})();
VOCI.push(
{ id:'alc-etilometro', sez:'alcol', sez2:['somm'], verbale:'VV', stato:'ver', rev:REVISIONE,
  titolo:'Locale aperto dopo le 24 senza etilometro o tabelle alcolemiche',
  descr:'I locali con licenza art. 86 TULPS aperti oltre le 24 devono avere un apparecchio per misurare il tasso alcolemico a disposizione dei clienti ed esporre le tabelle sugli effetti dell\'alcol. Si contesta quando mancano.',
  violata:'ART. 6 C.2-QUATER D.L. 117/2007', sanzionatoria:'ART. 6 C.3 D.L. 117/2007',
  edittale:'€ 300 – € 1.200', pmr:'€ 400 — un terzo del massimo',
  proventi:'Da verificare: nessuna norma indica l\'autorità. Per l\'art. 17 L. 689/1981 (materia statale) sarebbe la Prefettura di Napoli: è un\'interpretazione, riscontrala prima di scriverla nel verbale.',
  misure:'—', atti:['Verbale VV'],
  verifiche:['Licenza art. 86 TULPS e apertura oltre le 24','Apparecchio per la rilevazione del tasso alcolemico a disposizione dei clienti','Tabelle esposte all\'entrata, all\'interno e all\'uscita'],
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\' OLTRE LE ORE 24, NON AVEVA A DISPOSIZIONE DEI CLIENTI L\'APPARECCHIO PER LA RILEVAZIONE DEL TASSO ALCOLEMICO / NON ESPONEVA LE TABELLE PRESCRITTE.',
  note:'Segnalata dalla verifica del 20/12/2026 sul testo vigente dell\'art. 6 D.L. 117/2007: riscontra il testo del c.2-quater (luoghi di esposizione delle tabelle) prima di contestare.',
  fonte:'Art. 6 D.L. 117/2007 (Normattiva, testo vigente, letto il 20/12/2026).' }
);

/* ══ Reg. P.U. riletto sul testo coordinato vigente (20/12/2026 sera) ═══════════════
   Numerazione vigente: 14 schermi, 15 riparazioni, 16 pulizia, 17 vigilanza,
   18 sanzioni generali, 19 ripristino, 21 abrogazioni. Art. 12 c.4: amplificatori e
   percussioni vietati in strada a ogni ora; non c'è una regola "musica dalle 24". */
(function(){
  const RPU_TC = F_RPU;
  correggi('rpu-pulizia', { stato:'ok', fonte:RPU_TC,
    violata:'ART. 16 C.1 REG. P.U.', sanzionatoria:'ART. 16 C.4 REG. P.U. – ART. 7-BIS D.LGS. 267/2000 – ART. 16 C.2 L. 689/81',
    misure:'Sequestro amministrativo possibile (art. 18 c.1 Reg. P.U.). Il Sindaco può disporre la chiusura ex art. 3 c.16 L. 94/2009 anche per la mancata pulizia dello spazio antistante (art. 13 c.7): segnalazione.',
    note:'CORRETTO: sul testo coordinato vigente la pulizia è l\'art. 16 (la prima revisione aveva indicato l\'art. 17, che oggi è la vigilanza). Sanzione nella misura massima del 7-bis (€ 500), misura ridotta € 250 (c.4).' });
  correggi('rpu-conferimento', { stato:'ok', fonte:RPU_TC,
    violata:'ART. 16 C.2 REG. P.U.', sanzionatoria:'ART. 16 C.4 REG. P.U. – ART. 7-BIS D.LGS. 267/2000 – ART. 16 C.2 L. 689/81' });
  correggi('rpu-differenziata', { stato:'ok', fonte:RPU_TC,
    violata:'ART. 16 C.3 REG. P.U.', sanzionatoria:'ART. 16 C.4 REG. P.U. – ART. 7-BIS D.LGS. 267/2000 – ART. 16 C.2 L. 689/81' });
  correggi('rpu-riparazioni', { stato:'ok', fonte:RPU_TC,
    violata:'ART. 15 C.1 REG. P.U.', sanzionatoria:'ART. 15 C.2 REG. P.U. – ART. 7-BIS D.LGS. 267/2000 – ART. 16 C.2 L. 689/81' });
  correggi('rpu-schermi', { stato:'ok', fonte:RPU_TC,
    violata:'ART. 14 REG. P.U.', sanzionatoria:'ART. 18 C.1 REG. P.U. – ART. 7-BIS D.LGS. 267/2000 – ART. 16 C.1 L. 689/81' });
  correggi('rpu-generico', { fonte:RPU_TC,
    sanzionatoria:'ART. 18 C.1 REG. P.U. – ART. 7-BIS D.LGS. 267/2000 – ART. 16 C.1 L. 689/81',
    misure:'Sequestro amministrativo (artt. 13 e 20 L. 689/1981, art. 18 c.1); ordine di interrompere subito l\'attività abusiva e segnalazione per i provvedimenti inibitori (c.2); ripetizione in 12 mesi: possibile abuso del titolo (artt. 9-10 TULPS, c.3). Per alcolici a minori, alcol dopo le 3 e impatto acustico la recidiva porta a sospensione di 7 giorni, poi 30, poi revoca, disposte dall\'ufficio che ha rilasciato il titolo (cc.4-5). Ripristino dei luoghi (art. 19).',
    verifiche:['Controlla prima se l\'articolo ha una sanzione propria (misura massima)','Il vecchio Reg. di polizia urbana resta in vigore per quanto il nuovo non disciplina (art. 21)'],
    descr:'Per gli articoli del Reg. P.U. che non hanno una sanzione propria vale la sanzione generale dell\'art. 18. Si usa dopo aver controllato la mappa degli articoli.' });
  correggi('alc-vetro-consumo', { fonte:RPU_TC,
    sanzionatoria:'ART. 13 C.10 E ART. 18 C.1 REG. P.U. – ART. 7-BIS D.LGS. 267/2000' });
  correggi('alc-vetro-vendita', { misure:'Sequestro amministrativo (art. 18 c.1 Reg. P.U.).' });
  correggi('rpu-ord-notte', { stato:'ok', fonte:RPU_TC,
    verifiche:['Estremi e vigenza dell\'ordinanza (al massimo 30 giorni, rinnovabile: c.12)','Via compresa nell\'Allegato 1 e nelle zone dell\'ordinanza','Attività interessate: somministrazione in sede fissa e mobile, vicinato alimentare, artigiani alimentari, chioschi; esclusi i pubblici esercizi per il servizio ai tavoli (c.11)','Tolleranza di 30 minuti solo per ritirare le attrezzature e pulire; riapertura non prima delle 5 (c.11)','Seconda violazione in 12 mesi: misure dell\'art. 12 c.1 D.L. 14/2017, anche se ha pagato in misura ridotta (c.13)'] });
  correggi('rpu-quiete', { stato:'ok', fonte:RPU_TC,
    titolo:'Suoni udibili fuori dal locale, schiamazzi o musica a volume eccessivo',
    violata:'ART. 12 C.2 / C.3 REG. P.U.', sanzionatoria:'ART. 12 C.7 REG. P.U. – ART. 7-BIS D.LGS. 267/2000 – ART. 16 C.2 L. 689/81',
    misure:'Ripetizione in 12 mesi: possibile abuso del titolo (art. 18 c.3 Reg. P.U.). Se è violata la normativa sull\'impatto acustico: alla recidiva sospensione di 7 giorni, poi 30, poi revoca, disposte dall\'ufficio che ha rilasciato il titolo (art. 18 cc.4-5).',
    verifiche:['c.2: locali chiusi di somministrazione o intrattenimento (anche circoli) con suoni udibili fuori oltre i limiti della L. 447/1995 e del Piano di zonizzazione','c.3: schiamazzi o impianti musicali o televisivi a volume eccessivo che disturbano il riposo','Amplificatori o percussioni in piazze e strade: c.4, vietati a ogni ora (vedi Arte di strada)'],
    descr:'I suoni dei locali chiusi non devono sentirsi fuori oltre i limiti acustici e sono vietati schiamazzi e musica a volume eccessivo. Si contesta all\'esercente quando la musica o il rumore disturbano fuori dal locale.',
    note:'CORRETTO: il testo coordinato vigente non contiene una regola "niente musica verso l\'esterno dalle 24". Limitatori di livello: art. 4 Reg. serena convivenza (Del. C.C. 54/2022), solo dove la vigilanza ha accertato il superamento delle soglie.' });
  correggi('arte-amplificatori', { stato:'ok', fonte:RPU_TC,
    titolo:'Amplificatori o percussioni in strada (a ogni ora)',
    sanzionatoria:'ART. 12 C.7 REG. P.U. – ART. 7-BIS D.LGS. 267/2000 – ART. 16 C.2 L. 689/81',
    verifiche:['Strumento di amplificazione, comunque alimentato, o di percussione in piazza, strada o spazio pubblico','Il divieto vale a ogni ora e per chiunque, anche per gli artisti di strada','Escluse solo le attività di spettacolo o le manifestazioni temporanee autorizzate'],
    descr:'In piazze e strade sono vietati amplificatori e percussioni a ogni ora, anche per gli artisti di strada. Si contesta a chi li usa.',
    note:'CORRETTO DI NUOVO: sul testo coordinato vigente l\'art. 12 c.4 non ha un orario (la prima revisione indicava «dalle 23»; il prontuario Bellini era giusto). Il Reg. Arte di strada potrebbe indicare aree dove sono consentiti, ma oggi non ne prevede. Per lo stesso fatto una sola contestazione (specialità, art. 9 L. 689/1981).' });
  /* riferimenti sparsi con i numeri vecchi */
  const sost = [
    [/art\. 17 Reg\. P\.U\./g, 'art. 16 Reg. P.U.'],
    [/art\. 19 Reg\. P\.U\./g, 'art. 18 Reg. P.U.'],
    [/Dalle 24:00 la musica verso l'esterno è vietata anche dall'art\. 12 c\.4 Reg\. P\.U\.: valuta la norma speciale\./g,
     'Suoni udibili all\'esterno oltre i limiti: c\'è anche l\'art. 12 cc.2-3 Reg. P.U. (€ 500 / € 250); valuta la norma speciale (art. 9 L. 689/1981).']
  ];
  VOCI.forEach(v => ['note','misure'].forEach(k => {
    if (typeof v[k] !== 'string') return;
    let t = v[k]; sost.forEach(([re, r]) => { t = t.replace(re, r); });
    if (t !== v[k]) { v[k] = t; v.rev = REVISIONE; }
  }));
})();

VOCI.forEach(v => { if (/^os(32|-dic)-/.test(v.id)) v.rev = REV_OS32; });
