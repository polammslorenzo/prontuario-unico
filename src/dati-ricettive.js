/* ══════════════════════════════════════════════════════════════════════
   STRUTTURE RICETTIVE EXTRALBERGHIERE + DESCRIZIONI DELLE SCHEDE
   Dal "Prontuario — Strutture Ricettive Extralberghiere" dell'U.O.
   (scaricato il 20/12/2026), armonizzato col formato comune.
   ══════════════════════════════════════════════════════════════════════ */

/* nuova sezione, dopo "Somministrazione" */
SEZIONI.splice(SEZIONI.findIndex(s=>s.id==='somm')+1, 0,
  { id:'ric', titolo:'Strutture ricettive extralberghiere', icona:'🛏️',
    desc:'B&B, case vacanze, affittacamere, locazioni brevi, ostelli e case religiose: SCIA, CIN, sicurezza, alloggiati, imposta di soggiorno.' });
SEZIONI.forEach((s,i)=>{ s.n = i+1; });

const F_RIC = 'Prontuario Strutture Ricettive dell\'U.O. (dicembre 2026)';
const F_CIN = 'Art. 13-ter D.L. 145/2023 (L. 191/2023) commi 6-11, testo riletto il 20/12/2026';
const P_RIC = 'Comune di Napoli. Scritti difensivi al Comune entro 30 gg (art. 18 L. 689/1981); indirizzo e PEC dal retro del modulo VV.';
const P_CIN = 'Comune di Napoli: controlli e sanzioni alla polizia locale, proventi al Comune (art. 13-ter c.11 D.L. 145/2023). Scritti difensivi al Comune entro 30 gg.';

/* Requisiti per tipologia (box della sezione) */
const RIC_TIPI = [
  { t:'Bed & Breakfast', n:'L.R. Campania 5/2001 mod. L.R. 11/2023',
    r:['Nucleo familiare in parte della propria abitazione; titolare residente o domiciliato. Non ammessa la gestione societaria','Max 4 camere e 8 posti letto; camere 9 / 12 / 18 / 24 mq (da 1 a 4 letti)','Soggiorno o cucina di almeno 14 mq; camera riservata al titolare','Prima colazione obbligatoria (prodotti preparati: notifica sanitaria Reg. CE 852/2004)','Sospensione max 6 mesi, poi l\'attività si intende cessata','Categoria catastale A/2, A/3, A/4'] },
  { t:'Casa vacanze', n:'L.R. 17/2001 art. 3 mod. L.R. 16/2014',
    r:['Immobili locati ai turisti senza servizi alberghieri; permanenza max 90 giorni','Forma non imprenditoriale: solo il proprietario, max 3 unità in regione; oltre o con gestione di terzi: Registro Imprese','Monolocale 28 mq (1 p.l.) o 38 mq (2 p.l.); camere 8 / 16 / 24 / 32 mq','Obbligatorio il recapito di un referente per gli ospiti'] },
  { t:'Affittacamere', n:'L.R. 17/2001',
    r:['Max 6 camere e 12 posti letto, in max 2 appartamenti dello stesso stabile','Camere 9 / 14 / 22 / 30 mq; 1 bagno ogni 6 posti letto','Ricevimento almeno 12 ore su 24, notturno su chiamata, allarme nei bagni','Oltre 6 camere: è attività alberghiera, possibile reato edilizio (art. 44 D.P.R. 380/2001)'] },
  { t:'Locazioni brevi', n:'Art. 4 D.L. 50/2017; L.R. 16/2019 art. 13 mod. L.R. 11/2023',
    r:['Contratti fino a 30 giorni tra persone fisiche, fuori dall\'impresa','Ammessi solo biancheria e pulizia; niente colazione né somministrazione','Comunicazione al SUAP (non SCIA), senza diritti','Dal 3° immobile presunzione di impresa: serve la SCIA (art. 13-ter c.8 D.L. 145/2023, come modificato dalla legge di bilancio 2026)'] },
  { t:'Ostello e casa per ferie', n:'L.R. 17/2001 All. D',
    r:['Ostello: soggiorno max 7 giorni; casa per ferie: enti senza scopo di lucro','Casa per ferie: max 4 posti per camera, 8 mq + 6 mq per letto (14 mq per due)','1 WC e 1 doccia ogni 6 p.l.; spazi comuni 25 mq per i primi 10 p.l. + 0,5 mq per ogni altro'] },
  { t:'Casa religiosa di ospitalità', n:'L.R. 17/2001 All. D',
    r:['Enti ecclesiastici riconosciuti (L. 222/1985), ospitalità a pagamento','Accesso indipendente; camere 6 mq (1 letto) e 12 mq (2 letti)','Registro Imprese solo se l\'attività è esclusiva o principale'] }
];

VOCI.push(

/* ── titolo abilitativo ── */
{ id:'ric-bb-noscia', sez:'ric', verbale:'VV',
  titolo:'B&B aperto senza SCIA',
  descr:'Chi offre alloggio a pagamento in parte della propria abitazione come Bed & Breakfast deve prima presentare la SCIA al SUAP. Si contesta quando la struttura è operativa (ospiti presenti, annunci, prenotazioni) e non c\'è nessuna SCIA protocollata.',
  violata:'ART. 10 C.1 L.R. 5/2001', sanzionatoria:'ART. 10 C.10 L.R. 5/2001',
  edittale:'€ 1.550 – € 4.130', pmr:'€ 1.376,67 — un terzo del massimo',
  proventi:P_RIC, misure:'Il Comune può interdire la struttura.', atti:['Verbale VV','Relazione al SUAP'],
  verifiche:['SCIA al SUAP con ricevuta','Ospiti presenti, annunci sui portali, registro presenze','Titolare residente o domiciliato nell\'immobile'],
  testo:'ALL\'ATTO DEL CONTROLLO, NELL\'IMMOBILE SITO IN ___, ESERCITAVA ATTIVITA\' RICETTIVA DI BED & BREAKFAST, OFFRENDO ALLOGGIO A PAGAMENTO A N. ___ OSPITI PRESENTI, SENZA AVER PRESENTATO SCIA AL SUAP.',
  note:'Se manca anche il CIN, la sanzione del CIN si aggiunge.', stato:'uff', fonte:F_RIC },

{ id:'ric-bb-residenza', sez:'ric', verbale:'VV',
  titolo:'B&B: titolare non residente né domiciliato nella struttura',
  descr:'Il B&B è ammesso solo se il titolare vive nell\'abitazione in cui ospita. Si contesta quando dai documenti o dalle dichiarazioni risulta che il titolare abita altrove.',
  violata:'ART. 1 C.5 L.R. 5/2001 (MOD. L.R. 11/2023)', sanzionatoria:'ART. 10 L.R. 5/2001',
  edittale:'€ 1.550 – € 4.130', pmr:'€ 1.376,67 — un terzo del massimo',
  proventi:P_RIC, misure:'Relazione al SUAP per i provvedimenti sul titolo.', atti:['Verbale VV','Relazione al SUAP'],
  verifiche:['Residenza anagrafica del titolare','Camera riservata al titolare ed effettivamente usata'],
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELL\'ATTIVITA\' DI BED & BREAKFAST SITA IN ___, NON RISULTAVA RESIDENTE NE\' STABILMENTE DOMICILIATO NELLA STRUTTURA, RISIEDENDO IN ___.',
  note:'Comma della sanzionatoria da riscontrare sul testo coordinato.', stato:'ver', fonte:F_RIC },

{ id:'ric-l17-noscia', sez:'ric', verbale:'VV',
  titolo:'Casa vacanze, affittacamere, ostello, casa per ferie o casa religiosa senza SCIA',
  descr:'Le strutture extralberghiere della L.R. 17/2001 possono aprire solo con SCIA al SUAP. Si contesta quando la struttura ospita a pagamento senza titolo.',
  violata:'ART. 15 C.1 L.R. 17/2001 (MOD. L.R. 16/2014)', sanzionatoria:'ART. 15 C.1 L.R. 17/2001',
  edittale:'€ 2.000 – € 10.000', pmr:'€ 3.333,33 — un terzo del massimo',
  proventi:P_RIC, misure:'Il Comune può interdire la struttura.', atti:['Verbale VV','Relazione al SUAP'],
  verifiche:['Tipologia effettiva (servizi offerti, numero di camere)','Affittacamere oltre 6 camere: attività alberghiera, possibile art. 44 D.P.R. 380/2001'],
  testo:'ALL\'ATTO DEL CONTROLLO, NELL\'IMMOBILE SITO IN ___, ESERCITAVA ATTIVITA\' RICETTIVA EXTRALBERGHIERA DI ___ CON N. ___ CAMERE E N. ___ POSTI LETTO, SENZA AVER PRESENTATO SCIA AL SUAP.',
  note:'Armonizzato: il prontuario scriveva € 3.333; un terzo di € 10.000 è € 3.333,33. Per queste strutture vale la legge regionale e non la SCIA dell\'art. 13-ter c.8 (c.10: specialità della norma regionale).',
  stato:'uff', fonte:F_RIC },

{ id:'ric-loc-impresa', sez:'ric', verbale:'VV',
  titolo:'Locazione turistica in forma imprenditoriale (dal 3° immobile) senza SCIA',
  descr:'Chi dà in locazione breve tre o più immobili si presume imprenditore e deve presentare la SCIA al SUAP. Si contesta quando il locatore gestisce almeno tre unità con la sola comunicazione o senza titolo.',
  violata:'ART. 13-TER C.8 D.L. 145/2023', sanzionatoria:'ART. 13-TER C.9 D.L. 145/2023',
  edittale:'€ 2.000 – € 10.000', pmr:'€ 3.333,33 — un terzo del massimo',
  proventi:P_CIN, misure:'—', atti:['Verbale VV'],
  verifiche:['Numero di immobili gestiti (portali, CIN assegnati, comunicazioni al SUAP)','Contratti fino a 30 giorni'],
  testo:'ALL\'ATTO DEL CONTROLLO, LOCATORE DI N. ___ UNITA\' IMMOBILIARI DESTINATE A LOCAZIONE TURISTICA, TRA CUI QUELLA SITA IN ___, ESERCITAVA L\'ATTIVITA\' IN FORMA IMPRENDITORIALE SENZA AVER PRESENTATO SCIA AL SUAP.',
  note:'La soglia del 3° immobile viene dalla legge di bilancio 2026: riscontra il testo vigente alla data del fatto.',
  stato:'ver', fonte:F_CIN+'; soglia da '+F_RIC },

{ id:'ric-loc-comunic', sez:'ric', verbale:'VV',
  titolo:'Locazione breve senza comunicazione al SUAP',
  descr:'Anche chi affitta in forma non imprenditoriale deve comunicare al SUAP l\'immobile, le camere e i posti letto. Si contesta quando l\'immobile è locato ai turisti senza la comunicazione.',
  violata:'ART. 13 C.5-QUINQUIES L.R. 16/2019 (MOD. L.R. 11/2023)', sanzionatoria:'ART. 13 L.R. 16/2019',
  edittale:'€ 500 – € 2.000', pmr:'€ 666,67 — un terzo del massimo',
  proventi:P_RIC, misure:'—', atti:['Verbale VV'],
  verifiche:['Comunicazione al SUAP con dati catastali, camere e posti letto'],
  testo:'ALL\'ATTO DEL CONTROLLO, LOCATORE DELL\'UNITA\' IMMOBILIARE SITA IN ___, CONCESSA IN LOCAZIONE TURISTICA BREVE A N. ___ OSPITI PRESENTI, NON AVEVA EFFETTUATO LA PRESCRITTA COMUNICAZIONE AL SUAP.',
  note:'Armonizzato: il prontuario scriveva € 666; un terzo di € 2.000 è € 666,67.', stato:'uff', fonte:F_RIC },

/* ── CIN e sicurezza: tutte le strutture ── */
{ id:'ric-cin-privo', sez:'ric', verbale:'VV',
  titolo:'Struttura o immobile privo di CIN',
  descr:'Ogni struttura ricettiva e ogni immobile in locazione turistica deve avere il Codice Identificativo Nazionale rilasciato dal Ministero del Turismo. Si contesta al titolare o locatore che non l\'ha richiesto o non l\'ha ottenuto.',
  violata:'ART. 13-TER C.3 D.L. 145/2023', sanzionatoria:'ART. 13-TER C.9 D.L. 145/2023',
  edittale:'€ 800 – € 8.000', pmr:'€ 1.600 — doppio del minimo',
  proventi:P_CIN, misure:'—', atti:['Verbale VV'],
  verifiche:['Ricerca del CIN sulla banca dati nazionale (BDSR)','Vale per tutte le tipologie, B&B e locazioni brevi comprese'],
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE / LOCATORE DELLA STRUTTURA SITA IN ___, DESTINATA A ___, NON ERA IN POSSESSO DEL CODICE IDENTIFICATIVO NAZIONALE (CIN).',
  note:'Il comma del precetto (c.3) va riscontrato; la sanzione è del c.9.', stato:'ok', fonte:F_CIN },

{ id:'ric-cin-esposizione', sez:'ric', verbale:'VV',
  titolo:'CIN non esposto o non indicato negli annunci',
  descr:'Il CIN va esposto all\'esterno dello stabile e indicato in ogni annuncio. Si contesta quando la struttura ha il CIN ma non lo espone o non lo riporta negli annunci.',
  violata:'ART. 13-TER C.6 D.L. 145/2023', sanzionatoria:'ART. 13-TER C.9 D.L. 145/2023',
  edittale:'€ 500 – € 5.000 per ciascuna struttura', pmr:'€ 1.000 — doppio del minimo',
  proventi:P_CIN, misure:'Rimozione immediata dell\'annuncio irregolare.', atti:['Verbale VV'],
  verifiche:['Targa o cartello all\'esterno dello stabile','Annunci sui portali'],
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE / LOCATORE DELLA STRUTTURA SITA IN ___, IN POSSESSO DEL CIN N. ___, NON LO ESPONEVA ALL\'ESTERNO DELLO STABILE / NON LO INDICAVA NELL\'ANNUNCIO PUBBLICATO SU ___.',
  note:'Armonizzato: il prontuario indicava il c.9 come norma violata; il precetto è il c.6.', stato:'ok', fonte:F_CIN },

{ id:'ric-sicurezza', sez:'ric', verbale:'VV',
  titolo:'Mancano rilevatori di gas e monossido o estintori',
  descr:'Ogni unità data in locazione turistica o adibita a struttura ricettiva deve avere rilevatori di gas e di monossido di carbonio e gli estintori (uno per piano e uno ogni 200 mq). Si contesta per ogni dotazione mancante.',
  violata:'ART. 13-TER C.7 D.L. 145/2023', sanzionatoria:'ART. 13-TER C.9 D.L. 145/2023',
  edittale:'€ 600 – € 6.000 per ogni violazione', pmr:'€ 1.200 — doppio del minimo',
  proventi:P_CIN, misure:'—', atti:['Verbale VV'],
  verifiche:['Rilevatore di gas combustibili','Rilevatore di monossido di carbonio','Estintori: uno per piano e uno ogni 200 mq, accessibili'],
  testo:'ALL\'ATTO DEL CONTROLLO, NELL\'UNITA\' IMMOBILIARE SITA IN ___, DESTINATA A ___, NON RISULTAVANO INSTALLATI ___ (RILEVATORE DI GAS / RILEVATORE DI MONOSSIDO DI CARBONIO / ESTINTORE PORTATILE).',
  note:'Se mancano i requisiti degli impianti (primo periodo del c.7) si applicano le sanzioni della normativa statale o regionale di settore.',
  stato:'ok', fonte:F_CIN },

{ id:'ric-alloggiati', sez:'ric', verbale:'PG',
  titolo:'Ospiti non comunicati alla Questura (Alloggiati Web)',
  descr:'Chi dà alloggio deve comunicare le generalità degli ospiti alla Questura entro 24 ore dall\'arrivo. L\'omissione è un reato contravvenzionale: si procede con informativa alla Procura.',
  violata:'ART. 109 R.D. 773/1931 (TULPS)', sanzionatoria:'ART. 17 TULPS',
  edittale:'Arresto fino a 3 mesi o ammenda fino a € 206', pmr:'— (reato)',
  proventi:'Informativa di reato alla Procura della Repubblica.', misure:'—',
  atti:['Verbale di identificazione ed elezione di domicilio','Informativa di reato'],
  verifiche:['Ricevute di Alloggiati Web per gli ospiti presenti','Documenti degli ospiti'],
  testo:'', note:'Pena dell\'art. 17 TULPS da riscontrare.', stato:'ver', fonte:F_RIC },

{ id:'ric-legionella', sez:'ric', verbale:'VV',
  titolo:'Manca il registro per la prevenzione della legionellosi',
  descr:'Il Comune obbliga le strutture ricettive a tenere la documentazione per la prevenzione del rischio legionella. Si contesta quando il registro non c\'è o non viene esibito.',
  violata:'ORD. SINDACALE N. 224 DEL 06/02/2007', sanzionatoria:'ART. 7-BIS D.LGS. 267/2000 (DA VERIFICARE)',
  edittale:'€ 150 – € 900', pmr:'€ 300 — doppio del minimo',
  proventi:P_RIC, misure:'—', atti:['Verbale VV'], verifiche:['Registro con controlli e manutenzioni degli impianti idrici'],
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA RICETTIVA SITA IN ___, NON ESIBIVA LA DOCUMENTAZIONE PER LA PREVENZIONE DEL RISCHIO LEGIONELLOSI PRESCRITTA DALL\'ORD. SINDACALE N. 224 DEL 06/02/2007.',
  note:'L\'edittale € 150 – € 900 non coincide con il 7-bis (€ 25 – € 500): riscontra la sanzionatoria indicata nell\'ordinanza.',
  stato:'ver', fonte:F_RIC },

/* ── prezzi, capacità, servizi ── */
{ id:'ric-prezzi', sez:'ric', verbale:'VV',
  titolo:'Tabella dei prezzi non esposta',
  descr:'Le strutture devono esporre in modo ben visibile le tariffe praticate. Si contesta quando nella struttura non c\'è il cartello o il documento dei prezzi.',
  violata:'B&B: ART. 6 L.R. 5/2001 – ALTRE: ART. 15 C.2 L.R. 17/2001', sanzionatoria:'B&B: ART. 10 C.2 L.R. 5/2001 – ALTRE: ART. 15 C.2 L.R. 17/2001',
  edittale:'B&B € 155 – € 365; altre € 300 – € 900', pmr:'B&B € 121,67; altre € 300',
  proventi:P_RIC, misure:'—', atti:['Verbale VV'], verifiche:['Tariffario esposto in modo ben visibile'],
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA RICETTIVA DI ___ SITA IN ___, NON ESPONEVA IN MODO BEN VISIBILE LA TABELLA DEI PREZZI PRATICATI.',
  note:'', stato:'uff', fonte:F_RIC },

{ id:'ric-prezzi-diversi', sez:'ric', verbale:'VV',
  titolo:'Prezzi applicati diversi da quelli dichiarati',
  descr:'Il titolare non può chiedere agli ospiti prezzi superiori o diversi da quelli comunicati ed esposti. Si contesta confrontando ricevute o conti con il tariffario.',
  violata:'B&B: ART. 10 C.3 L.R. 5/2001 – ALTRE: ART. 15 C.3 L.R. 17/2001', sanzionatoria:'Stessi articoli',
  edittale:'B&B € 258 – € 1.033; altre € 500 – € 2.000', pmr:'B&B € 344,33; altre € 666,67',
  proventi:P_RIC, misure:'—', atti:['Verbale VV'], verifiche:['Ricevute, conti, conferme di prenotazione contro il tariffario'],
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA RICETTIVA DI ___ SITA IN ___, APPLICAVA ALL\'OSPITE PREZZO DI EURO ___ PER ___, SUPERIORE A QUELLO DICHIARATO DI EURO ___.',
  note:'Altre strutture: comunicazione delle tariffe non fatta nei termini, art. 15 c.4 L.R. 17/2001 (€ 300 – € 900, misura ridotta € 300).',
  stato:'uff', fonte:F_RIC },

{ id:'ric-capacita', sez:'ric', verbale:'VV',
  titolo:'Più ospiti o posti letto di quelli dichiarati',
  descr:'La struttura non può ospitare più persone dei posti letto indicati nella SCIA o nella comunicazione. Si contesta contando ospiti e letti presenti.',
  violata:'B&B: ART. 10 C.4 L.R. 5/2001 – ALTRE: ART. 15 C.5 L.R. 17/2001', sanzionatoria:'Stessi articoli',
  edittale:'B&B € 258 – € 1.033; altre € 500 – € 2.000', pmr:'B&B € 344,33; altre € 666,67',
  proventi:P_RIC, misure:'—', atti:['Verbale VV'], verifiche:['Posti letto dichiarati (SCIA, planimetria) e presenti','Ospiti presenti'],
  testo:'ALL\'ATTO DEL CONTROLLO, NELLA STRUTTURA RICETTIVA DI ___ SITA IN ___, DICHIARATA PER N. ___ POSTI LETTO, RISULTAVANO N. ___ POSTI LETTO / N. ___ OSPITI.',
  note:'B&B oltre 4 camere o 8 posti letto, affittacamere oltre 6 camere: perde la tipologia, valuta l\'attività senza titolo.',
  stato:'uff', fonte:F_RIC },

{ id:'ric-tipologia', sez:'ric', verbale:'VV',
  titolo:'Servizi di una tipologia diversa da quella dichiarata',
  descr:'Una struttura non può offrire i servizi di un\'altra tipologia (es. casa vacanze con servizi alberghieri). Si contesta quando i servizi offerti non corrispondono alla SCIA.',
  violata:'ART. 15 C.7 L.R. 17/2001', sanzionatoria:'ART. 15 C.7 L.R. 17/2001',
  edittale:'€ 500 – € 3.000', pmr:'€ 1.000 — doppio del minimo',
  proventi:P_RIC, misure:'—', atti:['Verbale VV'], verifiche:['Servizi offerti (colazione, pulizia giornaliera, ricevimento)'],
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA SITA IN ___, DICHIARATA COME ___, OFFRIVA AGLI OSPITI ___, SERVIZI PROPRI DELLA TIPOLOGIA ___.',
  note:'', stato:'uff', fonte:F_RIC },

/* ── ISTAT e imposta di soggiorno ── */
{ id:'ric-istat', sez:'ric', verbale:'VV',
  titolo:'Dati degli ospiti non trasmessi all\'ISTAT',
  descr:'Le strutture devono trasmettere i dati sul movimento degli ospiti a fini statistici. Si contesta quando la trasmissione manca.',
  violata:'ART. 15 C.6 L.R. 17/2001 (MOD. L.R. 16/2014)', sanzionatoria:'ART. 15 C.6 L.R. 17/2001',
  edittale:'€ 100', pmr:'Non ammesso',
  proventi:P_RIC, misure:'—', atti:['Verbale VV'], verifiche:['Ricevute di trasmissione dei dati'],
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA RICETTIVA SITA IN ___, NON AVEVA TRASMESSO I DATI SUL MOVIMENTO DEGLI OSPITI A FINI STATISTICI PER IL PERIODO ___.',
  note:'Per i B&B il prontuario cita la stessa norma della L.R. 17/2001: da riscontrare.', stato:'ver', fonte:F_RIC },

{ id:'ric-soggiorno', sez:'ric', verbale:'VV',
  titolo:'Imposta di soggiorno: iscrizione, dichiarazione, riversamento, cartello',
  descr:'Il gestore è responsabile della riscossione e del versamento dell\'imposta di soggiorno al Comune e deve informare gli ospiti. Si contesta per mancata iscrizione al portale, dichiarazione omessa o incompleta, riversamento mancato o tardivo, comunicazione agli ospiti non esposta.',
  violata:'ART. 9 C.2 E C.3 REG. IMPOSTA DI SOGGIORNO', sanzionatoria:'ART. 9 REG. IMPOSTA DI SOGGIORNO',
  edittale:'Iscrizione e riversamento € 200 – € 500; dichiarazione € 350 – € 500; cartello € 100 – € 500', pmr:'€ 166,67 — un terzo del massimo',
  proventi:P_RIC, misure:'Recupero dell\'imposta dovuta a cura dell\'ufficio tributi.', atti:['Verbale VV','Segnalazione all\'ufficio tributi'],
  verifiche:['Iscrizione al portale dell\'imposta di soggiorno','Dichiarazioni periodiche e versamenti','Comunicazione dell\'imposta esposta agli ospiti'],
  testo:'ALL\'ATTO DEL CONTROLLO, GESTORE DELLA STRUTTURA RICETTIVA SITA IN ___, ___ (NON RISULTAVA ISCRITTO AL PORTALE DELL\'IMPOSTA DI SOGGIORNO / NON ESPONEVA LA COMUNICAZIONE AGLI OSPITI).',
  note:'Armonizzato: il prontuario scriveva € 166,66; un terzo di € 500 è € 166,67. Estremi del regolamento comunale da indicare.',
  stato:'uff', fonte:F_RIC }
);

/* ─────────────── DESCRIZIONI DELLE SCHEDE ESISTENTI ─────────────── */
const DESCR = {
  'vic-generico':'Chi vende al dettaglio in un negozio deve avere la SCIA al SUAP per il settore merceologico. Si contesta quando il negozio è aperto e vende senza SCIA.',
  'sab-noscia':'Bar, ristoranti, pizzerie e pub che servono cibo e bevande al tavolo devono avere la SCIA al SUAP. Si contesta quando la somministrazione è in corso senza SCIA, con SCIA inibita o dopo un subingresso non comunicato.',
  'vic-noscia':'Chi vende alimenti in un negozio, anche preparandoli per l\'asporto (cornetterie, pizzetterie, kebab, friggitorie, poke), deve avere la SCIA con il settore alimentare. Si contesta quando la vendita è in corso senza SCIA. Se ci sono tavoli e servizio, è somministrazione.',
  'notifica-san':'Ogni attività che tratta alimenti, negozio o locale di somministrazione, deve notificare lo stabilimento all\'ASL prima di iniziare, a parte la SCIA commerciale. Si contesta quando manca la notifica sanitaria, anche se la parte commerciale c\'è.',
  'un-somm-noaut':'Nel centro storico UNESCO e nella buffer zone, dal 25 luglio 2026, aprire, trasferire o ampliare un locale di somministrazione richiede l\'autorizzazione del SUAP. Si contesta anche a chi ha solo la SCIA.',
  'un-lab-noaut':'La stessa regola vale per laboratori alimentari e negozi di vicinato con consumo sul posto in Zona A e B. Si contesta quando l\'attività è partita dopo il 25 luglio 2026 senza autorizzazione.',
  'un-subingresso':'In Zona A e B anche chi subentra in un\'attività esistente deve avere l\'autorizzazione. Si contesta quando il nuovo gestore lavora senza, tenendo conto del punto ancora aperto col SUAP.',
  'un-requisito':'Chi ha ottenuto l\'autorizzazione con un punteggio deve mantenere requisiti e criteri dichiarati. Non c\'è sanzione pecuniaria: si documenta il criterio non rispettato e si scrive al SUAP.',
  'un-distributori':'In Zona A sono vietati i distributori automatici di alimenti e bevande. Si segnala al SUAP quando se ne trova uno.',
  'un-gregorio-portalba':'In via S. Gregorio Armeno sono ammessi solo arte presepiale e pastori, in via Port\'Alba solo librerie. Si segnala al SUAP l\'attività diversa.',
  'un-decoro':'Nel perimetro UNESCO i locali sfitti devono essere puliti e con le vetrine oscurate, e gli esercizi devono pulire l\'esterno entro un\'ora dalla chiusura. Si contesta quando il controllo lo trova sporco.',
  'cap-2ore':'L\'ambulante itinerante può restare nello stesso punto al massimo due ore. Oltre, è come se vendesse a posto fisso senza concessione: si contesta documentando l\'ora di inizio e di fine.',
  'cap-interdetta':'La Giunta può vietare il commercio itinerante in alcune strade. Si contesta all\'ambulante con titolo che vende in una via dell\'elenco della delibera.',
  'cap-abusivo':'Chi vende su strada senza alcun titolo, né posteggio né itinerante. Si contesta con cessazione immediata e sequestro della merce per la confisca.',
  'cap-modalita':'L\'ambulante con titolo deve rispettare distanze, orari e modalità di vendita. Si contesta quando una di queste regole non è rispettata o il titolo non viene esibito.',
  'min16':'Servire alcolici a un minore di 16 anni in un luogo pubblico è reato. Si procede con gli atti di polizia giudiziaria verso chi ha servito e, se diverso, verso il titolare.',
  'min18':'Vendere o servire alcolici a un minore tra 16 e 18 anni è un illecito amministrativo. Si contesta quando non è stato chiesto il documento e la minore età non era evidente.',
  'alc-distr':'I distributori automatici non possono vendere alcolici tra mezzanotte e le 7. Si contesta quando il distributore funziona in quella fascia.',
  'alc-areepub':'Tra mezzanotte e le 7 gli alcolici su spazi pubblici si possono vendere solo negli esercizi con licenza di pubblica sicurezza. Si contesta a chi vende in strada fuori da questi esercizi.',
  'alc-asporto24':'Negozi di vicinato e supermercati non possono vendere alcolici da asporto tra mezzanotte e le 6. Si contesta quando la vendita avviene in quella fascia.',
  'alc-somm36':'Bar, locali e circoli non possono servire o vendere alcolici tra le 3 e le 6. Si contesta quando la somministrazione avviene in quella fascia.',
  'alc-vetro-vendita':'Tra mezzanotte e le 6 è vietato vendere bevande da asporto in vetro o in lattina. Si contesta all\'esercente che vende in quella fascia.',
  'alc-vetro-consumo':'Tra mezzanotte e le 7 è vietato consumare in strada bevande in vetro o lattina. Si contesta al consumatore.',
  'os872-asporto':'L\'ordinanza per Piazza Bellini vietava l\'asporto di bevande dopo le 22:30. Si contestava quando i clienti si allontanavano dal locale col bicchiere o la bottiglia.',
  'os872-chiusura':'L\'ordinanza per Piazza Bellini fissava la chiusura all\'01:00 da domenica a giovedì e alle 02:00 venerdì e sabato, con 30 minuti solo per pulire. Si contestava al locale ancora aperto con clienti.',
  'os25-asporto':'L\'ordinanza movida vietava l\'asporto di alcolici tra mezzanotte e le 6 nelle strade indicate. Si contestava all\'esercizio che vendeva in quella fascia.',
  'os25-chiusura':'L\'ordinanza movida fissava gli orari massimi di chiusura senza tolleranza. Si contestava al locale ancora aperto oltre l\'orario.',
  'rpu-ord-notte':'Il Reg. P.U. punisce chi non rispetta le ordinanze di chiusura notturna nelle aree dell\'Allegato 1. Si contesta con gli estremi dell\'ordinanza in vigore.',
  'acu-a':'Il locale che fa musica, dal vivo o riprodotta, deve avere il nulla osta di impatto acustico. Si contesta quando la musica è in corso e il nulla osta non c\'è.',
  'acu-b':'Il nulla osta acustico contiene prescrizioni (orari, potenze, porte chiuse). Si contesta quando il locale lo ha ma non rispetta una prescrizione.',
  'acu-c':'Il nulla osta non consente di diffondere musica all\'esterno. Si contesta quando ci sono diffusori nell\'area esterna, anche in filodiffusione.',
  'acu-d':'Le attività a bassa rumorosità presentano una dichiarazione semplificata con il tipo di diffusore. Si contesta quando l\'impianto trovato è diverso da quello dichiarato.',
  'rpu-quiete':'I suoni dei locali chiusi non devono sentirsi fuori e dalla mezzanotte non si può fare musica verso l\'esterno. Si contesta all\'esercente quando la musica si sente in strada.',
  'suolo-abusivo':'Chi mette tavoli, sedie o altro su suolo pubblico senza concessione occupa abusivamente la strada. Si contesta con verbale C.d.S., ordine di rimozione e recupero del canone.',
  'suolo-eccedente':'Chi ha la concessione ma occupa più metri quadri di quelli concessi. Si contesta misurando l\'occupazione e calcolando l\'eccedenza.',
  'suolo-difforme':'Chi occupa nei limiti dei metri quadri ma con elementi, posizione o tipologia diversi dalla planimetria. Si contesta indicando ogni difformità.',
  'suolo-qr':'Le concessioni più recenti hanno un QR code che va esposto in modo visibile. Si contesta quando il provvedimento lo prevede e non è esposto.',
  'suolo-conv-obblighi':'Il concessionario di suolo deve tenere pulito, esporre i cartelli sulla convivenza e rendere inutilizzabili gli arredi dopo la chiusura. Si contesta per ciascun obbligo non rispettato.',
  'rpu-schermi':'Senza concessione di suolo un esercizio non può rivolgere schermi o proiettori verso la strada. Si contesta quando lo fa.',
  'rpu-pulizia':'L\'esercente deve pulire lo spazio pubblico davanti al locale per almeno due metri, durante l\'apertura, dopo carico e scarico e dopo la chiusura. Si contesta quando l\'area è sporca.',
  'rpu-conferimento':'I rifiuti dell\'esercizio vanno conferiti secondo le regole comunali (orari, contenitori, sacchi). Si contesta il conferimento non conforme.',
  'rpu-differenziata':'Esercizi, locali e circoli devono fare la differenziata già dentro i locali. Si contesta quando manca o quando i contenitori sono lasciati su suolo pubblico.',
  'rpu-riparazioni':'Officine, carrozzerie, autolavaggi e artigiani non possono lavorare o depositare su suolo pubblico se ostacolano il passaggio. Si contesta insieme alle norme del C.d.S.',
  'rpu-procacciatore':'Chi in strada procura clienti a un\'autorimessa o ne agevola l\'ingresso e l\'uscita dei veicoli. Si contesta anche all\'autorimessa come obbligata in solido.',
  'rpu-generico':'Per gli articoli del Reg. P.U. che non hanno una sanzione propria vale la sanzione generale dell\'art. 19. Si usa dopo aver controllato la mappa degli articoli.',
  'arte-orario':'Gli artisti di strada possono esibirsi solo nelle fasce orarie del regolamento, diverse per stagione e giorno. Si contesta l\'esibizione fuori orario con cessazione immediata.',
  'arte-luoghi':'Non ci si può esibire su sagrati, monumenti e fontane, né troppo vicino a marciapiedi e vetrine. Si contesta con cessazione dell\'esibizione.',
  'arte-distanze':'Tra un artista e l\'altro ci vogliono almeno 10 metri (25 con musica) e nello stesso punto si sta al massimo tre ore. Si contesta con cessazione dell\'esibizione.',
  'arte-amplificatori':'Dalle 23 su strada sono vietati amplificatori e percussioni, anche per gli artisti di strada. Si contesta con cessazione dell\'esibizione.',
  'arte-acustica':'L\'esibizione non deve superare i limiti acustici della zona né disturbare la quiete. Si contesta con cessazione e, se c\'è disturbo, anche col Reg. P.U.'
};
VOCI.forEach(v => { if (!v.descr && DESCR[v.id]) v.descr = DESCR[v.id]; });

PUNTI_APERTI.push(
  'Strutture ricettive: comma della sanzionatoria per il B&B senza residenza; sanzionatoria della Ord. 224/2007 sulla legionella (€ 150 – € 900 non è il range del 7-bis); norma ISTAT per i B&B.',
  'Locazioni brevi: soglia del 3° immobile per la presunzione di impresa, dalla legge di bilancio 2026, da riscontrare sul testo.'
);
