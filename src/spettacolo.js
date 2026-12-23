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

/* ══════════════════════════════════════════════════════════════════════
   APPROFONDIMENTO (v. 1.11): fattispecie del prontuario «Pubblico
   spettacolo» v. 1.2 che mancavano, con due campi in più per scheda:
     approf  [[titolo, [punti]]]   parte «Approfondimento»
     casi    [sentenze]            parte «Sentenze»
   Le sentenze non rilette sono segnate «da rileggere».
   ══════════════════════════════════════════════════════════════════════ */
const RIL = ' (da rileggere prima di citarla)';
const C_BROC = 'Massime lette su Brocardi';
const TESTO_NOPMR = ` NON E' AMMESSO IL PAGAMENTO IN MISURA RIDOTTA.`;
const CASS = {
  c3314:`Cass. pen. sez. I n. 3314/1997: il locale dove chiunque assiste comprando al botteghino tessera e biglietto è un luogo aperto al pubblico. È attività imprenditoriale in frode alla legge.`,
  c20268:`Cass. pen. sez. I n. 20268/2010: l'art. 681 c.p. si applica al club formalmente privato ma aperto a chiunque paghi la quota.`,
  c36647:`Cass. pen. sez. I n. 36647/2013: vale lo stesso per l'associazione sportiva, nel caso una palestra con sala da ballo. Basta un'apertura occasionale.`,
  c218:`Cass. pen. sez. I n. 218/2003: l'art. 681 c.p. si applica anche se la licenza manca del tutto, non è stata chiesta o è scaduta.`,
  c27633:`Cass. pen. sez. I n. 27633/2013: SCIA incompleta e non veritiera, perché descriveva solo lo stato di fatto. L'art. 681 c.p. è integrato.`,
  c13541:`Cass. pen. sez. I n. 13541/1998: dell'art. 666 c.p. risponde chi cura davvero l'organizzazione. Intestazione del locale e qualità di socio fondatore sono solo indizi.`,
  c6275:`Cass. pen. sez. I nn. 6275/1990 e 4663/1996: gli artt. 666 e 681 c.p. non si assorbono e possono concorrere.`,
  c25519:`Cass. pen. sez. I n. 25519/2005: l'art. 681 c.p. sussiste anche se manca la verifica prevista dall'art. 80 TULPS.`,
  c31571:`Cass. pen. sez. I n. 31571/2006: le autorizzazioni di polizia sono personali. Cedere una parte del locale ad altri non libera il gestore.`,
  c3128:`Cass. pen. sez. I n. 3128/2011: discoteca con avventori molto oltre il limite autorizzato. Il reato non richiede un pericolo effettivo.`,
  c43712:`Cass. pen. sez. I n. 43712/2015: risponde anche chi organizza la serata una sola volta e non per professione.`,
  c2196:`Cass. pen. n. 2196/1996: l'art. 681 c.p. si rivolge a «chiunque» apre o tiene aperto il luogo, non solo al gestore abituale.`,
  c34208:`Cass. pen. sez. I n. 34208/2015: persone oltre il limite della licenza. L'art. 681 c.p. concorre con gli artt. 46 e 55 D.Lgs. 81/2008.`,
  cs818:`Cons. Stato sez. V n. 818/2018: strumentazione professionale, DJ, molte persone richiamate dall'evento e pubblicità indicano un'attività imprenditoriale di spettacolo, non accessoria al bar. Il verbale della polizia municipale descriveva questi elementi.`,
  tarav:`TAR Campania, caso del Comune di Avellino: serate ogni giovedì, circa 70 posti fuori contro 25 dentro, due uscite di sicurezza ostruite, casse fissate al muro. Attività non occasionale e non accessoria.`
};
const M_666 = `Il Comune dispone sempre la cessazione dell'attività. Se il locale ha un altro titolo e la violazione è reiterata, dispone anche la chiusura fino a 7 giorni.`;
const A_666 = [`Verbale di ispezione di cose e luoghi, con rilievi fotografici (art. 13 L. 689/1981)`,`Verbale VV, senza indicare una misura ridotta`,`Trasmissione al SUAP per l'ordinanza-ingiunzione e la cessazione`];
const F_APPR = 'Prontuario «Pubblico spettacolo» v. 1.2, riscontrato su Normattiva il 23/12/2026';

VOCI.push(
{ id:'sp-bar', sez:'spett', sez2:['somm'], verbale:'VV', stato:'ok', rev:REV_SPETT,
  titolo:'Bar o ristorante che diventa locale da ballo o di spettacolo senza licenza',
  descr:`Il locale ha il titolo per la somministrazione, ma la serata con DJ, ballo o concerto è diventata l'attività principale. La musica accessoria è libera, lo spettacolo no. Si contesta descrivendo i fatti che mostrano la trasformazione del locale.`,
  violata:'ART. 68 TULPS', sanzionatoria:'ART. 666 C.1 C.P.', edittale:'€ 258 – € 1.549', pmr:NO_PMR, proventi:P_666,
  misure:M_666, atti:[...A_666,'Notizia di reato per l\'art. 681 c.p. se il locale non ha l\'agibilità'],
  verifiche:['Quanti consumano ai tavoli e quanti ballano o stanno davanti a chi si esibisce','Tavoli spostati, pista, pedana, consolle, luci di scena, casse fissate','Biglietto, consumazione obbligatoria, prezzi più alti del listino','Pubblicità della serata e cadenza: singola ricorrenza o appuntamento fisso','Presenze: oltre 100 persone l\'inquadramento va rivisto','Uscite libere e posti aggiunti all\'esterno'],
  testo:`ALL'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA', TITOLARE DI SOLO TITOLO PER LA SOMMINISTRAZIONE, SVOLGEVA IN MODO PREVALENTE UN TRATTENIMENTO CONSISTENTE IN ___ (BALLO / DJ SET / CONCERTO), CON N. ___ PERSONE, ___ (TAVOLI RIMOSSI / PISTA / CONSOLLE / BIGLIETTO), SENZA LA PRESCRITTA LICENZA O SCIA.`+TESTO_NOPMR,
  note:`Il nome del locale e i titoli mostrati non bastano a escludere lo spettacolo. Non basta nemmeno la sola presenza del DJ: servono più elementi insieme, descritti uno per uno.`,
  approf:[
    ['Quando la musica resta accessoria',['La somministrazione è prevalente: i clienti consumano ai tavoli','Non ci sono spazi o strutture dedicati allo spettacolo','L\'affollamento non cambia la disposizione del locale','La sala non supera 100 persone, limite delle regole antincendio per musica e karaoke']],
    ['Cosa indica lo spettacolo',['Palco, pedana o area da ballo, anche montati solo per la serata','Pubblico in piedi e afflusso legato all\'evento','Biglietto, consumazione obbligatoria o maggiorata','DJ con strumentazione professionale, luci di scena, macchina del fumo','Serata pubblicizzata e ripetuta, per esempio ogni giovedì','Tavoli e sedute aggiunti fuori oltre la capienza interna, uscite ostruite']],
    ['Dopo l\'abrogazione del 2012',['L\'art. 13 D.L. 5/2012 ha abrogato l\'art. 124 c.2 del Regolamento TULPS: i piccoli trattenimenti nei pubblici esercizi, senza ballo e senza allestimenti da spettacolo, sono liberi','Con ballo o allestimenti servono ancora licenza e agibilità','La singola ricorrenza, come l\'ultimo dell\'anno, è esente se resta accessoria e il locale non viene trasformato']]],
  casi:[CASS.cs818, CASS.tarav, `Cass. pen. sez. I n. 9371/1996: il karaoke organizzato, con la partecipazione del pubblico, è un trattenimento.`, `Cass. pen. sez. I nn. 3778/1994 e 2902/1994: televisore o musica registrata per i clienti non richiedono la licenza.`],
  norma:[N_68, N_666_1, N_666_3], fonte:'Art. 68 TULPS, art. 666 c.p., art. 13 D.L. 5/2012 ('+F_NORM+'). '+F_APPR },

{ id:'sp-discoteca', sez:'spett', verbale:'PG', stato:'ok', rev:REV_SPETT,
  titolo:'Discoteca o sala da ballo con un titolo mancante, scaduto o non corrispondente all\'attività',
  descr:`Una discoteca ha bisogno di più titoli insieme: licenza, agibilità, antincendio, impatto acustico, oltre a quelli per il bar interno. Ne basta uno mancante o inefficace per rendere irregolare l'esercizio. Ogni mancanza ha la sua sanzione: quella sull'agibilità è reato.`,
  violata:'ARTT. 68 E 80 TULPS', sanzionatoria:'ART. 681 C.P. (E ART. 666 C.P. SE MANCA LA LICENZA)', edittale:PENA_681, pmr:'— (reato)',
  proventi:'Notizia di reato alla Procura della Repubblica per l\'agibilità. Per la licenza, verbale VV e rapporto al Comune.',
  misure:'Sequestro preventivo d\'urgenza se c\'è un pericolo concreto e attuale. Segnalazione a Comune e Vigili del Fuoco.',
  atti:ATTI_681.concat('Un verbale VV distinto per ogni illecito amministrativo'),
  verifiche:['Licenza o SCIA dell\'art. 68: data, intestatario, attività autorizzata','Agibilità dell\'art. 80: capienza, prescrizioni, planimetria uguale al locale','SCIA antincendio e ultimo rinnovo','Documentazione di impatto acustico','Titolo per la somministrazione e notifica sanitaria, se c\'è il bar','Dopo le 24: etilometro all\'uscita e tabelle alcolemiche','Addetti alla sicurezza iscritti nell\'elenco del Prefetto','Suolo pubblico, se la fila o l\'area esterna sono attrezzate'],
  testo:'',
  approf:[
    ['Cosa contestare per ogni titolo',['Licenza mancante: art. 666 c.p., verbale VV senza misura ridotta','Agibilità mancante o locale modificato: art. 681 c.p., notizia di reato','Antincendio mancante: segnalazione a Vigili del Fuoco e Prefettura (art. 20 D.Lgs. 139/2006)','Impatto acustico mancante: art. 10 c.3 L. 447/1995, € 500 – € 20.000','Bar senza titolo: art. 149 c.2 L.R. 7/2020','Etilometro o tabelle mancanti: art. 6 D.L. 117/2007, € 300 – € 1.200']],
    ['Il locale è ancora quello verificato?',['Capienza effettiva entro quella autorizzata','Orari, tipo di serata e uso degli spazi uguali al titolo','Uscite, percorsi di fuga e presidi antincendio efficienti','Arredi, tendaggi, controsoffitti e scene coerenti con la verifica','Nessuna fiamma libera o articolo pirotecnico in sala']],
    ['Requisiti di chi gestisce',['Intestazione dei titoli e gestione effettiva','Cause ostative degli artt. 11 e 92 TULPS e del Codice antimafia: si verificano con il SUAP e la Questura','Titolo di soggiorno valido, se il gestore è cittadino di un Paese fuori dall\'Unione europea']]],
  casi:[CASS.c218, CASS.c25519, CASS.c31571, CASS.c6275],
  norma:[N_68, N_80, N_681, N_666_1], fonte:'Artt. 68 e 80 TULPS, artt. 666 e 681 c.p. ('+F_NORM+'). '+F_APPR },

{ id:'sp-fuori-limiti', sez:'spett', verbale:'VV', stato:'ver', rev:REV_SPETT,
  titolo:'Serata fuori dai limiti della licenza o della SCIA: altro locale, altra data, oltre l\'orario',
  descr:`Licenza e SCIA valgono solo per il locale e per il tempo indicati. Chi sposta la serata, la ripete in un'altra data o prosegue oltre l'orario lavora senza titolo per quella parte. La SCIA fino a 200 persone copre solo gli eventi che finiscono entro le ore 24.`,
  violata:'ARTT. 68 E 71 TULPS', sanzionatoria:'ART. 666 C.1 C.P.', edittale:'€ 258 – € 1.549', pmr:NO_PMR, proventi:P_666,
  misure:M_666, atti:[...A_666,'Copia della licenza o della SCIA mostrata'],
  verifiche:['Locale, data, orario e numero massimo di partecipanti scritti nel titolo','Ora del controllo e attività ancora in corso','Presenze contate: oltre 200 la SCIA non basta','Orario fissato come prescrizione di sicurezza: in quel caso valuta l\'art. 681 c.p.'],
  testo:`ALL'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA', SVOLGEVA UN TRATTENIMENTO CONSISTENTE IN ___, CON N. ___ PERSONE, FUORI DAI LIMITI DEL TITOLO MOSTRATO (LICENZA / SCIA PROT. ___ DEL ___), VALIDO PER ___ (LOCALE / DATA / ORARIO / N. MASSIMO DI PARTECIPANTI).`+TESTO_NOPMR,
  note:'L\'art. 71 fissa il limite, ma non ha una sanzione propria: considerare la serata priva di licenza è la lettura più lineare, da confermare con l\'ufficio.',
  norma:['Art. 71 TULPS: «Le licenze e le segnalazioni certificate di inizio attività, di cui negli articoli precedenti, sono valide solamente per il locale e per il tempo in esse indicati.»', N_68_SCIA, N_666_1, N_666_3],
  fonte:'Artt. 68, 69 e 71 TULPS, art. 666 c.p. ('+F_NORM+')' },

{ id:'sp-temporaneo', sez:'spett', verbale:'VV', stato:'ok', rev:REV_SPETT,
  titolo:'Evento o spettacolo temporaneo senza SCIA o licenza (piazza, cortile, area privata, locale in prestito)',
  descr:`Anche l'evento di una sera ha bisogno del titolo, se è organizzato nell'esercizio di un'impresa e aperto al pubblico. Fino a 200 persone ed entro le 24 basta la SCIA con la relazione del tecnico, negli altri casi serve la licenza. Si contesta all'organizzatore.`,
  violata:'ART. 68 TULPS (ART. 69 PER I PICCOLI TRATTENIMENTI)', sanzionatoria:'ART. 666 C.1 C.P.', edittale:'€ 258 – € 1.549', pmr:NO_PMR, proventi:P_666,
  misure:M_666, atti:[...A_666,'Notizia di reato per l\'art. 681 c.p. se mancano agibilità o relazione del tecnico e il luogo la richiede'],
  verifiche:['SCIA o licenza con luogo, data, orario e numero massimo di spettatori','Relazione del tecnico abilitato, fino a 200 persone','Transenne, pareti o strutture per il pubblico: di norma serve la verifica del luogo','Idoneità statica di palchi, pedane, tribune e tensostrutture','Dichiarazione di conformità degli impianti elettrici','Estintori, uscite e percorsi coerenti con la capienza','Somministrazione temporanea: SCIA dedicata','Occupazione di suolo pubblico e titolo acustico'],
  testo:`ALL'ATTO DEL CONTROLLO, ALLE ORE ___, IN ___ (PIAZZA / CORTILE / AREA PRIVATA / LOCALE), ORGANIZZAVA UN EVENTO TEMPORANEO APERTO AL PUBBLICO CONSISTENTE IN ___, CON N. ___ PERSONE E CON ___ (PALCO / PEDANA / IMPIANTO AUDIO / TRANSENNE), SENZA AVER PRESENTATO LA PRESCRITTA SCIA NE' ESSERE IN POSSESSO DELLA LICENZA.`+TESTO_NOPMR,
  approf:[
    ['Quando il luogo va verificato',['Se ci sono attrezzature per il pubblico, oppure transenne o pareti che delimitano l\'area','Oltre 200 persone interviene la commissione di vigilanza, fino a 200 basta la relazione del tecnico','Allestimento uguale già dichiarato agibile da non più di due anni nello stesso Comune: non occorre una nuova verifica, salvo che il luogo la richieda (art. 141 Reg. TULPS)']],
    ['Quando è fuori dalle regole antincendio dei locali',['Piazze e aree urbane senza strutture destinate allo stazionamento del pubblico: sono escluse dal D.M. 19/8/1996, anche con palco per gli artisti e amplificazione in aree non accessibili','Restano da mostrare idoneità statica delle strutture, conformità degli impianti elettrici e mezzi antincendio']],
    ['Spettacolo in un\'area annessa a un locale',['Per il Trib. Genova 27/1/2017 lo spettacolo occasionale in un\'area aperta annessa non integra l\'art. 681 c.p.'+RIL]]],
  casi:[CASS.c43712, CASS.c2196, CASS.c31571],
  norma:[N_68, N_68_SCIA, N_141, N_666_1, N_666_3], fonte:'Artt. 68 e 69 TULPS, art. 141 R.D. 635/1940, art. 666 c.p. ('+F_NORM+'), D.M. 19/8/1996. '+F_APPR },

{ id:'sp-dal-vivo', sez:'spett', verbale:'VV', stato:'ver', rev:REV_SPETT,
  titolo:'Spettacolo dal vivo con SCIA semplificata (fino a 2.000 persone) senza averne i requisiti',
  descr:`La SCIA semplificata vale per teatro, musica, danza, musical e proiezioni, tra le 8 e l'1, fino a 2.000 partecipanti. Non copre la serata in cui è il pubblico a ballare, i luoghi vincolati e gli eventi divisi in tante SCIA. Fuori da questi casi servono licenza e agibilità ordinarie.`,
  violata:'ART. 68 TULPS – ART. 7 CC. 2 E SS. D.L. 201/2024', sanzionatoria:'ART. 666 C.1 C.P.', edittale:'€ 258 – € 1.549', pmr:NO_PMR, proventi:P_666,
  misure:M_666+' Il Comune può vietare la prosecuzione entro 60 giorni dalla SCIA.',
  atti:[...A_666,'Copia della SCIA e della relazione tecnica','Notizia di reato per l\'art. 681 c.p. se manca la relazione sulla sicurezza'],
  verifiche:['Il pubblico assiste o balla?','Orario tra le 8 e l\'1 del giorno dopo','Numero massimo di partecipanti, luogo e orario scritti nella SCIA','Relazione di un tecnico iscritto all\'albo','Vincoli ambientali, paesaggistici o culturali del luogo','SCIA ripetute ogni sera per lo stesso evento','Provvedimento di divieto di prosecuzione già notificato'],
  testo:`ALL'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA', SVOLGEVA UN TRATTENIMENTO CONSISTENTE IN ___, CON N. ___ PERSONE, MOSTRANDO LA SCIA PROT. ___ DEL ___ PER SPETTACOLO DAL VIVO, NON IDONEA IN QUANTO ___ (IL PUBBLICO BALLAVA / ORARIO OLTRE LE 01:00 / LUOGO VINCOLATO), E SENZA ALTRA LICENZA.`+TESTO_NOPMR,
  note:'La SCIA è stata presentata: descrivi bene perché non copre quell\'attività e segnala al SUAP. Con un divieto di prosecuzione già notificato la mancanza del titolo è chiara.',
  approf:[
    ['Cosa deve contenere la SCIA',['Numero massimo di partecipanti, luogo e orario','Dichiarazioni sostitutive','Relazione tecnica sulla rispondenza alle regole del Ministero dell\'Interno','Documentazione sulle misure di sicurezza']],
    ['Casi esclusi',['Serata in cui il pubblico balla (circolare Min. Interno n. 15015 del 7/5/2024)','Luoghi con vincoli ambientali, paesaggistici o culturali','Casi degli artt. 142 e 143 Reg. TULPS, compresi i locali sopra le soglie della commissione provinciale','Rassegna su più giorni: una SCIA per ciascun evento (circolare n. 24547 del 17/7/2024, da rileggere)']]],
  norma:['Art. 7 D.L. 201/2024, c. 2-ter: l\'attività «può essere iniziata dalla data della presentazione della segnalazione».','Art. 7 D.L. 201/2024, c. 2-quater: il Comune, se mancano i requisiti, interviene «nel termine di sessanta giorni dal ricevimento della segnalazione».', N_666_1, N_666_3],
  fonte:'Art. 7 D.L. 201/2024, come modificato dall\'art. 34 L. 182/2025, art. 666 c.p. ('+F_NORM+')' },

{ id:'sp-piccoli', sez:'spett', verbale:'VV', stato:'ver', rev:REV_SPETT,
  titolo:'Piccoli trattenimenti per mestiere, esposizioni o musica all\'aperto senza licenza o SCIA (art. 69)',
  descr:`Chi per mestiere dà trattenimenti al pubblico, espone rarità o animali, o fa ascoltare musica all'aperto ha bisogno della licenza dell'art. 69, o della SCIA fino a 200 persone entro le 24. Nei bar i piccoli trattenimenti senza ballo né palco sono liberi; fuori dal locale, per esempio in piazza, no.`,
  violata:'ART. 69 TULPS', sanzionatoria:'ART. 666 C.1 C.P.', edittale:'€ 258 – € 1.549', pmr:NO_PMR, proventi:P_666,
  misure:M_666, atti:A_666,
  verifiche:['Attività svolta per mestiere, non in modo amatoriale','Luogo: dentro il pubblico esercizio o all\'aperto','Occupazione di suolo pubblico','Artista di strada: prima controlla la sezione Arte di strada'],
  testo:`ALL'ATTO DEL CONTROLLO, ALLE ORE ___, IN LUOGO PUBBLICO / APERTO AL PUBBLICO, DAVA PER MESTIERE UN TRATTENIMENTO CONSISTENTE IN ___ (AUDIZIONE ALL'APERTO / ESPOSIZIONE / GIOCO), CON N. ___ PERSONE PRESENTI, SENZA AVER PRESENTATO LA PRESCRITTA SCIA NE' ESSERE IN POSSESSO DELLA LICENZA.`+TESTO_NOPMR,
  note:'L\'art. 666 c.p. punisce «spettacoli o trattenimenti di qualsiasi natura» senza licenza: per l\'art. 69 il collegamento va confermato con l\'ufficio. Per gli artisti di strada valgono le regole del Comune.',
  norma:['Art. 69 TULPS: «Senza licenza dell\'autorità locale di pubblica sicurezza è vietato dare, anche temporaneamente, per mestiere, pubblici trattenimenti, esporre alla pubblica vista rarità, persone, animali, gabinetti ottici o altri oggetti di curiosità, ovvero dare audizioni all\'aperto.»', N_68_SCIA, N_666_1, N_666_3],
  fonte:'Art. 69 TULPS, art. 666 c.p. ('+F_NORM+')' },

{ id:'sp-scia-falsa', sez:'spett', verbale:'PG', stato:'ver', rev:REV_SPETT,
  titolo:'SCIA di spettacolo o relazione tecnica falsa, o che non indica capienza e vie di fuga',
  descr:`La relazione del tecnico sostituisce la verifica della commissione: se è falsa o vuota, la sicurezza del locale non è stata verificata. La falsità è un reato autonomo. La relazione che descrive solo lo stato dei luoghi, senza capienza e vie di fuga, porta all'art. 681 c.p.`,
  violata:'ART. 19 L. 241/1990 – ART. 80 TULPS', sanzionatoria:'ART. 19 C.6 L. 241/1990 – ART. 681 C.P.',
  edittale:'Falsità: reclusione da 1 a 3 anni. Art. 681 c.p.: arresto fino a 6 mesi e ammenda non inferiore a € 103', pmr:'— (reato)',
  proventi:'Notizia di reato alla Procura della Repubblica.',
  misure:'Segnalazione al SUAP, che può sospendere o vietare l\'attività (art. 19 c.3 L. 241/1990).',
  atti:['Copia integrale di SCIA, relazione e planimetria','Annotazione di P.G. con il confronto tra dichiarato e trovato','Comunicazione della notizia di reato alla Procura','Nota al SUAP'],
  verifiche:['Capienza, uscite e percorsi scritti nella relazione','Stato reale: misure, porte, impianti, allestimenti','Firma e iscrizione all\'albo del tecnico','Data della relazione: precedente a modifiche del locale?'],
  testo:'',
  note:'Relazione incompleta e relazione falsa sono casi diversi: la falsità va provata. La punizione vale «ove il fatto non costituisca più grave reato»: la qualificazione spetta al P.M.',
  casi:[CASS.c27633, `Cass. pen. sez. IV, 19/10/2018: la SCIA semplifica, ma non esime l'amministrazione dai controlli${RIL}.`],
  norma:['Art. 19 c.6 L. 241/1990: chi, «nelle dichiarazioni o attestazioni o asseverazioni che corredano la segnalazione di inizio attività, dichiara o attesta falsamente l\'esistenza dei requisiti o dei presupposti di cui al comma 1 è punito con la reclusione da uno a tre anni».', N_141, N_681,'Art. 20 c.2 D.Lgs. 139/2006: per i fatti non veri nella SCIA antincendio, reclusione da tre mesi a tre anni e multa da € 103 a € 516.'],
  fonte:'Art. 19 L. 241/1990, art. 681 c.p., art. 20 D.Lgs. 139/2006 ('+F_NORM+'). '+C_BROC },

{ id:'sp-lavoro', sez:'spett', verbale:'PG', stato:'ver', rev:REV_SPETT,
  titolo:'Troppe persone o vie di fuga ingombre: violazione delle regole antincendio sul lavoro',
  descr:`Nel locale lavorano camerieri, DJ e addetti: il datore di lavoro deve prevenire l'incendio e proteggerli. Superare il limite di persone o ingombrare le uscite può violare, oltre all'art. 681 c.p., anche il Testo unico sulla sicurezza. Le due violazioni concorrono.`,
  violata:'ART. 46 C.2 D.LGS. 81/2008', sanzionatoria:'ART. 55 C.5 LETT. C) D.LGS. 81/2008',
  edittale:'Arresto da 2 a 4 mesi o ammenda da € 1.200 a € 5.200, importi da rivalutare', pmr:'— (reato)',
  proventi:'Notizia di reato alla Procura della Repubblica. La contestazione tecnica spetta a Vigili del Fuoco, ASL e Ispettorato del lavoro.',
  misure:'Segnalazione immediata a Vigili del Fuoco e ASL per la prescrizione.',
  atti:['Annotazione di P.G. con presenze, uscite e personale al lavoro','Segnalazione a Vigili del Fuoco, ASL e Ispettorato del lavoro','Comunicazione della notizia di reato, insieme a quella per l\'art. 681 c.p.'],
  verifiche:['Chi è il datore di lavoro e chi lavora in quel momento','Capienza autorizzata e presenze contate','Uscite e percorsi: ingombri, porte chiuse','Piano di emergenza, se ci sono più di 50 persone','Addetti antincendio presenti'],
  testo:'',
  note:'Gli importi del D.Lgs. 81/2008 sono rivalutati ogni cinque anni: quelli indicati sono del testo base. Chiedi l\'importo aggiornato all\'Ispettorato.',
  casi:[CASS.c34208, CASS.c3128],
  norma:['Art. 46 c.2 D.Lgs. 81/2008: «Nei luoghi di lavoro soggetti al presente decreto legislativo devono essere adottate idonee misure per prevenire gli incendi e per tutelare l\'incolumità dei lavoratori.»','Art. 55 c.5 lett. c) D.Lgs. 81/2008: «arresto da due a quattro mesi o con l\'ammenda da 1.200 a 5.200 euro».'],
  fonte:'Artt. 46 e 55 D.Lgs. 81/2008 ('+F_NORM+'). Cass. 34208/2015 letta su Olympus' },

{ id:'sp-circolo-agib', sez:'spett', verbale:'PG', stato:'ok', rev:REV_SPETT,
  titolo:'Circolo aperto di fatto a tutti con serate da ballo, senza agibilità',
  descr:`Se nel circolo entra chiunque paghi, la sala da ballo è un luogo di pubblico trattenimento e deve avere l'agibilità. Tenerla aperta senza è reato, anche per una sola serata e anche se il circolo ha statuto e affiliazione. Si contesta insieme all'art. 666 c.p., che riguarda la licenza.`,
  violata:'ART. 80 TULPS', sanzionatoria:'ART. 681 C.P.', edittale:PENA_681, pmr:'— (reato)',
  proventi:'Notizia di reato alla Procura della Repubblica. L\'oblazione non è ammessa.',
  misure:'Sequestro preventivo d\'urgenza (art. 321 c.p.p.) se la serata in corso mette in pericolo le persone: sala affollata, uscite assenti o chiuse.',
  atti:[...ATTI_681,'Verbale VV distinto per l\'art. 666 c.p.'],
  verifiche:['Prova dell\'accesso libero: come entrano i non soci, chi fa la tessera e in quanto tempo','Presenze contate e confronto con il libro soci','Agibilità, relazione tecnica, capienza','Pista, consolle, luci, guardaroba, casse','Legale rappresentante e organizzatore effettivo della serata'],
  testo:'',
  note:'Prima va provato che il circolo è aperto a tutti: senza quella prova cade anche il reato. Un circolo vero, che riserva la serata ai propri soci, non è un locale di pubblico spettacolo.',
  approf:[
    ['Cosa scrivere nell\'annotazione',['Ora e modo in cui sei entrato, e cosa ti è stato chiesto all\'ingresso','Quanti hanno fatto la tessera davanti a te, pagando quanto','Dichiarazioni degli avventori, una per una','Numero dei presenti e numero dei soci nel libro','Stato di uscite, impianti e sala, con fotografie']],
    ['Quando il sequestro d\'urgenza si regge',['C\'è un fatto qualificabile come art. 681 c.p.','Lasciare il locale aperto protrae o aggrava il pericolo','Non si può attendere il giudice perché la serata è in corso','Il P.M. riceve gli atti entro 48 ore e chiede la convalida entro altre 48']]],
  casi:[CASS.c20268, CASS.c36647, CASS.c3314, CASS.c218, CASS.c6275],
  norma:[N_80, N_681, N_141], fonte:'Art. 80 TULPS, art. 681 c.p. ('+F_NORM+'). '+C_BROC+'. '+F_APPR },

{ id:'sp-circolo-ospiti', sez:'spett', verbale:'VV', stato:'ok', rev:REV_SPETT,
  titolo:'Circolo che apre la serata a non soci con invito, senza licenza',
  descr:`Il circolo è vero, ma alla serata partecipano anche non soci con un invito. La licenza serve quando il numero degli invitati, o altre circostanze, fanno perdere al trattenimento il carattere privato. Qualche ospite dei soci non basta.`,
  violata:'ART. 68 TULPS – ART. 118 R.D. 635/1940', sanzionatoria:'ART. 666 C.1 C.P.', edittale:'€ 258 – € 1.549', pmr:NO_PMR, proventi:P_666,
  misure:M_666, atti:[...A_666,'Copia degli inviti e del libro soci','Dichiarazioni di alcuni invitati'],
  verifiche:['Quanti sono i soci e quanti gli invitati','Come sono stati distribuiti gli inviti: persona per persona, sui social, all\'ingresso','Pagamento chiesto agli invitati','Agibilità del locale: se manca, vedi l\'art. 681 c.p.'],
  testo:`ALL'ATTO DEL CONTROLLO, ALLE ORE ___, NELLA SEDE DEL CIRCOLO ORGANIZZAVA UN TRATTENIMENTO CONSISTENTE IN ___, CON N. ___ PERSONE, DI CUI N. ___ NON SOCI AMMESSI CON INVITO ___ (DISTRIBUITO SUI SOCIAL / ALL'INGRESSO), TALI DA ESCLUDERE IL CARATTERE PRIVATO, SENZA LA PRESCRITTA LICENZA O SCIA.`+TESTO_NOPMR,
  note:'La norma non fissa un numero di invitati: descrivi numero, modo di distribuzione e pagamento.',
  norma:['Art. 118 Reg. TULPS (R.D. 635/1940): la licenza dell\'art. 68 serve «anche per i circoli privati a cui si acceda da non soci con biglietto d\'invito, quando, per il numero delle persone invitate, o per altre circostanze, sia da escludere il carattere privato della rappresentazione o del trattenimento».', N_68, N_666_1, N_666_3],
  fonte:'Art. 118 R.D. 635/1940, art. 68 TULPS, art. 666 c.p. ('+F_NORM+')' },

{ id:'sp-circolo-nonsoci', sez:'spett', sez2:['somm'], verbale:'VV', stato:'ver', rev:REV_SPETT,
  titolo:'Circolo che serve cibi e bevande a chi non è socio',
  descr:`Il titolo del circolo vale per la somministrazione ai soli soci. Se il bar serve chiunque entra, l'attività è quella di un normale pubblico esercizio e serve il titolo ordinario. Si contesta accertando almeno un cliente non socio e le modalità del servizio.`,
  violata:'ART. 91 C.1 L.R. 7/2020 – ARTT. 2 E 3 D.P.R. 235/2001', sanzionatoria:'ART. 149 C.2 L.R. 7/2020',
  edittale:'€ 2.500 – € 15.000', pmr:'€ 5.000 — doppio del minimo', proventi:P_COMUNE,
  misure:'Il Comune ordina la cessazione della somministrazione al pubblico.',
  atti:['Verbale VV','Dichiarazioni dei clienti non soci','Relazione al SUAP'],
  verifiche:['Tessera di chi sta consumando, con data di rilascio','Scontrini, listino e POS come in un bar','Insegna esterna o ingresso diretto dalla strada','Titolo del circolo e suo contenuto'],
  testo:`ALL'ATTO DEL CONTROLLO, ALLE ORE ___, IN PIENA ATTIVITA', NELLA SEDE DEL CIRCOLO, IN POSSESSO DI TITOLO PER LA SOMMINISTRAZIONE AI SOLI SOCI, SOMMINISTRAVA ALIMENTI E BEVANDE (___) A N. ___ PERSONE NON SOCIE, SENZA ESSERE IN POSSESSO DEL TITOLO ABILITATIVO PER LA SOMMINISTRAZIONE AL PUBBLICO.`,
  note:'Da chiarire con il SUAP se applicare l\'art. 149 c.2 L.R. 7/2020 o l\'art. 10 L. 287/1991: gli importi sono gli stessi.',
  norma:['Artt. 2 e 3 D.P.R. 235/2001: la somministrazione è svolta «a favore dei rispettivi associati presso la sede ove sono svolte le attività istituzionali».', N_149_2],
  fonte:'D.P.R. 235/2001 ('+F_NORM+'), L.R. Campania 7/2020 (testo già riscontrato nella scheda sulla somministrazione)' },

{ id:'sp-pericolo', sez:'spett', verbale:'—', stato:'ok', rev:REV_SPETT,
  titolo:'Locale con risse, disordini o ritrovo di persone pericolose: segnalazione al Questore',
  descr:`Quando in un locale avvengono tumulti o gravi disordini, o il locale è ritrovo abituale di persone pericolose, il Questore può sospendere la licenza. La polizia municipale non sospende: raccoglie i fatti e li segnala, con date e interventi.`,
  violata:'ART. 100 TULPS', sanzionatoria:'', edittale:'—', pmr:'—',
  proventi:'Questore di Napoli. Se i fatti si ripetono, la licenza può essere revocata.',
  misure:'Sospensione disposta dal Questore, di regola fino a 15 giorni, salvo esigenze motivate di ordine e sicurezza pubblica (art. 9 c.3 L. 287/1991).',
  atti:['Relazione di servizio con date, ore e fatti','Elenco degli interventi e dei verbali già fatti sul locale','Segnalazione alla Questura e, per conoscenza, al SUAP'],
  verifiche:['Risse, aggressioni, spaccio, minori con alcolici: fatti precisi, non impressioni','Interventi precedenti e loro frequenza','Collegamento dei fatti con il locale e non solo con la strada','Condizioni di sicurezza: affollamento, uscite, addetti'],
  testo:'',
  note:'È una misura di prevenzione, non una sanzione: può essere adottata anche se il gestore non ha colpe. Si aggiunge ai verbali, non li sostituisce.',
  norma:['Art. 100 TULPS: «il questore può sospendere la licenza di un esercizio, anche di vicinato, nel quale siano avvenuti tumulti o gravi disordini, o che sia abituale ritrovo di persone pregiudicate o pericolose o che, comunque, costituisca un pericolo per l\'ordine pubblico, per la moralità pubblica e il buon costume o per la sicurezza dei cittadini».'],
  fonte:'Art. 100 TULPS, art. 9 c.3 L. 287/1991 ('+F_NORM+')' },

{ id:'sp-rumore-limiti', sez:'acu', sez2:['spett'], verbale:'VV', stato:'ver', rev:REV_SPETT,
  titolo:'Musica o impianti oltre i valori limite di rumore, accertati con misurazione',
  descr:`Il locale o l'evento supera i limiti di emissione o di immissione fissati dalla legge. Serve una misurazione fatta da tecnici competenti: l'ascolto degli agenti non basta. Se manca solo il titolo acustico, si usa la scheda sull'attività senza nulla osta.`,
  violata:'ART. 2 C.1 L. 447/1995', sanzionatoria:'ART. 10 C.2 L. 447/1995',
  edittale:'€ 1.000 – € 10.000', pmr:'€ 2.000 — doppio del minimo',
  proventi:'Autorità da riscontrare. Le somme vanno al bilancio dello Stato e tornano in parte a Comuni e agenzie per l\'ambiente (art. 10 c.4 L. 447/1995).',
  misure:'Il Sindaco può ordinare misure urgenti di riduzione del rumore (art. 9 L. 447/1995).',
  atti:['Richiesta di misurazione all\'ARPAC','Verbale VV, sulla base della relazione tecnica','Segnalazione al Comune per i provvedimenti'],
  verifiche:['Relazione dell\'ARPAC con valori misurati, limite e punto di misura','Zona della classificazione acustica','Sorgente del rumore, orario e data'],
  testo:`ALL'ATTO DEL CONTROLLO, ALLE ORE ___, IN PIENA ATTIVITA', NELL'ESERCIZIO DI ___ (IMPIANTO DI DIFFUSIONE SONORA / MUSICA DAL VIVO), SUPERAVA I VALORI LIMITE DI RUMORE: VALORE MISURATO ___ DB(A), LIMITE ___ DB(A), CLASSE ACUSTICA ___, COME DA RELAZIONE TECNICA DELL'ARPAC N. ___ DEL ___.`,
  norma:['Art. 10 c.2 L. 447/1995: chi, «nell\'esercizio o nell\'impiego di una sorgente fissa o mobile di emissioni sonore, supera i valori limite di cui all\'articolo 2, comma 1 […] è punito con la sanzione amministrativa del pagamento di una somma da 1.000 euro a 10.000 euro».'],
  fonte:'Artt. 2, 9 e 10 L. 447/1995 ('+F_NORM+')' },

{ id:'sp-rumore-ordinanza', sez:'acu', sez2:['spett'], verbale:'VV', stato:'ver', rev:REV_SPETT,
  titolo:'Mancato rispetto dell\'ordinanza del Sindaco che limita il rumore del locale',
  descr:`Il Sindaco, per ragioni urgenti di salute, può imporre al singolo locale di ridurre o fermare la musica. Si contesta quando l'ordinanza è stata notificata e non viene rispettata. È diversa dalle ordinanze generali sulla movida.`,
  violata:'ART. 9 L. 447/1995', sanzionatoria:'ART. 10 C.1 L. 447/1995',
  edittale:'€ 2.000 – € 20.000', pmr:'€ 4.000 — doppio del minimo',
  proventi:'Autorità da riscontrare. Le somme vanno al bilancio dello Stato e tornano in parte a Comuni e agenzie per l\'ambiente (art. 10 c.4 L. 447/1995).',
  misure:'Nuova segnalazione al Comune. Le violazioni ripetute contano come abuso del titolo (art. 10 TULPS).',
  atti:['Verbale VV','Copia dell\'ordinanza e della notifica'],
  verifiche:['Numero, data e notifica dell\'ordinanza','Prescrizione non rispettata e orario','Base legale dell\'ordinanza: art. 9 L. 447/1995 o altra norma'],
  testo:`ALL'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA', NON OTTEMPERAVA ALL'ORDINANZA SINDACALE N. ___ DEL ___, NOTIFICATA IL ___, ADOTTATA AI SENSI DELL'ART. 9 L. 447/1995, IN QUANTO ___ (MUSICA IN CORSO / IMPIANTO ATTIVO OLTRE LE ORE ___).`,
  note:'Resta salvo l\'art. 650 c.p.: valuta la notizia di reato.',
  norma:['Art. 10 c.1 L. 447/1995: «Fatto salvo quanto previsto dall\'articolo 650 del codice penale, chiunque non ottempera al provvedimento legittimamente adottato dall\'autorità competente ai sensi dell\'articolo 9, è punito con la sanzione amministrativa del pagamento di una somma da 2.000 euro a 20.000 euro.»'],
  fonte:'Artt. 9 e 10 L. 447/1995 ('+F_NORM+')' }
);

/* approfondimenti sulle schede già presenti */
const appr = (id, x) => { const v = VOCI.find(y => y.id === id); if (!v) throw new Error('scheda mancante: '+id); Object.assign(v, x); };
appr('sp-senza-licenza', {
  descr:`Chi organizza, nell'esercizio di un'impresa, balli, spettacoli o trattenimenti in un luogo pubblico o aperto al pubblico deve avere la licenza, o la SCIA nei casi in cui la sostituisce. Si contesta a chi organizza davvero la serata. Per bar, eventi di una sera e circoli ci sono schede dedicate.`,
  approf:[
    ['Quando la violazione c\'è',['La serata è iniziata: la sola pubblicità di un evento non svolto non basta','L\'accertamento può avvenire anche dopo, con fotografie, post e testimoni','Contestazione non immediata: notifica entro 90 giorni, 360 per chi risiede all\'estero (art. 14 L. 689/1981)','È un illecito che dura finché dura la serata']],
    ['A chi si contesta',['A chi cura l\'organizzazione: l\'intestazione del locale è solo un indizio','Il titolare del bar può non essere l\'organizzatore: accertalo con contratti, pagamenti e dichiarazioni','Obbligato in solido: chi ha la proprietà o il godimento del locale, e l\'impresa (art. 6 L. 689/1981)','I presenti possono essere sentiti sui fatti']],
    ['Quando si chiude il locale',['La cessazione dell\'attività senza licenza è sempre disposta','La chiusura fino a 7 giorni riguarda il locale con un altro titolo: serve la reiterazione, cioè una violazione della stessa indole nei cinque anni (art. 8-bis L. 689/1981)','Con licenza negata, revocata o sospesa la chiusura scatta già la prima volta']],
    ['Limite costituzionale',['La licenza non serve per i trattenimenti in luogo aperto al pubblico non organizzati in forma di impresa (Corte cost. n. 56/1970)','Per le feste in luogo solo esposto al pubblico vedi Corte cost. n. 142/1967'+RIL]]],
  casi:[CASS.c13541, `Cass. pen. sez. I n. 10610/1997: serve la licenza per la musica dal vivo organizzata da un albergo nella propria attività d'impresa.`, `Cass. pen. sez. I n. 9371/1996: è trattenimento ogni riunione a scopo di divertimento a cui il pubblico partecipa attivamente, karaoke compreso.`, `Cass. pen. sez. I n. 3778/1994: il televisore nel bar non richiede la licenza.`, CASS.c6275] });
appr('sp-licenza-negata', { approf:[['Perché è più grave',['Il Comune ha già valutato e detto no: la sanzione sale a € 413 – € 2.478','La chiusura fino a 7 giorni si applica già alla prima violazione, se il locale ha un altro titolo']],['SCIA vietata',['Se il SUAP ha vietato la prosecuzione, l\'attività resta senza titolo','Il comma 2 parla di licenza negata, revocata o sospesa: per la SCIA vietata la contestazione più prudente è il comma 1']]] });
appr('sp-agibilita', {
  approf:[
    ['Cosa protegge',['L\'art. 666 riguarda l\'ordine pubblico, l\'art. 681 l\'incolumità delle persone: per questo si contestano insieme','Vale per ogni luogo di pubblico spettacolo, non solo dove si balla','Basta una sola apertura e risponde chiunque apre o tiene aperto il luogo']],
    ['Chi verifica il locale',['Fino a 200 persone: relazione di un tecnico iscritto all\'albo, che sostituisce parere e verifiche','Oltre 200: commissione comunale di vigilanza','Oltre 1.300 per cinema, teatri e spettacoli viaggianti, oltre 5.000 per gli altri locali: commissione provinciale','Il parere della commissione viene prima della licenza ed è scritto e collegiale']],
    ['Non sostituiscono l\'agibilità',['SCIA di somministrazione','Licenza temporanea','Sola idoneità statica','SCIA antincendio']]],
  casi:[CASS.c218, CASS.c25519, CASS.c27633, CASS.c43712, CASS.c2196, CASS.c31571, `Cass. pen. sez. I n. 383/1999: il parere della commissione è presupposto necessario della licenza${RIL}.`] });
appr('sp-prescrizioni', {
  approf:[
    ['Come si documenta il sovraffollamento',['Capienza scritta nell\'agibilità, con copia del documento','Conteggio dei presenti: metodo, ora di inizio e di fine, chi ha contato','Biglietti venduti, contapersone, elenco degli ingressi','Se manca la capienza: superficie utile per 1,2 nelle sale da ballo, per 0,7 nei locali di trattenimento','Fotografie della sala, delle uscite e dei percorsi']],
    ['Il valore di 2 persone per metro quadro',['Riguarda le manifestazioni all\'aperto (circolare Min. Interno 18/7/2018, da rileggere), non i locali al chiuso']],
    ['Quale prescrizione è stata violata',['Capienza, uscite, impianti, strutture, piano di sicurezza: art. 681 c.p.','Pulizia dell\'area, riapertura della strada: art. 17 TULPS, scheda separata','La prescrizione della commissione deve essere riportata nella licenza o in un\'ordinanza']]],
  casi:[CASS.c3128, CASS.c34208, CASS.c31571, `Cass. pen. sez. I nn. 40678/2023 e 38867/2024: le indicazioni della commissione valgono se riportate nella licenza.`] });
appr('sp-circolo', {
  approf:[
    ['Gli indizi più forti',['Tessera data all\'ingresso insieme al biglietto, senza domanda né ammissione','Serata pubblicizzata a tutti: social, volantini, siti di biglietti','Locale da ballo vero e proprio: pista, consolle, luci, guardaroba, più casse','Molti accessi: la circolare del 30/4/1996 usa come riferimento la capienza oltre 100 posti']],
    ['Gli altri indizi',['Insegne, totem o vetrofanie esterne','Ingresso diretto dalla strada','Cassa a vista, listino, POS e consumazioni maggiorate','Assemblee mai tenute, libro soci incompleto, delibere mancanti','Quota simbolica o tessera valida una sera','DJ, baristi e addetti pagati a fattura o in nero','Bar o serate affidati a terzi','Diritti SIAE non versati o serata dichiarata come evento pubblico']],
    ['Quanti ne servono',['La legge non fissa un numero','Un solo indizio ben provato può essere decisivo, ma più elementi insieme reggono meglio','Se il libro riporta 50 soci e in sala ci sono 300 persone, scrivi i due numeri nel verbale']],
    ['Cosa si contesta',['Licenza mancante: questa scheda, art. 666 c.p.','Agibilità mancante: art. 681 c.p., scheda dedicata','Bar aperto a tutti: titolo per la somministrazione al pubblico','Segnalazioni a Guardia di Finanza, Ispettorato del lavoro, SIAE e Vigili del Fuoco']]],
  casi:[CASS.c3314, CASS.c20268, CASS.c36647, CASS.c13541, `Cons. Stato sez. V n. 204/1998: nome di circolo culturale e tessera non escludono l'attività d'impresa${RIL}.`, `TAR Lombardia-Brescia sez. II, 10/12/2012: legittima la diffida a non superare 100 persone senza il parere della commissione${RIL}.`],
  note:'Un circolo vero, con ingresso ai soli soci ammessi secondo lo statuto, non rientra in questa scheda. In fondo alla sezione trovi il confronto completo, come si svolge l\'accertamento e le domande agli avventori.' });
appr('sp-circolo-somm', { approf:[
    ['Quale titolo serve',['Circolo aderente a un ente nazionale riconosciuto: SCIA con atto costitutivo o statuto (art. 2 D.P.R. 235/2001)','Circolo non aderente: autorizzazione del Comune (art. 3)','La domanda si considera accolta dopo 45 giorni senza diniego (art. 3 c.6)']],
    ['Cosa deve garantire lo statuto',['Rapporto associativo effettivo','Esclusione espressa della partecipazione temporanea: la «tessera serata» è contraria','Variazioni comunicate subito al Comune']],
    ['Gestione a terzi',['Il terzo che gestisce il bar deve avere i requisiti per la somministrazione','Chiedi il contratto di gestione']]] });

/* schede di altre sezioni collegate alla serata */
['sab-noscia','notifica-san','acu-a','acu-b','rpu-quiete','cp-659'].forEach(id => { const v = VOCI.find(x => x.id === id); if (!v) throw new Error('scheda mancante: '+id); v.sez2 = [...(v.sez2||[]), 'spett']; });

/* ordine e titoletti dell'elenco */
const GRUPPI_SPETT = [
  ['Licenza o SCIA (artt. 68 e 69 TULPS)', ['sp-senza-licenza','sp-bar','sp-temporaneo','sp-dal-vivo','sp-fuori-limiti','sp-licenza-negata','sp-piccoli']],
  ['Agibilità e sicurezza (art. 80 TULPS, art. 681 c.p.)', ['sp-agibilita','sp-prescrizioni','sp-discoteca','sp-scia-falsa','sp-antincendio','sp-lavoro','sp-fiamme','sp-prescr-interesse']],
  ['Circoli privati', ['sp-circolo','sp-circolo-agib','sp-circolo-ospiti','sp-circolo-nonsoci','sp-circolo-somm','sp-circolo-insegna']],
  ['Persone e ordine pubblico', ['sp-addetti','sp-pericolo','sp-rifiuto']],
  ['Violazioni collegate alla serata', ['sab-noscia','notifica-san','acu-a','acu-b','sp-rumore-limiti','sp-rumore-ordinanza','rpu-quiete','cp-659','alc-somm36','alc-etilometro']]
];
PUNTI_APERTI.push(
  'Serata fuori dai limiti del titolo (art. 71 TULPS) e piccoli trattenimenti (art. 69): conferma dell\'art. 666 c.p. come sanzione.',
  'Rumore oltre i limiti e ordinanze dell\'art. 9 L. 447/1995: autorità che riceve il rapporto.',
  'Art. 55 D.Lgs. 81/2008: importi rivalutati da riscontrare.',
  'Pubblico spettacolo: sentenze segnate «da rileggere» nelle schede e nella guida.'
);
