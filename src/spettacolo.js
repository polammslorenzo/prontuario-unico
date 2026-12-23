/* ══════════════════════════════════════════════════════════════════════
   PUBBLICO SPETTACOLO (23/12/2026)
   Sezione ricavata dal prontuario «Pubblico spettacolo» (v. 1.2,
   dicembre 2026) e, per i circoli, dalla ricerca «Circoli privati di
   fatto operanti come discoteche», con norme e importi riscontrati su
   Normattiva il 23/12/2026.
   ══════════════════════════════════════════════════════════════════════ */
const REV_SPETT = '23/12/2026';
SEZIONI.splice(SEZIONI.findIndex(s => s.id === 'acu'), 0,
  { id:'spett', titolo:'Pubblico spettacolo', icona:'🎤',
    desc:'Serate danzanti, spettacoli e trattenimenti senza licenza, agibilità e prescrizioni, musica nei bar, discoteche, eventi temporanei e circoli privati che lavorano come discoteche (artt. 9, 68, 69 e 80 TULPS, artt. 666 e 681 c.p.).' });
SEZIONI.forEach((s, i) => { s.n = i + 1; });

const F_NORM = 'Normattiva, testo vigente letto il 23/12/2026';
const P_666 = 'Rapporto e scritti difensivi al Sindaco, quindi al Comune di Napoli (art. 19-bis lett. e) R.D. 601/1931), entro 30 gg (art. 18 L. 689/1981). A chi spettano i proventi è da riscontrare (art. 29 L. 689/1981).';
const NO_PMR = 'Non ammessa (art. 666 c.p.)';
const N_68 = 'Art. 68 TULPS: «Senza licenza del questore non si possono dare in luogo pubblico o aperto o esposto al pubblico, accademie, feste da ballo, corse di cavalli, né altri simili spettacoli o trattenimenti, e non si possono aprire o esercitare circoli, scuole di ballo e sale pubbliche di audizione.» La funzione è passata ai Comuni (D.P.R. 616/1977).';
const N_68_SCIA = 'Artt. 68 e 69 TULPS: «Per eventi fino ad un massimo di 200 partecipanti e che si svolgono entro le ore 24 del giorno di inizio, la licenza è sostituita dalla segnalazione certificata di inizio attività».';
const N_666_1 = 'Art. 666 c.1 c.p.: chi «senza la licenza dell\'Autorità, in un luogo pubblico o aperto o esposto al pubblico, dà spettacoli o trattenimenti di qualsiasi natura, o apre circoli o sale da ballo o di audizione» è punito con la sanzione da lire 500.000 a 3.000.000 (€ 258 – € 1.549).';
const N_666_3 = 'Art. 666 c.p.: «È sempre disposta la cessazione dell\'attività svolta in difetto di licenza.» «Per le violazioni previste dal presente articolo non è ammesso il pagamento in misura ridotta».';
const N_80 = 'Art. 80 TULPS: la licenza per un luogo di pubblico spettacolo non si può concedere «prima di aver fatto verificare da una commissione tecnica la solidità e la sicurezza dell\'edificio e l\'esistenza di uscite pienamente adatte a sgombrarlo prontamente nel caso di incendio».';
const N_141 = 'Art. 141 Reg. TULPS (R.D. 635/1940): per i locali «con capienza complessiva pari o inferiore a 200 persone» parere, verifiche e accertamenti sono sostituiti da una relazione tecnica di un professionista iscritto all\'albo (ingegneri, architetti, periti industriali, geometri).';
const N_681 = 'Art. 681 c.p.: «Chiunque apre o tiene aperti luoghi di pubblico spettacolo, trattenimento o ritrovo, senza avere osservato le prescrizioni dell\'Autorità a tutela della incolumità pubblica, è punito con l\'arresto fino a sei mesi e con l\'ammenda» (minimo € 103 dopo gli aumenti di legge).';
const PENA_681 = 'Arresto fino a 6 mesi e ammenda non inferiore a € 103';
const ATTI_681 = ['Annotazione di P.G. analitica: orari, attività in corso, presenze contate, uscite, impianti','Comunicazione della notizia di reato alla Procura','Verbale di identificazione, elezione di domicilio e nomina del difensore','Rilievi fotografici della sala, delle uscite e degli allestimenti','Eventuale sequestro preventivo d\'urgenza, con trasmissione al P.M. entro 48 ore'];

VOCI.push(
{ id:'sp-senza-licenza', sez:'spett', verbale:'VV', stato:'ok', rev:REV_SPETT,
  titolo:'Serata danzante, spettacolo o trattenimento senza licenza o SCIA',
  descr:'Chi organizza, nell\'esercizio di un\'impresa, balli, spettacoli o trattenimenti in un luogo pubblico o aperto al pubblico deve avere la licenza, o la SCIA nei casi in cui la sostituisce. Vale anche per il bar o ristorante che diventa di fatto una discoteca: la SCIA di somministrazione non basta. Si contesta a chi organizza davvero la serata.',
  violata:'ART. 68 TULPS (ART. 69 PER I PICCOLI TRATTENIMENTI)', sanzionatoria:'ART. 666 C.1 C.P.',
  edittale:'€ 258 – € 1.549', pmr:NO_PMR, proventi:P_666,
  misure:'Il Comune dispone sempre la cessazione dell\'attività. Se il locale ha un altro titolo (per esempio la somministrazione) e la violazione è reiterata, dispone anche la chiusura fino a 7 giorni.',
  atti:['Verbale VV, senza indicare una misura ridotta','Rapporto al Comune per l\'ordinanza-ingiunzione e la cessazione','Verbale di ispezione di cose e luoghi, con rilievi fotografici (art. 13 L. 689/1981)','Copia della pubblicità della serata, con data e ora'],
  verifiche:['La serata è almeno cominciata: la sola pubblicità di un evento non ancora svolto non basta','Titolo mostrato: licenza o SCIA per spettacolo, con data, orario, numero massimo di partecipanti e locale (art. 71 TULPS: vale solo per quelli)','Pista, consolle, DJ, palco, luci, biglietto o consumazione obbligatoria, pubblicità della serata','Chi organizza davvero: l\'intestazione del locale è solo un indizio (Cass. pen. 13541/1998)','Numero dei presenti e ora','Agibilità del locale: se manca, vedi anche la scheda sull\'art. 681 c.p.'],
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', ORGANIZZAVA NEL LOCALE UN TRATTENIMENTO CONSISTENTE IN ___ (BALLO / DJ SET / SPETTACOLO DAL VIVO), CON N. ___ PERSONE PRESENTI E CON ___ (PISTA / CONSOLLE / PALCO / IMPIANTO AUDIO E LUCI), SENZA ESSERE IN POSSESSO DELLA PRESCRITTA LICENZA O SCIA. NON E\' AMMESSO IL PAGAMENTO IN MISURA RIDOTTA.',
  note:'Non ogni musica è spettacolo: la radio, la TV o la musica di sottofondo per i clienti non bastano (Cass. pen. 2902/1994 e 3778/1994). Il karaoke organizzato e la musica dal vivo in un\'impresa sì (Cass. pen. 9371/1996 e 10610/1997). La serata per una singola ricorrenza, come l\'ultimo dell\'anno, è esente se resta accessoria alla ristorazione e il locale non viene trasformato. Senza contestazione immediata, notifica entro 90 giorni (art. 14 L. 689/1981). Se manca anche l\'agibilità, l\'illecito concorre con l\'art. 681 c.p. e non viene assorbito.',
  norma:[N_68, N_68_SCIA, N_666_1, N_666_3],
  fonte:'Artt. 68, 69 e 71 TULPS, art. 666 c.p., art. 19-bis R.D. 601/1931 ('+F_NORM+'). Importi convertiti dalle lire. Massime di Cassazione lette su Brocardi' },

{ id:'sp-licenza-negata', sez:'spett', verbale:'VV', stato:'ok', rev:REV_SPETT,
  titolo:'Spettacolo o trattenimento con licenza negata, revocata o sospesa',
  descr:'È il caso più grave dell\'art. 666: la serata si svolge benché il Comune abbia negato, revocato o sospeso la licenza. Si contesta quando il provvedimento esiste, è stato notificato e l\'attività continua.',
  violata:'ART. 68 TULPS', sanzionatoria:'ART. 666 C.2 C.P.',
  edittale:'€ 413 – € 2.478', pmr:NO_PMR, proventi:P_666,
  misure:'Il Comune dispone sempre la cessazione. In questa ipotesi, se il locale ha un altro titolo, dispone anche la chiusura fino a 7 giorni già dalla prima violazione.',
  atti:['Verbale VV, senza indicare una misura ridotta','Rapporto al Comune con copia del provvedimento e della notifica'],
  verifiche:['Numero, data e notifica del provvedimento di diniego, revoca o sospensione','Attività in corso, presenze e ora','Divieto di prosecuzione di una SCIA: non è scritto nell\'articolo, valuta il c.1'],
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', ORGANIZZAVA NEL LOCALE UN TRATTENIMENTO CONSISTENTE IN ___, CON N. ___ PERSONE PRESENTI, BENCHE\' LA LICENZA FOSSE STATA ___ (NEGATA / REVOCATA / SOSPESA) CON PROVVEDIMENTO N. ___ DEL ___, NOTIFICATO IL ___. NON E\' AMMESSO IL PAGAMENTO IN MISURA RIDOTTA.',
  norma:['Art. 666 c.2 c.p.: «Se la licenza è stata negata, revocata o sospesa» si applica la sanzione da lire 800.000 a 4.800.000 (€ 413 – € 2.478).', N_666_3],
  fonte:'Art. 666 c.p. ('+F_NORM+'). Importi convertiti dalle lire' },

{ id:'sp-agibilita', sez:'spett', verbale:'PG', stato:'ok', rev:REV_SPETT,
  titolo:'Locale di pubblico spettacolo aperto senza agibilità',
  descr:'Per ballare o fare spettacolo il locale deve essere verificato: commissione di vigilanza oltre 200 persone, relazione di un tecnico abilitato fino a 200. Tenerlo aperto senza questa verifica è reato, anche per una sola serata.',
  violata:'ART. 80 TULPS', sanzionatoria:'ART. 681 C.P.', edittale:PENA_681, pmr:'— (reato)',
  proventi:'Notizia di reato alla Procura della Repubblica. L\'oblazione non è ammessa, perché arresto e ammenda si applicano insieme.',
  misure:'Sequestro preventivo d\'urgenza (art. 321 c.p.p.) se c\'è un pericolo concreto e attuale, per esempio sala sovraffollata o senza uscite. Segnalazione al Comune e ai Vigili del Fuoco.',
  atti:ATTI_681,
  verifiche:['Agibilità ex art. 80 o, fino a 200 persone, relazione tecnica: chiedi il documento e la capienza indicata','Uscite di sicurezza: numero, apertura, ostacoli','Presenze contate e confronto con la capienza','Allestimenti che trasformano il locale: pista, palco, consolle','Relazione tecnica o SCIA che non indica capienza e vie di fuga: non basta (Cass. pen. 27633/2013)','Per gli spettacoli dal vivo in SCIA fino a 2.000 persone: relazione tecnica allegata'],
  testo:'',
  note:'Il reato c\'è anche se la licenza manca del tutto (Cass. pen. 218/2003 e 27633/2013). SCIA di somministrazione, licenza temporanea e idoneità statica non sostituiscono l\'agibilità (Cass. pen. 38028/2014). Basta anche una discoteca all\'aperto temporanea, e chi cede parte del locale ad altri risponde lo stesso (Cass. pen. 31571/2006). La mancata verifica dell\'art. 80 integra il reato (Cass. pen. 25519/2005). Contesta anche l\'art. 666 c.p. se manca la licenza: le due violazioni concorrono (Cass. pen. 6275/1990 e 4663/1996).',
  norma:[N_80, N_141, N_681],
  fonte:'Art. 80 TULPS, art. 141 R.D. 635/1940, art. 681 c.p., art. 113 L. 689/1981 ('+F_NORM+'). Massime di Cassazione lette su Brocardi' },

{ id:'sp-prescrizioni', sez:'spett', verbale:'PG', stato:'ok', rev:REV_SPETT,
  titolo:'Capienza superata o prescrizioni di sicurezza non rispettate',
  descr:'Il locale ha licenza e agibilità ma non rispetta le prescrizioni a tutela dell\'incolumità: più persone della capienza, uscite chiuse o ingombre, impianti o allestimenti diversi. È reato anche senza un pericolo effettivo.',
  violata:'ARTT. 9 E 80 TULPS', sanzionatoria:'ART. 681 C.P.', edittale:PENA_681, pmr:'— (reato)',
  proventi:'Notizia di reato alla Procura della Repubblica. L\'oblazione non è ammessa.',
  misure:'Far defluire il pubblico in eccesso o interrompere la serata se c\'è pericolo. Sequestro preventivo d\'urgenza se ne ricorrono i presupposti. Segnalazione al Comune per la licenza (art. 10 TULPS) e alla commissione di vigilanza.',
  atti:ATTI_681,
  verifiche:['Prescrizioni scritte nella licenza: servono quelle, non solo il verbale della commissione','Capienza autorizzata e presenze contate (contapersone, biglietti, conteggio in uscita)','Se la capienza non risulta da un titolo, misura la superficie utile: 1,2 persone per mq nelle sale da ballo e discoteche, 0,7 nei locali di trattenimento (D.M. 19/8/1996, p. 4.1)','Uscite aperte, libere e segnalate','Impianti e allestimenti uguali a quelli verificati'],
  testo:'',
  note:'Le indicazioni della commissione valgono se sono state riportate nella licenza (Cass. pen. 40678/2023 e 38867/2024): allega la licenza completa. Per le prescrizioni che non riguardano l\'incolumità, come la pulizia dell\'area, usa la scheda sull\'art. 17 TULPS. Il titolare risponde anche se ha affidato la serata ad altri (Cass. pen. 4835/1999).',
  norma:['Art. 9 TULPS: «chiunque ottenga un\'autorizzazione di polizia deve osservare le prescrizioni, che l\'autorità di pubblica sicurezza ritenga di imporgli nel pubblico interesse».', N_80, N_681],
  fonte:'Artt. 9, 10 e 80 TULPS, art. 681 c.p. ('+F_NORM+'). Massime di Cassazione lette su Brocardi' },

{ id:'sp-circolo', sez:'spett', verbale:'VV', stato:'ok', rev:REV_SPETT,
  titolo:'Circolo privato che lavora come discoteca o locale aperto a tutti',
  descr:'Il locale si presenta come circolo, ma chiunque entra pagando la tessera o il biglietto. Conta l\'attività svolta, non lo statuto: è un luogo aperto al pubblico e servono licenza e agibilità. Si contesta dopo aver raccolto gli indizi sull\'accesso libero.',
  violata:'ART. 68 TULPS', sanzionatoria:'ART. 666 C.1 C.P.',
  edittale:'€ 258 – € 1.549', pmr:NO_PMR, proventi:P_666,
  misure:'Cessazione disposta dal Comune. Senza agibilità, notizia di reato per l\'art. 681 c.p. ed eventuale sequestro preventivo. Segnalazioni secondo i casi: Guardia di Finanza (fisco), Ispettorato del lavoro (personale in nero), SIAE, Vigili del Fuoco, Questura (art. 100 TULPS).',
  atti:['Verbale VV per l\'art. 666 c.p., senza misura ridotta','Annotazione di P.G. e notizia di reato se manca l\'agibilità','Dichiarazioni di alcuni avventori: sei socio, da quando, quanto hai pagato, chi ti ha dato la tessera','Copia di statuto, libro soci, verbali delle assemblee e registro di cassa','Schermate della pubblicità della serata, con data e ora'],
  verifiche:['Tessera data all\'ingresso insieme al biglietto, senza domanda né delibera di ammissione','Serata pubblicizzata su social, volantini o siti di biglietti','Struttura da locale da ballo: pista, consolle, impianto luci, guardaroba, addetti all\'ingresso','Affluenza molto più alta dei soci iscritti nel libro','Insegne esterne, accesso diretto dalla strada, cassa e listino come in un bar','Tessere «per una sera», assemblee mai tenute, libro soci non aggiornato','Personale pagato, gestione affidata a terzi','Non soci entrati con un invito: la licenza serve quando il numero degli invitati o altre circostanze escludono il carattere privato (art. 118 Reg. TULPS)','Chi organizza davvero la serata: la carica di socio fondatore non basta (Cass. pen. 13541/1998)'],
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, NELLA SEDE DEL CIRCOLO ORGANIZZAVA UN TRATTENIMENTO DANZANTE CON N. ___ PERSONE, APERTO DI FATTO A CHIUNQUE: ___ (TESSERA RILASCIATA ALL\'INGRESSO CON IL PAGAMENTO DI EURO ___ / SERATA PUBBLICIZZATA SU ___ / PRESENZA DI NON SOCI), SENZA ESSERE IN POSSESSO DELLA PRESCRITTA LICENZA O SCIA. NON E\' AMMESSO IL PAGAMENTO IN MISURA RIDOTTA.',
  note:'Un circolo vero, con ingresso ai soli soci ammessi secondo lo statuto, non rientra in questa scheda. Principio: Cass. pen. 3314/1997 e 20268/2010. Più indizi insieme reggono meglio di uno solo: descrivili uno per uno. In fondo alla sezione trovi come si svolge l\'accertamento e le domande agli avventori. La circolare del Ministero dell\'Interno del 30/4/1996 sugli indizi non è stata riletta.',
  norma:[N_68, 'Art. 118 Reg. TULPS (R.D. 635/1940): la licenza dell\'art. 68 serve «anche per i circoli privati a cui si acceda da non soci con biglietto d\'invito, quando, per il numero delle persone invitate, o per altre circostanze, sia da escludere il carattere privato della rappresentazione o del trattenimento».', N_666_1, N_666_3, 'Cass. pen. sez. I n. 3314/1997: «il rilascio della tessera di socio costituisce un mero espediente diretto ad eludere l\'obbligo di munirsi della prescritta licenza».'],
  fonte:'Art. 68 TULPS, art. 666 c.p. ('+F_NORM+'). Indizi dal prontuario «Pubblico spettacolo» v. 1.2. Massime di Cassazione lette su Brocardi' },

{ id:'sp-circolo-somm', sez:'spett', sez2:['somm'], verbale:'VV', stato:'ver', rev:REV_SPETT,
  titolo:'Circolo che somministra ai soci senza SCIA o autorizzazione, o senza i requisiti',
  descr:'I circoli che servono alimenti e bevande ai soci devono avere la SCIA, se aderiscono a un ente nazionale riconosciuto, o l\'autorizzazione del Comune negli altri casi. Si contesta quando il titolo manca o non sono rispettati gli obblighi del D.P.R. 235/2001.',
  violata:'ART. 2 / ART. 3 D.P.R. 235/2001', sanzionatoria:'ART. 4 C.2 D.P.R. 235/2001 – ART. 10 L. 287/1991',
  edittale:'€ 2.500 – € 15.000', pmr:'€ 5.000 — doppio del minimo', proventi:P_STATALE,
  misure:'Il Comune ordina la cessazione della somministrazione senza titolo o senza requisiti (art. 4 c.3 D.P.R. 235/2001). Si applicano gli artt. 17-ter e 17-quater TULPS (art. 10 c.3 L. 287/1991).',
  atti:['Verbale VV','Segnalazione al SUAP per la cessazione'],
  verifiche:['SCIA o autorizzazione del circolo, con statuto allegato','Ente nazionale a cui aderisce','Servizio ai soli soci: se serve chiunque, usa la scheda sulla somministrazione senza titolo','Gestione affidata a terzi','Notifica sanitaria'],
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, NELLA SEDE DEL CIRCOLO, IN PIENA ATTIVITA\', EFFETTUAVA LA SOMMINISTRAZIONE DI ALIMENTI E BEVANDE AI SOCI MEDIANTE ___ (BANCO BAR / TAVOLI / ATTREZZATURE), SENZA AVER PRESENTATO LA PRESCRITTA SCIA / SENZA LA PRESCRITTA AUTORIZZAZIONE COMUNALE / IN VIOLAZIONE DEGLI OBBLIGHI PREVISTI, IN QUANTO ___.',
  note:'La ricerca di partenza indicava € 516 – € 3.099: sul testo vigente l\'art. 10 L. 287/1991 prevede € 2.500 – € 15.000. Da chiarire col SUAP se in Campania si applica questa norma o l\'art. 149 c.2 L.R. 7/2020, che ha gli stessi importi.',
  norma:['Art. 4 c.2 D.P.R. 235/2001: «In caso di violazione degli obblighi stabiliti dagli articoli 2 e 3, salvo quanto previsto da specifiche norme, si applica la sanzione amministrativa prevista dall\'articolo 10 della legge» (L. 287/1991).','Art. 10 c.1 L. 287/1991: sanzione «da 2.500 euro a 15.000 euro e la chiusura dell\'esercizio». Il c.2 estende la stessa sanzione alle altre violazioni della legge.','Art. 3 c.5 D.P.R. 235/2001: lo statuto deve garantire «l\'effettività del rapporto associativo, escludendo espressamente la temporaneità della partecipazione alla vita associativa».'],
  fonte:'D.P.R. 235/2001, art. 10 L. 287/1991 ('+F_NORM+')' },

{ id:'sp-circolo-insegna', sez:'spett', verbale:'—', stato:'ver', rev:REV_SPETT,
  titolo:'Circolo con insegna del bar all\'esterno o ingresso diretto dalla strada',
  descr:'Nei circoli il bar deve stare dentro la sede, senza ingresso diretto dalla strada e senza insegne che pubblicizzino la somministrazione. È un requisito del locale e un indizio di circolo aperto a tutti: si descrive negli atti e si segnala.',
  violata:'ART. 4 D.M. 564/1992', sanzionatoria:'', edittale:'—', pmr:'—',
  proventi:'Segnalazione al SUAP: il Comune ordina la cessazione quando mancano i requisiti (art. 4 c.3 D.P.R. 235/2001).',
  misure:'Segnalazione al SUAP. Usa il fatto come indizio per la scheda sul circolo che lavora come discoteca.',
  atti:['Relazione di servizio con fotografie dell\'esterno','Segnalazione al SUAP'],
  verifiche:['Insegne, targhe o vetrofanie che pubblicizzano il bar','Ingresso diretto da strada, piazza o altro luogo pubblico','Posizione del bar dentro la sede'],
  testo:'',
  note:'La ricerca di partenza indicava una sanzione di € 154 – € 1.032 con l\'art. 17-bis TULPS. Il collegamento con quella sanzione non è confermato da una fonte ufficiale: finché non è chiarito, non fare il verbale con quell\'importo.',
  norma:['Art. 4 D.M. 564/1992: i locali dei circoli in cui si somministra «devono essere ubicati all\'interno della struttura adibita a sede del circolo […] e non devono avere accesso diretto da strade, piazze o altri luoghi pubblici. All\'esterno della struttura non possono essere apposte insegne, targhe o altre indicazioni che pubblicizzino le attività di somministrazione».'],
  fonte:'Art. 4 D.M. 564/1992, art. 4 D.P.R. 235/2001 ('+F_NORM+')' },

{ id:'sp-addetti', sez:'spett', verbale:'VV', stato:'ver', rev:REV_SPETT,
  titolo:'Addetti alla sicurezza («buttafuori») non iscritti nell\'elenco del Prefetto o non comunicati',
  descr:'Chi controlla ingressi e pubblico in locali di intrattenimento e pubblici esercizi deve essere iscritto nell\'elenco del Prefetto. Si contesta all\'addetto non iscritto e a chi lo impiega, oppure al gestore che non ha fatto la comunicazione preventiva.',
  violata:'ART. 3 CC. 7-11 L. 94/2009', sanzionatoria:'ART. 3 C.13 L. 94/2009',
  edittale:'€ 1.500 – € 5.000', pmr:'€ 1.666,67 — un terzo del massimo', proventi:P_STATALE,
  misure:'Segnalazione alla Prefettura, che tiene l\'elenco e può cancellare l\'addetto o vietarne l\'impiego.',
  atti:['Verbale VV all\'addetto e, separato, a chi lo impiega','Segnalazione alla Prefettura'],
  verifiche:['Documento dell\'addetto e iscrizione nell\'elenco del Prefetto','Comunicazione preventiva del gestore al Prefetto','Mansioni svolte: controllo degli ingressi e del pubblico','Armi, oggetti atti a offendere o strumenti di coazione: vietati'],
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', ___ (SVOLGEVA / IMPIEGAVA N. ___ PERSONE IN) SERVIZI DI CONTROLLO DEGLI INGRESSI E DEL PUBBLICO, SENZA ISCRIZIONE NELL\'ELENCO TENUTO DAL PREFETTO / SENZA AVERNE DATO PREVENTIVA COMUNICAZIONE AL PREFETTO.',
  note:'Vale «salvo che il fatto costituisca reato»: la vigilanza privata senza licenza è materia dell\'art. 134 TULPS. L\'autorità che riceve il rapporto va riscontrata.',
  norma:['Art. 3 c.8 L. 94/2009: «Il personale addetto ai servizi di cui al comma 7 è iscritto in apposito elenco, tenuto anche in forma telematica dal prefetto competente per territorio.»','Art. 3 c.13 L. 94/2009: sanzione «da euro 1.500 a euro 5.000», anche per chi «impiega per le attività di cui al comma 7 soggetti diversi da quelli iscritti nell\'elenco tenuto dal prefetto od omette la preventiva comunicazione».'],
  fonte:'Art. 3 L. 94/2009 ('+F_NORM+')' },

{ id:'sp-antincendio', sez:'spett', verbale:'—', stato:'ver', rev:REV_SPETT,
  titolo:'Locale di spettacolo senza SCIA antincendio o senza piano di emergenza',
  descr:'I locali di spettacolo e trattenimento con più di 100 persone, o sopra i 200 mq, devono avere la SCIA antincendio. Il piano di emergenza serve già oltre 50 persone presenti, anche in un bar. Se mancano, si annota e si segnala ai Vigili del Fuoco e alla Prefettura.',
  violata:'D.P.R. 151/2011, ALL. I N. 65 – ART. 2 D.M. 2/9/2021', sanzionatoria:'ART. 20 D.LGS. 139/2006 (PER LA SCIA)', edittale:'—', pmr:'—',
  proventi:'Segnalazione al Comando dei Vigili del Fuoco e alla Prefettura.',
  misure:'Il Prefetto può sospendere l\'attività fino a quando la SCIA non viene presentata (art. 20 c.3).',
  atti:['Relazione di servizio con presenze, superficie e uscite','Segnalazione a Vigili del Fuoco e Prefettura'],
  verifiche:['SCIA antincendio e ultimo rinnovo','Capienza oltre 100 persone o superficie al chiuso oltre 200 mq','Più di 50 persone presenti insieme, compreso il personale: piano di emergenza e addetti antincendio','Impianto di produzione del calore oltre 116 kW: richiede la SCIA antincendio anche nei bar e ristoranti','Bar o ristorante con musica o karaoke: resta fuori dalle regole dei locali di spettacolo se non si balla, la sala non è allestita per le esibizioni e non supera 100 persone'],
  testo:'',
  note:'L\'art. 20 c.1 D.Lgs. 139/2006 è un reato (arresto fino a 1 anno o ammenda da € 258 a € 2.582), ma solo per attività con prodotti infiammabili, incendiabili o esplodenti: la qualificazione va lasciata ai Vigili del Fuoco. SCIA antincendio e agibilità dell\'art. 80 TULPS sono due controlli distinti: averne una non sostituisce l\'altra.',
  norma:['Art. 20 c.3 D.Lgs. 139/2006: «il prefetto può disporre la sospensione dell\'attività nelle ipotesi in cui i soggetti responsabili omettano di: presentare la segnalazione certificata di inizio attività o la richiesta di rinnovo periodico della conformità antincendio; richiedere i servizi di vigilanza nei locali di pubblico spettacolo».','Circolare Vigili del Fuoco n. 674 del 15/1/2026: se «l\'intrattenimento assuma carattere prevalente ovvero comporti una trasformazione funzionale del locale» va riesaminato l\'inquadramento alla luce degli artt. 68 e 80 TULPS.','La stessa circolare richiama il piano di emergenza per i «luoghi di lavoro aperti al pubblico caratterizzati dalla presenza contemporanea di più di 50 persone, indipendentemente dal numero dei lavoratori» (art. 2 D.M. 2/9/2021).'],
  fonte:'Art. 20 D.Lgs. 139/2006 ('+F_NORM+'), circolare Vigili del Fuoco n. 674 del 15/1/2026' },

{ id:'sp-prescr-interesse', sez:'spett', verbale:'PG', stato:'ok', rev:REV_SPETT,
  titolo:'Altre prescrizioni della licenza non rispettate (pulizia dell\'area, riapertura della strada)',
  descr:'La licenza di spettacolo può imporre prescrizioni nel pubblico interesse che non riguardano la sicurezza delle persone, come pulire l\'area o riaprire la strada al traffico. Violarle è reato, ma più lieve. Per capienza, uscite e impianti si usa invece l\'art. 681 c.p.',
  violata:'ART. 9 TULPS', sanzionatoria:'ART. 17 C.1 TULPS',
  edittale:'Arresto fino a 3 mesi o ammenda fino a € 206', pmr:'— (reato)',
  proventi:'Notizia di reato alla Procura della Repubblica. La pena è alternativa: l\'oblazione può essere ammessa dal giudice (art. 162-bis c.p.).',
  misure:'Segnalazione al Comune, che può sospendere o revocare la licenza in caso di abuso (art. 10 TULPS).',
  atti:['Verbale di accertamenti urgenti sullo stato dei luoghi, con fotografie','Verbale di identificazione, elezione di domicilio e nomina del difensore','Comunicazione della notizia di reato alla Procura','Nota al Comune (SUAP)'],
  verifiche:['Prescrizione scritta nella licenza: riporta il testo e il numero dell\'atto','A cosa serve la prescrizione: se tutela l\'incolumità del pubblico, vedi la scheda sulla capienza e l\'art. 681 c.p.','Stato dei luoghi e ora dell\'accertamento'],
  testo:'',
  note:'Gli artt. 68 e 69 TULPS non sono nell\'elenco dell\'art. 17-bis: per queste licenze la violazione dell\'art. 9 non è stata depenalizzata. Nei casi dubbi conviene sentire il P.M. di turno.',
  norma:['Art. 9 TULPS: «chiunque ottenga un\'autorizzazione di polizia deve osservare le prescrizioni, che l\'autorità di pubblica sicurezza ritenga di imporgli nel pubblico interesse».','Art. 17 c.1 TULPS: le violazioni «per le quali non è stabilita una pena od una sanzione amministrativa ovvero non provvede il codice penale, sono punite con l\'arresto fino a tre mesi o con l\'ammenda fino a lire quattrocentomila» (€ 206).'],
  fonte:'Artt. 9, 10, 17 e 17-bis TULPS, art. 162-bis c.p. ('+F_NORM+'). Importo convertito dalle lire' },

{ id:'sp-fiamme', sez:'spett', verbale:'PG', stato:'ver', rev:REV_SPETT,
  titolo:'Fuochi d\'artificio, fontane scintillanti o fiamme libere in un locale affollato',
  descr:'Accendere fuochi d\'artificio o fare accensioni pericolose senza licenza, in un luogo abitato, è reato. La pena è l\'arresto se ci sono più persone riunite. Per fontane scintillanti e candele pirotecniche al tavolo il pericolo va dimostrato caso per caso.',
  violata:'ART. 57 TULPS', sanzionatoria:'ART. 703 C.P.',
  edittale:'Ammenda fino a € 103; arresto fino a 1 mese se c\'è adunanza o concorso di persone', pmr:'— (reato)',
  proventi:'Notizia di reato alla Procura della Repubblica.',
  misure:'Far cessare subito le accensioni. Se una licenza o un\'ordinanza le vieta, valuta anche l\'art. 681 c.p. o la sanzione dell\'ordinanza.',
  atti:['Annotazione di P.G.: tipo di articolo, punto di accensione, distanza da tendaggi, arredi e soffitto, persone presenti','Fotografie, video e confezioni con l\'etichetta','Comunicazione della notizia di reato alla Procura','Segnalazione ai Vigili del Fuoco'],
  verifiche:['Tipo di articolo ed etichetta (uso al chiuso consentito o no)','Licenza, se richiesta','Persone presenti e uscite','Materiali infiammabili vicini'],
  testo:'',
  note:'Una candela o un piccolo articolo pirotecnico non è di per sé un\'accensione pericolosa: descrivi i fatti che dimostrano il pericolo. Nei casi dubbi senti il P.M. di turno.',
  norma:['Art. 703 c.p.: chi, «senza la licenza dell\'Autorità, in un luogo abitato o nelle sue adiacenze […] accende fuochi d\'artificio, o lancia razzi, o innalza areostati con fiamme, o, in genere, fa accensioni o esplosioni pericolose, è punito con l\'ammenda». «Se il fatto è commesso in un luogo ove sia adunanza o concorso di persone, la pena è dell\'arresto fino a un mese.»','Art. 57 TULPS: senza licenza non possono «accendersi fuochi di artificio […] o in genere farsi esplosioni o accensioni pericolose in un luogo abitato o nelle sue adiacenze».'],
  fonte:'Art. 703 c.p., art. 57 TULPS ('+F_NORM+'). Ammenda con gli aumenti di legge' },

{ id:'sp-rifiuto', sez:'somm', sez2:['spett'], verbale:'VV', stato:'ver', rev:REV_SPETT,
  titolo:'Rifiuto di servire un cliente senza un motivo legittimo',
  descr:'Il gestore di un pubblico esercizio non può rifiutare la prestazione a chi la chiede e ne paga il prezzo, se non c\'è un motivo legittimo. Si contesta quando il rifiuto è accertato o provato da testimoni e il gestore non sa giustificarlo.',
  violata:'ART. 187 R.D. 635/1940 (REG. TULPS)', sanzionatoria:'ART. 221-BIS C.1 TULPS',
  edittale:'€ 516 – € 3.098', pmr:'€ 1.032 — doppio del minimo', proventi:P_STATALE,
  misure:'',
  atti:['Verbale VV','Dichiarazioni del cliente e dei presenti'],
  verifiche:['Richiesta, disponibilità a pagare e rifiuto','Motivo dichiarato dal gestore','Motivi legittimi: minore o persona ubriaca che chiede alcolici, locale pieno, orario di chiusura'],
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', RIFIUTAVA SENZA UN LEGITTIMO MOTIVO LA PRESTAZIONE DEL PROPRIO ESERCIZIO, CONSISTENTE IN ___, A UN CLIENTE CHE NE FACEVA RICHIESTA ED ERA DISPOSTO A CORRISPONDERNE IL PREZZO. MOTIVO DICHIARATO DAL GESTORE: ___.',
  note:'La Corte costituzionale (sent. 115/1995) è intervenuta sull\'art. 17-quinquies TULPS, che mandava il rapporto al Prefetto: l\'autorità competente va riscontrata prima di indicarla nel verbale.',
  norma:['Art. 187 Reg. TULPS: «gli esercenti non possono, senza un legittimo motivo, rifiutare le prestazioni del proprio esercizio a chiunque le domandi e ne corrisponda il prezzo».','Art. 221-bis c.1 TULPS: sanzione «da lire un milione a lire sei milioni» (€ 516 – € 3.098).'],
  fonte:'Art. 187 R.D. 635/1940, artt. 17-quinquies e 221-bis TULPS ('+F_NORM+'). Importi convertiti dalle lire' }
);
/* schede di altre sezioni che servono anche qui */
['alc-somm36','alc-etilometro'].forEach(id => { const v = VOCI.find(x => x.id === id); if (v) v.sez2 = [...(v.sez2||[]), 'spett']; });
PUNTI_APERTI.push(
  'Pubblico spettacolo: destinazione dei proventi dell\'art. 666 c.p. (art. 29 L. 689/1981).',
  'Circoli: art. 10 L. 287/1991 o art. 149 c.2 L.R. 7/2020 per la somministrazione ai soci senza titolo; sanzione per insegne e ingresso dalla strada (art. 4 D.M. 564/1992).',
  'Fontane scintillanti e candele pirotecniche nei locali: quando sono «accensioni pericolose» (art. 703 c.p.).',
  'Rifiuto della prestazione (art. 187 Reg. TULPS): autorità che riceve il rapporto dopo Corte cost. 115/1995.',
  'Addetti alla sicurezza (art. 3 L. 94/2009): autorità che riceve il rapporto.'
);
