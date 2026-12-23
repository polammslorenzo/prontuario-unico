/* ══════════════════════════════════════════════════════════════════════
   DICITURE v1.9 (22/12/2026)
   Titoli, descrizioni e testi per il verbale più completi, e campo `norma`
   («Cosa dice la norma»): citazioni letterali tra « » dai testi vigenti.
   Si applica per ultimo, sopra dati.js, dati-ricettive.js e correzioni.js.
   ══════════════════════════════════════════════════════════════════════ */
const REV_DICITURE = '22/12/2026';
function dicitura(id, patch){
  const v = VOCI.find(x => x.id === id);
  if (!v) { console.warn('diciture: voce non trovata', id); return; }
  Object.assign(v, patch, {rev: REV_DICITURE});
}
const N_7BIS = 'Art. 7-bis c.1 D.Lgs. 267/2000: «per le violazioni delle disposizioni dei regolamenti comunali e provinciali si applica la sanzione amministrativa pecuniaria da 25 euro a 500 euro».';
const N_7BIS_ORD = 'Art. 7-bis c.1-bis D.Lgs. 267/2000: la sanzione da 25 a 500 euro «si applica anche alle violazioni alle ordinanze adottate dal sindaco».';
const N_145_2 = 'Art. 145 c.2 L.R. 7/2020: «L\'apertura di attività commerciali in assenza del prescritto titolo abilitativo, nonché l\'assenza o la perdita dei necessari requisiti morali o professionali o il subingresso, in assenza del prescritto titolo abilitativo comportano per il comune l\'obbligo di disporre, previa contestazione, l\'immediata chiusura oppure la cessazione dell\'attività […] nonché l\'applicazione della sanzione pecuniaria da euro 2.500,00 a euro 15.000,00.»';
const N_26_2 = 'Art. 26 c.2 L.R. 7/2020: negli esercizi di vicinato «l\'apertura, il trasferimento di sede, l\'ampliamento della superficie […] e il subingresso nelle attività, sono effettuati nel rispetto dei regimi amministrativi della Tabella di cui all\'allegato A».';
const N_149_2 = 'Art. 149 c.2 L.R. 7/2020: è punito da 2.500 a 15.000 euro «Chiunque eserciti l\'attività di somministrazione di alimenti e bevande senza la prescritta autorizzazione o altro titolo abilitativo oppure quando sia stato emesso un provvedimento di inibizione o di prosecuzione dell\'attività ed il titolare non vi abbia ottemperato, ovvero quando il titolo autorizzatorio o abilitativo sia stato dichiarato sospeso o decaduto».';
const N_89 = 'Art. 89 c.1 lett. a) L.R. 7/2020: è somministrazione «la vendita per il consumo sul posto, che comprende tutti i casi in cui gli acquirenti consumano, con il relativo servizio i prodotti nei locali dell\'esercizio o in una area aperta al pubblico, a tal fine attrezzati».';
const N_145_5 = 'Art. 145 c.5 L.R. 7/2020: «L\'inosservanza della disciplina di cui agli articoli 37, 38 e 39 […] è punita con la sanzione pecuniaria da euro 500,00 a euro 3.000,00.»';
const N_CDS4 = 'Art. 20 c.4 C.d.S.: «Chiunque occupa abusivamente il suolo stradale, ovvero, avendo ottenuto la concessione, non ottempera alle relative prescrizioni, è soggetto alla sanzione amministrativa del pagamento di una somma da € 173 a € 694.»';
const N_CDS5 = 'Art. 20 c.5 C.d.S.: la violazione comporta l\'«obbligo per l\'autore della violazione stessa di rimuovere le opere abusive a proprie spese».';
const N_447_10 = 'Art. 10 c.3 L. 447/1995: «La violazione dei regolamenti di esecuzione di cui all\'articolo 11 e delle disposizioni dettate in applicazione della presente legge dallo Stato, dalle regioni, dalle province e dai comuni, è punita con la sanzione amministrativa del pagamento di una somma da 500 euro a 20.000 euro.»';
const N_447_8 = 'Art. 8 c.4 L. 447/1995: «le domande di licenza o di autorizzazione all\'esercizio di attività produttive devono contenere una documentazione di previsione di impatto acustico». Il c.6 richiede le misure per ridurre le emissioni «ai fini del rilascio del nulla-osta da parte del comune».';
const N_117_3 = 'Art. 6 c.3 D.L. 117/2007: «L\'inosservanza delle disposizioni di cui ai commi 2, 2-bis e 2-quinquies comporta la sanzione amministrativa del pagamento di una somma da euro 5.000 a euro 20.000.»';
const N_147_2 = 'Art. 147 c.2 L.R. 7/2020: «L\'esercizio del commercio su aree pubbliche in assenza del prescritto titolo abilitativo […] comportano per il comune l\'obbligo di disporre, previa contestazione, l\'immediata cessazione dell\'attività, nonché l\'applicazione della sanzione pecuniaria da euro 2.500,00 a euro 15.000,00, oltre alla confisca delle attrezzature e della merce.»';
const N_147_3B = 'Art. 147 c.3bis L.R. 7/2020: sanzione da 154 a 1.032 euro, misura ridotta 308 euro, per ';
const N_16_4 = 'Art. 16 c.4 Reg. P.U.: «L\'inosservanza delle prescrizioni di cui al presente articolo determina l\'applicazione della sanzione pecuniaria, nella misura massima prevista, di cui all\'art. 7-bis, del D.Lgs. n. 267/2000.»';
const N_12_7 = 'Art. 12 c.7 Reg. P.U.: le violazioni dell\'articolo sono punite «mediante l\'applicazione, nella misura massima, della sanzione pecuniaria di cui all\'art. 7-bis, del D.Lgs n. 267/00».';
const N_ARTE9 = 'Le violazioni del regolamento sono punite ai sensi dell\'art. 9 Reg. Arte di strada. ' + N_7BIS;
const N_CONV5 = 'Art. 5 Reg. serena convivenza: le violazioni «sono punite mediante l\'applicazione, nella misura massima, della sanzione pecuniaria di cui all\'art. 7 bis del D.Lgs n. 267/00».';
const N_13T9 = 'Art. 13-ter c.9 D.L. 145/2023: ';

/* ── Commercio in sede fissa ──────────────────────────────────────── */
dicitura('vic-generico', {
  titolo:'Apertura o subingresso in un esercizio di vicinato senza titolo abilitativo',
  descr:'Chi apre un negozio di vicinato, o subentra a un altro gestore, deve avere il titolo abilitativo prescritto: per l\'apertura, la SCIA al SUAP con il settore merceologico. Si contesta quando la vendita al dettaglio è in corso e il titolo manca.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', ESERCITAVA LA VENDITA AL DETTAGLIO DI ___, ESPOSTI SU BANCHI E SCAFFALI, IN UN ESERCIZIO DI VICINATO DI CIRCA MQ ___, SENZA AVER PRESENTATO LA PRESCRITTA SCIA AL SUAP DEL COMUNE DI NAPOLI. ALLA RICHIESTA DEGLI AGENTI NON ESIBIVA ALCUN TITOLO ABILITATIVO.',
  norma:[N_26_2, N_145_2],
  note:'Se prepara alimenti per l\'asporto vedi la sezione Somministrazione. SCIA presente ma senza il settore della merce venduta (ampliamento merceologico senza titolo): art. 145 c.3, stessi importi del c.2.' });
dicitura('vic-alim', {
  titolo:'Apertura o subingresso in un esercizio di vicinato alimentare senza titolo abilitativo (salumeria, alimentari, frutta e verdura)',
  descr:'Chi apre un negozio di vicinato che vende alimenti, o subentra a un altro gestore, deve avere il titolo abilitativo prescritto: per l\'apertura, la SCIA al SUAP con il settore alimentare. Si contesta quando la vendita al dettaglio è in corso e il titolo manca. Insieme si controlla la notifica sanitaria.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', ESERCITAVA LA VENDITA AL DETTAGLIO DI PRODOTTI ALIMENTARI (___), ESPOSTI SU BANCHI E SCAFFALI, IN UN ESERCIZIO DI VICINATO DI CIRCA MQ ___, SENZA AVER PRESENTATO LA PRESCRITTA SCIA AL SUAP DEL COMUNE DI NAPOLI. ALLA RICHIESTA DEGLI AGENTI NON ESIBIVA ALCUN TITOLO ABILITATIVO.',
  norma:[N_26_2, N_145_2],
  note:'Se prepara cibi da asporto (pizzette, kebab, fritti, gastronomia) vedi la scheda in Somministrazione. SCIA presente ma senza il settore della merce venduta (ampliamento merceologico senza titolo): art. 145 c.3, stessi importi del c.2.' });
dicitura('vic-consumo', {
  titolo:'Vicinato alimentare con servizio assistito ai tavoli: somministrazione senza titolo abilitativo',
  descr:'Il negozio di vicinato alimentare può far consumare subito i suoi prodotti nei propri locali e con i propri arredi, ma senza servizio assistito. Se il personale serve ai tavoli è somministrazione: senza il relativo titolo si contesta come attività abusiva.',
  norma:['Art. 37 c.4 L.R. 7/2020: «è consentito il consumo immediato dei medesimi prodotti, utilizzando i locali e gli arredi dell\'azienda, con l\'esclusione del servizio assistito di somministrazione».', N_149_2],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', TITOLARE DI SCIA DI VICINATO ALIMENTARE PROT. ___, SOMMINISTRAVA ALIMENTI E BEVANDE CON SERVIZIO ASSISTITO AI TAVOLI (N. ___ TAVOLI E N. ___ SEDIE), CON PERSONALE CHE ___, SENZA AVER PRESENTATO LA PRESCRITTA SCIA PER LA SOMMINISTRAZIONE NE\' ESSERE IN POSSESSO DI ALTRO TITOLO ABILITATIVO.' });
dicitura('vic-settore', {
  titolo:'Ampliamento merceologico senza titolo: vendita di merce di un settore non dichiarato nella SCIA',
  descr:'La SCIA di vicinato vale per i settori merceologici dichiarati. Chi ha la SCIA non alimentare e vende alimenti (o il contrario) amplia il settore senza titolo abilitativo. Si contesta con gli stessi importi dell\'attività senza SCIA.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', TITOLARE DI SCIA DI VICINATO PROT. ___ PER IL SETTORE ___, ESPONEVA E VENDEVA AL DETTAGLIO ___, APPARTENENTI AL SETTORE ___ NON DICHIARATO, COSI\' AMPLIANDO IL SETTORE MERCEOLOGICO SENZA IL PRESCRITTO TITOLO ABILITATIVO.',
  norma:['Art. 26 c.3 lett. c) L.R. 7/2020: l\'interessato dichiara «il settore o i settori merceologici, l\'ubicazione e la superficie di vendita dell\'esercizio».', 'Art. 145 c.3 L.R. 7/2020: «L\'ampliamento dimensionale o merceologico, il trasferimento di sede degli esercizi commerciali in assenza del prescritto titolo abilitativo […] sono puniti con le sanzioni pecuniarie previste dal comma 2.»'] });
dicitura('vic-requisiti', {
  titolo:'Vendita al dettaglio di alimenti senza i requisiti professionali del titolare o del preposto',
  descr:'La vendita al dettaglio di alimenti e la somministrazione sono subordinate ad almeno uno dei requisiti professionali di legge (corso, esperienza o titolo di studio), del titolare o di un preposto. Se mancano, si contesta come l\'attività senza titolo.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', ESERCITAVA LA VENDITA AL DETTAGLIO DI PRODOTTI ALIMENTARI (___) IN ASSENZA DEI PRESCRITTI REQUISITI PROFESSIONALI, NON ESSENDO NE\' IL TITOLARE NE\' ALTRA PERSONA PREPOSTA IN POSSESSO DI ALCUNO DEI REQUISITI DI CUI ALL\'ART. 71 C.6 D.LGS. 59/2010, COME ACCERTATO MEDIANTE ___.',
  norma:['Art. 7 c.2 L.R. 7/2020: vendita di alimenti e somministrazione «sono subordinati al possesso di almeno uno dei requisiti professionali di cui all\'articolo 71, commi 6 e 6-bis del decreto legislativo 59/2010».', N_145_2] });
dicitura('vic-prezzi', {
  titolo:'Mancata indicazione del prezzo sulla merce esposta in vetrina, all\'ingresso o sui banchi',
  descr:'I prodotti esposti per la vendita in vetrina, all\'ingresso, nelle immediate adiacenze o sui banchi devono avere il prezzo di vendita chiaro e ben leggibile, con un cartello o altro mezzo idoneo. Si contesta quando i prodotti esposti ne sono privi.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', ESPONEVA AL PUBBLICO PER LA VENDITA, NELLA VETRINA ESTERNA / ALL\'INGRESSO / SUI BANCHI DI VENDITA, N. ___ PRODOTTI (___) PRIVI DELL\'INDICAZIONE, IN MODO CHIARO E BEN LEGGIBILE, DEL PREZZO DI VENDITA AL PUBBLICO, MANCANTE SIA SU CARTELLO SIA IMPRESSO SUL PRODOTTO.',
  norma:['Art. 38 c.1 L.R. 7/2020: «Sui prodotti esposti al pubblico per la vendita nelle vetrine esterne o all\'ingresso del locale e nelle immediate adiacenze dell\'esercizio o in aree pubbliche o sui banchi di vendita, ovunque collocati, sono indicati, in modo chiaro e ben leggibile, il prezzo di vendita al pubblico».', N_145_5] });
dicitura('vic-orari', {
  titolo:'Mancata pubblicità dell\'orario di apertura e chiusura dell\'esercizio di vendita',
  descr:'Gli orari sono liberi, ma l\'esercente deve rendere noto l\'orario effettivo di apertura e chiusura con cartelli o altri mezzi idonei, consultabili anche a negozio chiuso. Si contesta quando questa informazione manca.',
  norma:['Art. 39 c.2 L.R. 7/2020: «L\'esercente è tenuto a rendere noto al pubblico l\'orario di effettiva apertura e di chiusura del proprio esercizio mediante cartelli o altri mezzi idonei di informazione, consultabili anche nel corso dell\'orario di chiusura dell\'attività.»', N_145_5] });
dicitura('vic-saldi', {
  titolo:'Violazioni in materia di vendite straordinarie: saldi di fine stagione e vendite promozionali',
  norma:['Art. 40 c.2 L.R. 7/2020: le merci «sono esposte con l\'indicazione del prezzo praticato prima della vendita straordinaria e del nuovo prezzo con il relativo sconto o ribasso effettuato espresso in percentuale».', 'Art. 43 c.2bis L.R. 7/2020 (saldi): «è obbligatorio indicare anche il prezzo più basso praticato per quel prodotto negli ultimi trenta giorni, nonché la percentuale di sconto applicata».', 'Art. 145 c.6 L.R. 7/2020: «L\'inosservanza della disciplina delle vendite straordinarie […] è punita con la sanzione pecuniaria da euro 500,00 a euro 3.000,00.»'],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', EFFETTUAVA VENDITA DI FINE STAGIONE / PROMOZIONALE DI ___, ESPONENDO N. ___ PRODOTTI SENZA L\'INDICAZIONE DEL PREZZO PRATICATO PRIMA DELLA VENDITA / DEL PREZZO PIU\' BASSO DEGLI ULTIMI TRENTA GIORNI (SOLO SALDI) / DEL NUOVO PREZZO CON LO SCONTO IN PERCENTUALE / NON SEPARATI DALLA MERCE VENDUTA A CONDIZIONI ORDINARIE.' });

/* ── Somministrazione ─────────────────────────────────────────────── */
dicitura('sab-noscia', {
  titolo:'Somministrazione di alimenti e bevande senza titolo abilitativo, o con titolo inibito, sospeso o decaduto',
  violata:'ART. 91 C.1 L.R. 7/2020',
  descr:'È somministrazione la vendita per il consumo sul posto, con il relativo servizio, in locali o aree attrezzati. Si contesta quando è in corso senza SCIA o autorizzazione, oppure quando il titolo è stato inibito, sospeso o dichiarato decaduto e l\'attività prosegue.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', SOMMINISTRAVA ALIMENTI E BEVANDE (___) PER IL CONSUMO SUL POSTO, CON SERVIZIO AL TAVOLO / AL BANCO, IN LOCALI ATTREZZATI CON N. ___ TAVOLI E N. ___ SEDIE, SENZA AVER PRESENTATO LA PRESCRITTA SCIA AL SUAP NE\' ESSERE IN POSSESSO DI ALTRO TITOLO ABILITATIVO. ALLA RICHIESTA DEGLI AGENTI NON ESIBIVA ALCUN TITOLO.',
  norma:[N_89, 'Art. 91 c.1 L.R. 7/2020: apertura, trasferimento e ampliamento degli esercizi di somministrazione «sono effettuati nel rispetto dei regimi amministrativi della Tabella di cui all\'allegato A».', N_149_2],
  note:'Subingresso: la SCIA unica si presenta entro 90 giorni dalla stipula dell\'atto di trasferimento (art. 97 c.2 L.R. 7/2020). Prima di contestare controlla la data dell\'atto. Le attività dell\'art. 92 (stazioni, mense, ospedali, alberghi per gli alloggiati) sono sempre in SCIA. Se vende anche da asporto, valuta il concorso con la voce del vicinato.' });
dicitura('vic-noscia', {
  titolo:'Vicinato alimentare con preparazione di cibi da asporto: apertura o subingresso senza titolo abilitativo',
  descr:'Chi vende alimenti in un negozio, anche preparandoli per l\'asporto (cornetterie, pizzetterie, kebab, friggitorie, poke), deve avere il titolo abilitativo prescritto: per l\'apertura, la SCIA con il settore alimentare. Si contesta quando la vendita è in corso senza titolo. Se c\'è servizio ai tavoli è somministrazione.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', PREPARAVA E VENDEVA AL DETTAGLIO PER ASPORTO PRODOTTI ALIMENTARI (___), IN UN ESERCIZIO DI VICINATO DI CIRCA MQ ___, SENZA AVER PRESENTATO LA PRESCRITTA SCIA AL SUAP DEL COMUNE DI NAPOLI. ALLA RICHIESTA DEGLI AGENTI NON ESIBIVA ALCUN TITOLO ABILITATIVO.',
  norma:[N_26_2, N_145_2],
  note:'Cornetterie, pizzetterie, kebab, friggitorie, gastronomie, sushi, poke. Attenzione: se l\'impresa è artigiana alimentare e produce sul posto, il titolo è la SCIA di produzione alimentare e non quella di vicinato (e l\'autorità può essere diversa): verificalo prima di contestare. SCIA presente ma senza il settore della merce venduta (ampliamento merceologico senza titolo): art. 145 c.3, stessi importi del c.2.' });
dicitura('notifica-san', {
  titolo:'Attività alimentare senza notifica dello stabilimento all\'autorità sanitaria (SCIA sanitaria)',
  descr:'Ogni operatore del settore alimentare, negozio o locale di somministrazione, deve notificare lo stabilimento all\'autorità competente (ASL) per la registrazione, a parte la SCIA commerciale. Si contesta quando la notifica manca, anche se la parte commerciale c\'è.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', OPERATORE DEL SETTORE ALIMENTARE, ESERCITAVA L\'ATTIVITA\' DI ___ (PREPARAZIONE / VENDITA / SOMMINISTRAZIONE DI ALIMENTI) SENZA AVER EFFETTUATO ALL\'AUTORITA\' SANITARIA COMPETENTE LA PRESCRITTA NOTIFICA DELLO STABILIMENTO AI FINI DELLA REGISTRAZIONE. ALLA RICHIESTA DEGLI AGENTI NON ESIBIVA ALCUNA NOTIFICA SANITARIA.',
  norma:['Art. 6 c.3 D.Lgs. 193/2007: chi «non effettua la notifica all\'Autorità competente di ogni stabilimento posto sotto il suo controllo che esegua una qualsiasi delle fasi di produzione, trasformazione e distribuzione di alimenti ovvero le effettua quando la registrazione è sospesa o revocata, è punito con la sanzione amministrativa pecuniaria da euro 1.500 a euro 9.000».'] });
dicitura('somm-cartelli', {
  titolo:'Somministrazione: mancata esposizione della cartellonistica obbligatoria (prezzi, menù, orario, turno, riposo)',
  descr:'Bar e ristoranti devono esporre la tariffa dei prezzi, il menù leggibile anche dall\'esterno, il cartello dell\'orario e, se previsti, turno e giorno di riposo. Se un cartello obbligatorio manca si contesta con la misura ridotta fissa di € 308.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', NELL\'ESERCIZIO DELL\'ATTIVITA\' DI SOMMINISTRAZIONE DI ALIMENTI E BEVANDE NON ESPONEVA IN MODO CHIARO E BEN VISIBILE AL PUBBLICO ___ (TARIFFA DEI PREZZI / MENU\' LEGGIBILE DALL\'ESTERNO / CARTELLO DELL\'ORARIO / TURNO / GIORNO DI RIPOSO), PRESCRITTO DALL\'ART. ___ L.R. 7/2020.',
  norma:['Art. 98 c.3 L.R. 7/2020: per le bevande serve l\'«esposizione, all\'interno dell\'esercizio, di apposita tariffa prezzi»; per gli alimenti si aggiunge «l\'obbligo di esposizione del menù anche all\'esterno dell\'esercizio, o comunque leggibile dall\'esterno».', 'Art. 99 c.2 L.R. 7/2020: gli esercenti devono pubblicizzare l\'orario «in modo ben visibile, mediante l\'esposizione di appositi cartelli all\'interno e all\'esterno dell\'esercizio».', 'Art. 149 c.2bis L.R. 7/2020: «La mancata esposizione della cartellonistica obbligatoria prevista per la categoria è punita con la sanzione pecuniaria da euro 154,00 ad euro 1.032,00, ovvero con pagamento in misura ridotta ai sensi della legge 689/1981 di euro 308,00».'] });

/* ── Piano UNESCO ─────────────────────────────────────────────────── */
const N_P17 = 'Art. 17 Piano: chi esercita «senza l\'autorizzazione ovvero senza la segnalazione certificata di inizio di attività è soggetto alla sanzione prevista dagli artt. 149 e 145 delle l.r. 7/2020».';
const N_P4 = 'Art. 4 c.1 Piano: «L\'apertura, trasferimento di sede e l\'ampliamento di superficie, delle attività di somministrazione alimenti e bevande e di produzione di alimenti e di vicinato con consumo immediato sul posto nelle ZONE A e B, disciplinate dal presente piano, sono soggette al rilascio da parte del Comune dell\'autorizzazione all\'esercizio dell\'attività.»';
const N_P15 = 'Art. 15 Piano: l\'inosservanza dei divieti e delle prescrizioni «è soggetta al provvedimento di divieto di prosecuzione dell\'attività e conseguente chiusura dell\'esercizio».';
dicitura('un-somm-noaut', {
  titolo:'Apertura, trasferimento o ampliamento di un esercizio di somministrazione in Zona A o B senza autorizzazione',
  descr:'Nel centro storico UNESCO (Zona A) e nella buffer zone (Zona B), dal 25 luglio 2026, l\'apertura, il trasferimento di sede e l\'ampliamento di superficie della somministrazione sono soggetti ad autorizzazione del Comune. Si contesta anche a chi ha solo la SCIA.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', SOMMINISTRAVA ALIMENTI E BEVANDE CON N. ___ TAVOLI E N. ___ SEDIE IN ZONA ___ AREA ___ DEL PIANO APPROVATO CON DEL. C.C. 79/2026, ATTIVITA\' AVVIATA (TRASFERITA / AMPLIATA) IN DATA ___ SENZA LA PRESCRITTA AUTORIZZAZIONE DEL COMUNE, ESIBENDO LA SOLA SCIA PROT. ___ / NON ESIBENDO ALCUN TITOLO.',
  norma:[N_P4, N_P17, N_149_2] });
dicitura('un-lab-noaut', {
  titolo:'Apertura, trasferimento o ampliamento di un laboratorio o vicinato con consumo sul posto in Zona A o B senza autorizzazione',
  descr:'La stessa regola vale per la produzione di alimenti e per il vicinato con consumo immediato sul posto in Zona A e B. Si contesta quando l\'attività è stata aperta, trasferita o ampliata dopo il 25 luglio 2026 senza l\'autorizzazione del Comune.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', ESERCITAVA ATTIVITA\' DI ___ (PRODUZIONE DI ALIMENTI / VICINATO ALIMENTARE) CON CONSUMO IMMEDIATO SUL POSTO IN ZONA ___ AREA ___ DEL PIANO APPROVATO CON DEL. C.C. 79/2026, AVVIATA (TRASFERITA / AMPLIATA) IN DATA ___ SENZA LA PRESCRITTA AUTORIZZAZIONE DEL COMUNE.',
  norma:[N_P4, N_P17] });
dicitura('un-subingresso', {
  titolo:'Subingresso in proprietà o in gestione in Zona A o B esercitato senza titolo abilitativo',
  norma:['Art. 6 c.1 Piano: «Il subingresso in proprietà o in gestione dell\'attività, nelle Zone "A" e "B" […] è subordinato al rilascio di apposita autorizzazione da parte del Comune».', 'Art. 97 c.2 L.R. 7/2020: «La SCIA unica, da presentare entro novanta giorni dalla stipula dell\'atto di trasferimento al SUAP competente per territorio, determina la reintestazione del titolo abilitativo nei confronti del subentrante».', N_P17],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', SUBENTRATO NELL\'ATTIVITA\' DI ___ CON ATTO DEL ___, IN ZONA ___ AREA ___ DEL PIANO APPROVATO CON DEL. C.C. 79/2026, LA ESERCITAVA SENZA LA PRESCRITTA AUTORIZZAZIONE E SENZA AVER PRESENTATO SCIA DI SUBINGRESSO AL SUAP. ALLA RICHIESTA DEGLI AGENTI NON ESIBIVA ALCUN TITOLO A PROPRIO NOME.' });
dicitura('un-requisito', {
  titolo:'Mancato mantenimento dei requisiti strutturali o dei criteri gestionali dichiarati per l\'autorizzazione',
  descr:'I criteri qualitativi dichiarati per ottenere il punteggio sono requisiti indispensabili per il rilascio e per il mantenimento dell\'autorizzazione. Non c\'è una sanzione pecuniaria: si documenta il criterio non rispettato e si fa relazione al SUAP.',
  norma:['Art. 4 c.4 Piano: i criteri sono «requisiti indispensabili per il rilascio e il mantenimento in vita dell\'autorizzazione e in caso di accertata perdita dei medesimi, verrà pronunciata la revoca dell\'autorizzazione amministrativa previo avvio del relativo procedimento».', N_P15] });
dicitura('un-distributori', {
  titolo:'Somministrazione e vendita di alimenti e bevande con distributori automatici in Zona A',
  descr:'In Zona A sono vietate la somministrazione e la vendita di alimenti e bevande mediante distributori automatici. Il Piano non fissa una sanzione pecuniaria: si fa segnalazione al SUAP per il divieto di prosecuzione.',
  norma:['Art. 13 c.2 Piano: «E\' vietata la somministrazione e vendita di alimenti e bevande mediante distributori automatici.»', N_P15] });
dicitura('un-gregorio-portalba', {
  titolo:'Attività diversa da quella ammessa in via S. Gregorio Armeno o in via Port\'Alba',
  descr:'In via S. Gregorio Armeno sono ammesse solo la produzione e la vendita di prodotti dell\'arte presepiale e dei pastori, in via Port\'Alba solo l\'attività libraria. Si segnala al SUAP l\'attività diversa per il divieto di prosecuzione.',
  norma:['Art. 13 c.3 Piano: «Nella strada di San Gregorio Armeno è ammessa la sola attività di produzione e vendita di prodotti dell\'arte presepiale e dei pastori».', 'Art. 13 c.4 Piano: «Nella strada di Port\'Alba è ammessa la sola attività libraia.»', N_P15] });
dicitura('un-decoro', {
  titolo:'Mancata pulizia delle aree esterne durante l\'apertura ed entro un\'ora dalla chiusura; decoro dei locali sfitti',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\' (OPPURE: OLTRE UN\'ORA DOPO LA CHIUSURA), NON PROVVEDEVA ALLA RIMOZIONE DEI RIFIUTI E ALLA PULIZIA DEL SUOLO NELL\'AREA ESTERNA ANTISTANTE L\'ESERCIZIO (ENTRO 2 METRI) / DEL SUOLO PUBBLICO OCCUPATO, CHE RISULTAVA SPORCO PER LA PRESENZA DI ___.',
  norma:['Art. 18 c.2 Piano: gli esercenti devono «provvedere, nelle aree esterne di pertinenza dei locali, alla rimozione dei rifiuti e alla pulizia del suolo durante tutto l\'orario d\'apertura dell\'attività commerciale ed entro un\'ora dopo la chiusura della stessa».', 'Art. 16 c.1 Reg. P.U.: «Gli esercenti sono tenuti alla pulizia degli spazi pubblici antistanti l\'esercizio commerciale e il suolo pubblico eventualmente occupato, per un raggio non inferiore a due metri.»', N_16_4] });

/* ── Commercio su aree pubbliche ──────────────────────────────────── */
dicitura('cap-abusivo', {
  titolo:'Esercizio del commercio su area pubblica, itinerante o su posteggio, senza titolo abilitativo',
  descr:'Il commercio su area pubblica si esercita su posteggio in concessione oppure in forma itinerante con SCIA. Si contesta a chi vende senza nessuno dei due titoli. Seguono la cessazione immediata e il sequestro di merce e attrezzature, perché la legge ne prevede la confisca.',
  testo:'ALL\'ATTO DEL CONTROLLO, IN ___ (ALTEZZA ___), ESERCITAVA IL COMMERCIO SU AREA PUBBLICA, IN FORMA ITINERANTE / SU POSTEGGIO, PONENDO IN VENDITA ___ (N. ___ PEZZI) A MEZZO DI ___, SENZA IL PRESCRITTO TITOLO ABILITATIVO, NON ESIBITO ALLA RICHIESTA DEGLI AGENTI. SI DISPONEVA L\'IMMEDIATA CESSAZIONE DELL\'ATTIVITA\'. MERCE E ATTREZZATURE VENIVANO SEQUESTRATE CON VERBALE DI SEQUESTRO E CONSISTENZA A PARTE.',
  norma:['Art. 60 c.1 L.R. 7/2020: «L\'attività di vendita sulle aree pubbliche in forma itinerante è soggetta alla presentazione della SCIA al comune nel quale si intende avviare l\'attività.»', N_147_2] });
dicitura('cap-2ore', {
  titolo:'Commercio itinerante con sosta oltre due ore nello stesso punto (attività a posto fisso senza titolo)',
  descr:'L\'itinerante può sostare nello stesso punto al massimo due ore, poi deve spostarsi di almeno 300 metri e non tornarci in giornata. Oltre le due ore il regolamento la considera attività a posto fisso senza titolo: si contesta documentando l\'ora di inizio e di fine.',
  norma:['Art. 14 c.4 Reg. C.A.P.: «All\'operatore commerciale è permesso sostare nello stesso punto per un tempo massimo di due ore, con obbligo di spostamento a non meno di 300 metri dal punto precedentemente occupato, e con divieto di tornare nel medesimo punto nella stessa giornata.»', 'Stesso comma: la permanenza oltre due ore «configura l\'esercizio di un\'attività di tipologia "A" sprovvista del corrispondente titolo autorizzatorio e, pertanto, è sanzionato ai sensi dell\'art. 48, comma 1».', N_147_2],
  note:'L\'art. 14 c.4 Reg. dice espressamente che la sosta oltre le 2 ore è sanzionata ai sensi dell\'art. 48 c.1: non c\'è una variante più leggera. Recidiva: importi raddoppiati (art. 147 c.7 L.R. 7/2020).' });
dicitura('cap-interdetta', {
  titolo:'Commercio itinerante in area interdetta con delibera di Giunta',
  descr:'Per tutela dei valori storici e artistici, viabilità, igiene o sicurezza la Giunta individua le zone interdette al commercio itinerante. Si contesta all\'operatore che ha il titolo ma vende in una via compresa nell\'elenco della delibera.',
  testo:'ALL\'ATTO DEL CONTROLLO, IN ___ (ALTEZZA ___), ESERCITAVA IL COMMERCIO SU AREA PUBBLICA IN FORMA ITINERANTE, PONENDO IN VENDITA ___ A MEZZO DI ___, IN AREA INTERDETTA AL COMMERCIO ITINERANTE CON DELIBERA DI G.C. N. ___ DEL ___. ESIBIVA TITOLO ABILITATIVO ITINERANTE N. ___ DEL COMUNE DI ___. SI INTIMAVA DI ALLONTANARSI DALL\'AREA.',
  norma:['Art. 15 c.1 Reg. C.A.P.: l\'Amministrazione, con atto di Giunta, «individua le zone interdette al commercio in forma itinerante».', N_147_3B + '«l\'esercizio del commercio su aree pubbliche in violazione delle condizioni e delle modalità stabilite dal Comune» (lett. d).'] });
dicitura('cap-modalita', {
  titolo:'Commercio itinerante in violazione delle modalità: distanze, merce a terra, orari, titolo non esibito',
  descr:'L\'itinerante con titolo deve stare ad almeno 500 metri da mercati, ospedali, luoghi di cura e cimiteri, non può posare la merce a terra, vende solo dalle 8 alle 19 ed esibisce il titolo a richiesta. Si contesta la singola regola non rispettata.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, IN ___ (ALTEZZA ___), ESERCITANDO IL COMMERCIO SU AREA PUBBLICA IN FORMA ITINERANTE DI ___, CON TITOLO N. ___, VENDEVA A MENO DI 500 METRI DA ___ / POSIZIONAVA LA MERCE SUL TERRENO O SU BANCHI A TERRA / VENDEVA FUORI DALL\'ORARIO CONSENTITO DALLE 8:00 ALLE 19:00 / NON ESIBIVA IL TITOLO ABILITATIVO ALLA RICHIESTA DEGLI AGENTI.',
  norma:['Art. 60 c.3 L.R. 7/2020: si vende «ad una distanza non inferiore ai 500 metri, con mezzi mobili e con soste limitate» dalle aree di mercato, «con divieto di posizionare la merce sul terreno o su banchi a terra ancorché muniti di ruote».', 'Art. 17 c.2 Reg. C.A.P.: l\'attività itinerante «non può essere iniziata prima delle ore 8,00 e non può essere conclusa dopo le ore 19,00».', 'Art. 61 c.4 L.R. 7/2020: «Il titolo abilitativo è esibito ad ogni richiesta degli organi di vigilanza.»', N_147_3B + '«la mancata esibizione del titolo abilitativo agli organi di vigilanza» (lett. c) e «l\'esercizio del commercio su aree pubbliche in violazione delle condizioni e delle modalità stabilite dal Comune» (lett. d).'] });

/* ── Alcol e minori ───────────────────────────────────────────────── */
dicitura('min16', {
  titolo:'Somministrazione di bevande alcoliche a minore di 16 anni o a persona in manifesta deficienza psichica',
  descr:'È reato per l\'esercente somministrare alcolici, in un luogo pubblico o aperto al pubblico, a un minore di 16 anni o a chi appare malato di mente o in manifeste condizioni di deficienza psichica. Si procede con gli atti di polizia giudiziaria verso chi ha servito e, se diverso, verso il titolare.',
  norma:['Art. 689 c.1 c.p.: l\'esercente che «somministra, in un luogo pubblico o aperto al pubblico, bevande alcooliche a un minore degli anni sedici, o a persona che appaia affetta da malattia di mente, o che si trovi in manifeste condizioni di deficienza psichica a causa di un\'altra infermità, è punito con l\'arresto fino a un anno».', 'Se il fatto è commesso più di una volta si aggiunge «la sanzione amministrativa pecuniaria da 1.000 euro a 25.000 euro con la sospensione dell\'attività per tre mesi».'] });
dicitura('min18', {
  titolo:'Vendita o somministrazione di bevande alcoliche a minore di 18 anni (se il fatto non è reato)',
  descr:'Chi vende alcolici deve chiedere il documento, salvo maggiore età manifesta, e non può vendere o somministrare a minori di 18 anni. È illecito amministrativo salvo che il fatto costituisca reato: per la somministrazione a minori di 16 anni vedi l\'art. 689 c.p. Copre anche la vendita per asporto a minori di 16 anni.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', VENDEVA / SOMMINISTRAVA BEVANDE ALCOLICHE (___) A PERSONA MINORE DEGLI ANNI DICIOTTO, IDENTIFICATA CON ATTO A PARTE, SENZA AVERLE CHIESTO, ALL\'ATTO DELL\'ACQUISTO, L\'ESIBIZIONE DI UN DOCUMENTO DI IDENTITA\', LA MAGGIORE ETA\' NON ESSENDO MANIFESTA.',
  norma:['Art. 14-ter c.1 L. 125/2001: «Chiunque vende bevande alcoliche ha l\'obbligo di chiedere all\'acquirente, all\'atto dell\'acquisto, l\'esibizione di un documento di identità, tranne che nei casi in cui la maggiore età dell\'acquirente sia manifesta.»', 'Art. 14-ter c.2 L. 125/2001: «si applica la sanzione amministrativa pecuniaria da 250 a 1.000 euro a chiunque vende o somministra bevande alcoliche ai minori di anni diciotto». Se il fatto è commesso più di una volta: da 500 a 2.000 euro e sospensione «da quindici giorni a tre mesi».'] });
dicitura('alc-distr', {
  titolo:'Vendita di alcolici con distributore automatico su area pubblica tra le 24 e le 7',
  descr:'Su spazi e aree pubblici la vendita di alcolici tramite distributori automatici è vietata dalle 24 alle 7. Si contesta quando il distributore è in funzione ed eroga alcolici in quella fascia. La legge dispone anche la confisca della merce e delle attrezzature.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, IL DISTRIBUTORE AUTOMATICO INSTALLATO IN ___ (ALTEZZA ___), SU SPAZIO / AREA PUBBLICA, RISULTAVA IN FUNZIONE E CONSENTIVA L\'ACQUISTO DI BEVANDE ALCOLICHE (___) NELLA FASCIA ORARIA VIETATA DALLE 24:00 ALLE 07:00, COME ACCERTATO MEDIANTE ___.',
  norma:['Art. 14-bis c.2 L. 125/2001: «Se il fatto è commesso dalle ore 24 alle ore 7 attraverso distributori automatici, si applica la sanzione amministrativa pecuniaria da euro 5.000 a euro 30.000. Per le violazioni di cui al presente comma è disposta anche la confisca della merce e delle attrezzature utilizzate».'] });
dicitura('alc-areepub', {
  titolo:'Vendita o somministrazione di alcolici su aree pubbliche tra le 24 e le 7, fuori dagli esercizi con licenza art. 86 TULPS',
  descr:'Dalle 24 alle 7 gli alcolici si possono vendere o somministrare su spazi pubblici solo nelle pertinenze degli esercizi con licenza art. 86 TULPS. Si contesta a chi vende in strada fuori da questi esercizi. La legge dispone anche la confisca di merce e attrezzature.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, IN ___ (ALTEZZA ___), SU AREA PUBBLICA DIVERSA DALLE PERTINENZE DI ESERCIZI MUNITI DI LICENZA ART. 86 TULPS, VENDEVA / SOMMINISTRAVA BEVANDE ALCOLICHE (___) A MEZZO DI ___, NELLA FASCIA ORARIA VIETATA DALLE 24:00 ALLE 07:00, SENZA ESSERE IN POSSESSO DI AUTORIZZAZIONE PER FIERE, SAGRE O MANIFESTAZIONI.',
  norma:['Art. 14-bis c.2 L. 125/2001: «Chiunque vende o somministra alcolici su spazi o aree pubblici diversi dalle pertinenze degli esercizi di cui al comma 1, dalle ore 24 alle ore 7 […] è punito con la sanzione amministrativa pecuniaria da euro 2.000 a euro 12.000.» È disposta «anche la confisca della merce e delle attrezzature utilizzate».'] });
dicitura('alc-asporto24', {
  titolo:'Esercizio di vicinato: vendita per asporto di bevande alcoliche e superalcoliche tra le 24 e le 6',
  descr:'I titolari e i gestori degli esercizi di vicinato devono interrompere la vendita per asporto di alcolici e superalcolici dalle 24 alle 6. Si contesta quando la vendita avviene in quella fascia, salvo diversa disposizione del questore.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', NELL\'ESERCIZIO DI VICINATO NON INTERROMPEVA LA VENDITA PER ASPORTO DI BEVANDE ALCOLICHE / SUPERALCOLICHE, VENDENDO ___ (N. ___) A UN AVVENTORE NELLA FASCIA ORARIA VIETATA DALLE 24:00 ALLE 06:00.',
  norma:['Art. 6 c.2-bis D.L. 117/2007: i titolari e i gestori degli esercizi di vicinato «devono interrompere la vendita per asporto di bevande alcoliche e superalcoliche dalle ore 24 alle ore 6, salvo che sia diversamente disposto dal questore».', N_117_3] });
dicitura('alc-somm36', {
  titolo:'Pubblico esercizio o circolo: vendita o somministrazione di bevande alcoliche tra le 3 e le 6',
  descr:'Pubblici esercizi, locali di spettacolo o intrattenimento e circoli devono interrompere la vendita e la somministrazione di alcolici alle 3 e non possono riprenderle nelle tre ore successive. Si contesta quando il servizio prosegue in quella fascia.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', NEL PUBBLICO ESERCIZIO / CIRCOLO NON INTERROMPEVA ALLE ORE 3:00 LA VENDITA E LA SOMMINISTRAZIONE DI BEVANDE ALCOLICHE, SERVENDO ___ (N. ___) AGLI AVVENTORI NELLA FASCIA ORARIA VIETATA DALLE 03:00 ALLE 06:00.',
  norma:['Art. 6 c.2 D.L. 117/2007: gli esercizi con licenza art. 86 TULPS e i circoli «devono interrompere la vendita e la somministrazione di bevande alcoliche e superalcoliche alle ore 3 e non possono riprenderla nelle tre ore successive, salvo che sia diversamente disposto dal questore».', N_117_3] });
dicitura('alc-etilometro', {
  titolo:'Locale aperto oltre le 24 senza apparecchio per il tasso alcolemico o senza tabelle esposte',
  descr:'Pubblici esercizi, locali di intrattenimento e circoli che proseguono l\'attività oltre le 24 devono avere, presso almeno un\'uscita, un apparecchio per il tasso alcolemico a disposizione dei clienti ed esporre le tabelle all\'entrata, all\'interno e all\'uscita. Si contesta quando mancano.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\' OLTRE LE ORE 24, NON AVEVA PRESSO ALCUNA USCITA DEL LOCALE UN APPARECCHIO DI RILEVAZIONE DEL TASSO ALCOLEMICO A DISPOSIZIONE DEI CLIENTI / NON ESPONEVA ALL\'ENTRATA, ALL\'INTERNO E ALL\'USCITA DEL LOCALE LE PRESCRITTE TABELLE SUI SINTOMI E SULLE QUANTITA\' DI BEVANDE ALCOLICHE.',
  norma:['Art. 6 c.2-quater D.L. 117/2007: chi prosegue oltre le 24 deve «avere presso almeno un\'uscita del locale un apparecchio di rilevazione del tasso alcolemico, di tipo precursore chimico o elettronico, a disposizione dei clienti» ed «esporre all\'entrata, all\'interno e all\'uscita dei locali apposite tabelle».', 'Art. 6 c.3 D.L. 117/2007: «L\'inosservanza delle disposizioni di cui al comma 2-quater comporta la sanzione amministrativa del pagamento di una somma da euro 300 a euro 1.200».'],
  note:'Testo del c.2-quater riletto il 22/12/2026: apparecchio presso almeno un\'uscita; tabelle all\'entrata, all\'interno e all\'uscita. Resta da verificare solo l\'autorità competente.' });
dicitura('alc-vetro-vendita', {
  titolo:'Vendita per asporto di bevande in contenitori di vetro o lattine tra le 24 e le 6',
  descr:'Esercizi commerciali, laboratori artigianali alimentari e pubblici esercizi non possono vendere per asporto, anche con distributori automatici, bevande di qualsiasi tipo in vetro o lattina dalle 24 alle 6, tutti i giorni. Si contesta all\'esercente che vende in quella fascia.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', VENDEVA PER ASPORTO, AL BANCO / MEDIANTE DISTRIBUTORE AUTOMATICO, BEVANDE IN CONTENITORI DI VETRO / LATTINE (___, N. ___) NELLA FASCIA ORARIA VIETATA DALLE 24:00 ALLE 06:00.',
  norma:['Art. 13 c.1 Reg. P.U.: è vietato «vendere per asporto, anche attraverso apparecchi automatici – ad eccezione di quelli collocati presso le Stazioni ferroviarie e gli Aeroporti – qualsiasi bevanda in contenitori di vetro e/o lattine, tutti i giorni dalle ore 24:00 fino alle ore 6:00».', 'Art. 13 c.8 Reg. P.U.: la violazione del c.1 è punita «con l\'applicazione, nella misura massima, della sanzione pecuniaria di cui all\'art. 7-bis, del D. Lgs n. 267/00».'] });
dicitura('alc-vetro-consumo', {
  titolo:'Consumo su strada di bevande in bottiglie di vetro o lattine tra le 24 e le 7',
  descr:'Nelle strade pubbliche o aperte al pubblico è vietato consumare qualsiasi bevanda, anche analcolica, in bottiglie di vetro o lattine dalle 24 alle 7. Si contesta a chi consuma.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, IN ___ (ALTEZZA ___), SU STRADA PUBBLICA / APERTA AL PUBBLICO, CONSUMAVA UNA BEVANDA (___) CONTENUTA IN BOTTIGLIA DI VETRO / LATTINA NELLA FASCIA ORARIA VIETATA DALLE 24:00 ALLE 07:00.',
  norma:['Art. 13 c.4 Reg. P.U.: «Dalle ore 24.00 alle ore 7.00 nelle strade pubbliche o aperte al pubblico è altresì vietato il consumo di qualsiasi bevanda in bottiglie di vetro e lattine.»', N_7BIS] });

/* ── Movida e ordinanze ───────────────────────────────────────────── */
['os872-asporto','os872-chiusura'].forEach(id => dicitura(id, { norma:['Art. 10 c.1 L. 447/1995: «chiunque non ottempera al provvedimento legittimamente adottato dall\'autorità competente ai sensi dell\'articolo 9, è punito con la sanzione amministrativa del pagamento di una somma da 2.000 euro a 20.000 euro».'] }));
['os25-asporto','os25-chiusura','os-dic-asporto','os-dic-chiusura'].forEach(id => dicitura(id, { norma:[N_7BIS_ORD] }));
dicitura('os32-chiusura', {
  titolo:'O.S. 32/2026 movida: esercizio aperto oltre l\'orario massimo di chiusura (01:00 dom–gio, 02:00 ven, 03:00 sab)',
  norma:['O.S. 32/2026: chiusura «dalla domenica al giovedì alle ore 01:00 del giorno successivo», «il venerdì alle ore 02:00 del giorno successivo», «il sabato alle ore 03:00 del giorno successivo».', 'O.S. 32/2026: «È consentita, ferma l\'inderogabilità dell\'orario di chiusura, una tolleranza massima di trenta minuti esclusivamente per il ricovero delle attrezzature e per la pulizia degli spazi interni ed esterni dell\'esercizio.»', N_7BIS_ORD] });
dicitura('os32-asporto', {
  titolo:'O.S. 32/2026 movida: vendita o somministrazione per asporto di bevande alcoliche tra le 24 e le 6',
  norma:['O.S. 32/2026: «Il divieto della vendita e della somministrazione per asporto di bevande alcoliche dalle ore 24.00 alle ore 06:00 del giorno seguente».', N_7BIS_ORD] });
dicitura('rpu-ord-notte', {
  titolo:'Inosservanza dell\'ordinanza sindacale di chiusura notturna nelle aree dell\'Allegato 1 Reg. P.U.',
  descr:'Nelle aree dell\'Allegato 1 il Sindaco può fissare con ordinanza l\'orario di chiusura di somministrazione, vicinato alimentare, artigiani alimentari e chioschi, con 30 minuti di tolleranza solo per attrezzature e pulizia. Si contesta con gli estremi dell\'ordinanza in vigore.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___ DEL ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', CON AVVENTORI E SERVIZIO IN CORSO, IN ___, AREA COMPRESA NELL\'ALLEGATO 1 DEL REG. P.U., PROSEGUIVA L\'ATTIVITA\' DI ___ OLTRE L\'ORARIO DI CHIUSURA DELLE ORE ___ FISSATO DALL\'ORDINANZA SINDACALE N. ___ DEL ___, E NON PER IL SOLO RICOVERO DELLE ATTREZZATURE E LA PULIZIA.',
  norma:['Art. 13 c.11 Reg. P.U.: «sono consentiti 30 (trenta) minuti di tolleranza per il ricovero delle attrezzature e la pulizia degli spazi antistanti e interni al locale stesso».', 'Art. 13 c.13 Reg. P.U.: «L\'inosservanza delle ordinanze emanate dal Sindaco come disposto ai commi 11 e 12 del presente articolo è punita con la sanzione amministrativa pecuniaria del pagamento di una somma da 500 euro a 5.000 euro.»'] });

/* ── Inquinamento acustico ────────────────────────────────────────── */
dicitura('acu-a', {
  titolo:'Attività musicale, dal vivo o riprodotta, senza nulla osta di impatto acustico',
  descr:'L\'esercizio che usa impianti di diffusione sonora o fa musica dal vivo deve avere la documentazione di impatto acustico e il nulla osta del Comune. Si contesta quando l\'attività musicale è in corso e il nulla osta non c\'è.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', CONSENTIVA L\'ESECUZIONE DI ATTIVITA\' MUSICALE DAL VIVO / RIPRODOTTA ALL\'INTERNO DEL LOCALE, CON N. ___ DIFFUSORI SONORI DI TIPO ___ DA ___ WATT, SENZA ESSERE IN POSSESSO DEL PRESCRITTO NULLA OSTA DI IMPATTO ACUSTICO. ALLA RICHIESTA DEGLI AGENTI NON ESIBIVA ALCUNA DOCUMENTAZIONE ACUSTICA.',
  norma:[N_447_8, N_447_10] });
dicitura('acu-b', {
  titolo:'Attività musicale in violazione delle prescrizioni del nulla osta di impatto acustico',
  descr:'Il nulla osta di impatto acustico contiene prescrizioni su orari, potenza dei diffusori, porte e finestre chiuse. Si contesta quando il locale ha il titolo ma non rispetta una prescrizione, che va riportata nel verbale.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', PUR IN POSSESSO DEL NULLA OSTA DI IMPATTO ACUSTICO PROT. ___ DEL ___, CONSENTIVA L\'ESECUZIONE DI ATTIVITA\' MUSICALE DAL VIVO / RIPRODOTTA SENZA RISPETTARE LA PRESCRIZIONE DEL TITOLO CHE IMPONE ___, IN QUANTO ___.',
  norma:[N_447_8, N_447_10] });
dicitura('acu-c', {
  titolo:'Emissione sonora nell\'area esterna del locale, anche in filodiffusione, non consentita dal nulla osta',
  descr:'Il nulla osta riguarda la musica all\'interno del locale e non consente di diffonderla nell\'area esterna. Si contesta quando ci sono diffusori in funzione all\'esterno, anche in filodiffusione.',
  norma:[N_447_8, N_447_10] });
dicitura('acu-d', {
  titolo:'Impianto di diffusione sonora difforme dalla dichiarazione semplificata di impatto acustico (D.P.R. 227/2011)',
  descr:'Chi resta entro i limiti di rumore può presentare una dichiarazione sostitutiva al posto della documentazione completa, indicando il tipo di impianto. Si contesta quando i diffusori trovati sono diversi da quelli dichiarati.',
  norma:['Art. 4 c.1 D.P.R. 227/2011: per gli esercizi con impianti di diffusione sonora «è fatto obbligo di predisporre adeguata documentazione di previsione di impatto acustico»; resta la dichiarazione sostitutiva «ove non vengano superati i limiti di emissione di rumore di cui al comma 2».', N_447_10],
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', PUR AVENDO PRESENTATO DICHIARAZIONE SOSTITUTIVA DI IMPATTO ACUSTICO AI SENSI DEL D.P.R. 227/2011 PROT. ___ DEL ___, CONSENTIVA ATTIVITA\' MUSICALE CON N. ___ DIFFUSORI DI TIPO ___ DA ___ WATT, DIFFORMI DA QUELLI ASSEVERATI (N. ___ DI TIPO ___ DA ___ WATT).' });
dicitura('rpu-quiete', {
  titolo:'Suoni udibili all\'esterno del locale oltre i limiti, schiamazzi o musica ad eccessivo volume',
  descr:'I gestori devono assicurare che suoni e rumori dei locali al chiuso non siano udibili all\'esterno oltre i limiti. Sono vietati anche schiamazzi e impianti musicali o televisivi ad eccessivo volume che disturbano il riposo. Si contesta all\'esercente quando il rumore disturba fuori dal locale.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', DIFFONDEVA MUSICA / SUONI AD ECCESSIVO VOLUME MEDIANTE ___, CHIARAMENTE UDIBILI ALL\'ESTERNO DEL LOCALE FINO A CIRCA ML ___ (CON PORTE / FINESTRE APERTE), TALI DA PROVOCARE DISTURBO AL RIPOSO DELLE PERSONE.',
  norma:['Art. 12 c.2 Reg. P.U.: i locali al chiuso devono essere «strutturati in modo tale che suoni e rumori non siano udibili all\'esterno oltre i limiti di accettabilità come previsto dalla L. 447/1995».', 'Art. 12 c.3 Reg. P.U.: «Sono vietate tutte le emissioni rumorose nell\'ambiente abitativo o nell\'ambiente esterno tali da provocare fastidio o disturbo al riposo ed alle attività umane, attraverso schiamazzi o l\'uso ad eccessivo volume di impianti musicali o televisivi.»', N_12_7],
  note:'Il testo coordinato vigente non contiene una regola "niente musica verso l\'esterno dalle 24". Limitatori di livello: art. 4 Reg. serena convivenza (Del. C.C. 54/2022), solo dove la vigilanza ha accertato il superamento delle soglie. Se contesti il c.2 (superamento dei limiti) serve una misura fonometrica; il c.3 si fonda sul disturbo percepito e descritto.' });
dicitura('cp-659', {
  norma:['Art. 659 c.1 c.p.: «Chiunque, mediante schiamazzi o rumori, ovvero abusando di strumenti sonori o di segnalazioni acustiche […] disturba le occupazioni o il riposo delle persone, ovvero gli spettacoli, i ritrovi o i trattenimenti pubblici, è punito con l\'arresto fino a tre mesi o con l\'ammenda».', 'Art. 659 c.2 c.p.: l\'ammenda si applica «a chi esercita una professione o un mestiere rumoroso contro le disposizioni della legge o le prescrizioni dell\'Autorità».', 'Art. 659 c.3 c.p.: nel caso del c.1 «la contravvenzione è punibile a querela della persona offesa, salvo che il fatto abbia ad oggetto spettacoli, ritrovi o trattenimenti pubblici».'] });

/* ── Suolo pubblico e dehors (testi per il verbale invariati) ─────── */
dicitura('suolo-abusivo', {
  titolo:'Occupazione abusiva di suolo pubblico con tavoli, sedie o altri arredi, senza concessione',
  descr:'Chi colloca tavoli, sedie o altri arredi su strada o marciapiede senza concessione, o con concessione scaduta, occupa abusivamente il suolo. Si contesta con verbale C.d.S.; ne segue l\'obbligo di rimuovere le opere a proprie spese, oltre al recupero del canone.',
  norma:[N_CDS4, N_CDS5] });
dicitura('suolo-eccedente', {
  titolo:'Occupazione di suolo pubblico eccedente i metri quadri della concessione',
  descr:'Chi ha la concessione ma occupa una superficie maggiore di quella concessa non rispetta le prescrizioni del titolo. Si contesta misurando l\'occupazione e indicando nel verbale metri concessi, metri occupati ed eccedenza.',
  norma:[N_CDS4, N_CDS5] });
dicitura('suolo-difforme', {
  titolo:'Occupazione di suolo pubblico difforme dalla concessione per tipologia, posizione o elementi',
  descr:'Chi resta nei metri quadri concessi ma usa elementi, posizione o tipologia di dehors diversi dal titolo e dalla planimetria non rispetta le prescrizioni della concessione. Si contesta indicando nel verbale ogni difformità.',
  norma:[N_CDS4, N_CDS5] });
dicitura('suolo-qr', {
  titolo:'Mancata esposizione al pubblico del QR code della concessione di suolo pubblico',
  descr:'Il QR code riportato in calce alla concessione di suolo permette di vedere la planimetria e confrontarla con l\'occupazione reale. Tutti i concessionari devono esporlo al pubblico in modo ben visibile. Si contesta quando il provvedimento lo riporta e non è esposto.',
  norma:['Art. 3 Reg. serena convivenza: «è fatto obbligo di esposizione al pubblico del QR code, in modo ben visibile, a tutti i concessionari di suolo pubblico».', N_CONV5] });
dicitura('suolo-conv-obblighi', {
  titolo:'Obblighi di convivenza dell\'esercente: spazi non puliti, cartellonistica non esposta, arredi utilizzabili di notte',
  descr:'L\'esercente deve assicurare la pulizia degli spazi concessi e antistanti, esporre la cartellonistica del Comune su convivenza e rumore e rendere inutilizzabili gli arredi esterni nella chiusura notturna. Si contesta per ciascun obbligo non rispettato.',
  norma:['Art. 3 lett. a) Reg. serena convivenza: «assicurare negli spazi concessi ed in quelli immediatamente antistanti l\'attività la completa pulizia».', 'Lett. b): «esporre idonea cartellonistica sulle norme di convivenza pacifica, sulle emissioni sonore e sulle sanzioni previste per il disturbo della quiete pubblica».', 'Lett. c): «a rendere inutilizzabili da eventuali passanti gli arredi, tavoli, sedie e ombrelloni, presenti all\'esterno dei locali».', N_CONV5],
  note:'Nel testo lascia solo la lettera contestata. Gli obblighi valgono per pubblici esercizi, circoli, esercizi commerciali e artigiani alimentari, anche senza concessione di suolo: in quel caso togli dal testo il riferimento alla concessione. Pulizia: si sovrappone all\'art. 16 Reg. P.U. (stessi importi), valuta la norma speciale. Lett. c: coerente con l\'art. 16 Reg. dehors (rimozione degli arredi alla chiusura).' });
dicitura('rpu-schermi', {
  titolo:'Schermi o proiezioni rivolti verso la pubblica via da esercizio senza concessione di suolo pubblico',
  descr:'L\'esercizio commerciale senza concessione di suolo pubblico non può rivolgere schermi o altri sistemi di proiezione verso la strada, se possono distrarre e ostacolare la circolazione di veicoli o pedoni. Si contesta quando lo schermo è in funzione.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', PRIVO DI CONCESSIONE PER L\'OCCUPAZIONE DI SUOLO PUBBLICO, TENEVA IN FUNZIONE N. ___ SCHERMO / PROIETTORE RIVOLTO VERSO LA PUBBLICA VIA, CHE TRASMETTEVA ___, TALE DA PROCURARE DISTRAZIONE CON CONSEGUENTE OSTACOLO ALLA SICUREZZA DELLA CIRCOLAZIONE VEICOLARE / PEDONALE.',
  norma:['Art. 14 Reg. P.U.: è vietato agli esercizi privi di concessione di suolo «rivolgere schermi o altri sistemi di proiezione verso la pubblica via, qualora possa procurare distrazione con conseguente ostacolo alla scorrevolezza o alla sicurezza della circolazione veicolare o pedonale».', N_7BIS] });

/* ── Polizia e sicurezza urbana ───────────────────────────────────── */
dicitura('rpu-pulizia', {
  titolo:'Mancata pulizia dello spazio pubblico antistante l\'esercizio (raggio di almeno 2 metri)',
  descr:'L\'esercente deve tenere puliti e in ordine gli spazi pubblici davanti all\'esercizio e il suolo occupato, per almeno due metri, durante l\'apertura, subito dopo il carico e scarico e subito dopo la chiusura. Si contesta quando l\'area è sporca.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', NON PROVVEDEVA ALLA PULIZIA DELLO SPAZIO PUBBLICO ANTISTANTE L\'ESERCIZIO / DEL SUOLO PUBBLICO OCCUPATO, PER UN RAGGIO NON INFERIORE A DUE METRI, CHE RISULTAVA SPORCO PER LA PRESENZA DI ___ (CARTE, BICCHIERI, MOZZICONI, RESIDUI DI CIBO).',
  norma:['Art. 16 c.1 Reg. P.U.: «Gli esercenti sono tenuti alla pulizia degli spazi pubblici antistanti l\'esercizio commerciale e il suolo pubblico eventualmente occupato, per un raggio non inferiore a due metri.»', N_16_4],
  note:'La pulizia è l\'art. 16 del testo coordinato vigente (l\'art. 17 è la vigilanza). Sanzione nella misura massima del 7-bis (€ 500), misura ridotta € 250 (c.4).' });
dicitura('rpu-conferimento', {
  titolo:'Esercente: rifiuti dell\'attività conferiti in modo non conforme alle disposizioni comunali',
  descr:'L\'esercente conferisce i rifiuti prodotti dall\'attività commerciale o artigianale rispettando le disposizioni comunali su orari, contenitori e sacchi. Si contesta il conferimento non conforme, indicando la regola non rispettata.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', CONFERIVA I RIFIUTI PRODOTTI NELL\'ESERCIZIO DELL\'ATTIVITA\' (___) IN MODO NON CONFORME ALLE DISPOSIZIONI COMUNALI IN MATERIA, IN QUANTO DEPOSITATI ___ (FUORI ORARIO / FUORI DAI CONTENITORI / IN SACCHI NON CONFORMI / NON DIFFERENZIATI).',
  norma:['Art. 16 c.2 Reg. P.U.: «Gli esercenti conferiscono i rifiuti prodotti durante l\'esercizio dell\'attività commerciale e artigianale nel rispetto delle specifiche disposizioni comunali emanate in materia.»', N_16_4] });
dicitura('rpu-differenziata', {
  titolo:'Mancata predisposizione dei contenitori per la raccolta differenziata nei locali dell\'esercizio',
  descr:'Esercizi commerciali, pubblici esercizi, circoli e associazioni devono predisporre contenitori differenziati per il pubblico, conferire i rifiuti in forma differenziata e prevedere spazi interni per le attrezzature. Si contesta quando mancano o sono lasciati su suolo pubblico.',
  testo:'ALL\'ATTO DEL CONTROLLO, APERTO AL PUBBLICO E IN PIENA ATTIVITA\', NON AVEVA PREDISPOSTO CONTENITORI DIFFERENZIATI PER IL PUBBLICO / NON CONFERIVA I RIFIUTI IN FORMA DIFFERENZIATA / NON AVEVA PREVISTO IDONEI SPAZI INTERNI PER LE ATTREZZATURE DELLA RACCOLTA / COLLOCAVA N. ___ CONTENITORI SU SUOLO PUBBLICO.',
  norma:['Art. 16 c.3 Reg. P.U.: i gestori «sono tenuti a predisporre contenitori differenziati per il pubblico ed a conferire i rifiuti in forma differenziata. A tal fine, sono tenuti a prevedere idonei spazi interni per allocare le attrezzature destinate alla raccolta differenziata dei rifiuti.»', N_16_4] });
dicitura('rpu-riparazioni', {
  titolo:'Riparazione di veicoli, lavorazioni artigianali o deposito di cose su suolo pubblico con ostacolo alla circolazione',
  descr:'Carrozzerie, officine, autolavaggi, falegnami, fabbri e artigiani non possono lavorare o depositare cose e veicoli su suolo pubblico e sui passi carrabili, se ostacolano la circolazione. Restano ferme le sanzioni del C.d.S.',
  testo:'ALL\'ATTO DEL CONTROLLO, IN ___ (ALTEZZA ___), ESERCENTE L\'ATTIVITA\' DI ___, SVOLGEVA SU SUOLO PUBBLICO / PASSO CARRABILE LA LAVORAZIONE DI ___ / DEPOSITAVA ___ OGGETTO DEL PROPRIO LAVORO, PER CIRCA MQ ___, OSTACOLANDO LA SCORREVOLEZZA E LA SICUREZZA DELLA CIRCOLAZIONE VEICOLARE / PEDONALE, IN QUANTO ___.',
  norma:['Art. 15 c.1 Reg. P.U.: è vietato «svolgere sul suolo pubblico e/o ad uso pubblico e sugli spazi adibiti ai passi carrabili qualsiasi tipo di lavorazione o depositare cose o veicoli e ogni tipo di manufatto oggetto del proprio lavoro, qualora lo svolgimento dell\'attività sia di ostacolo alla scorrevolezza o alla sicurezza della circolazione veicolare o pedonale».'] });
dicitura('rpu-procacciatore', {
  titolo:'Procacciatore di clienti per l\'autorimessa con intralcio al traffico',
  descr:'È vietato intralciare il traffico procacciando clienti per un\'autorimessa, in prossimità della stessa, o durante l\'ingresso e l\'uscita dei veicoli. L\'intralcio va descritto nel verbale: è un elemento della violazione. Si contesta anche all\'autorimessa come obbligata in solido.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, IN ___ (ALTEZZA ___), IN PROSSIMITA\' DELL\'AUTORIMESSA ___, SVOLGEVA L\'ATTIVITA\' DI PROCACCIATORE DI CLIENTI PER LA STESSA, FERMANDO I VEICOLI IN TRANSITO / AGEVOLANDONE L\'INGRESSO E L\'USCITA, COSI\' INTRALCIANDO IL TRAFFICO, IN QUANTO ___.',
  norma:['Art. 6 c.3 Reg. P.U.: «È vietato intralciare il traffico svolgendo l\'attività di procacciatore di clienti per l\'esercizio dell\'attività di autorimessa, in prossimità della stessa, nonché durante le operazioni che facilitano l\'ingresso o l\'uscita dei veicoli dalla suddetta. La violazione al presente comma è punita con la misura massima della sanzione pecuniaria di cui all\'art. 7-bis, del D.Lgs. n. 267/00.»'],
  fonte:F_RPU });
dicitura('rpu-generico', {
  descr:'Le violazioni del Reg. P.U. per cui non è indicata una sanzione specifica sono punite con la sanzione generale dell\'art. 18. Si usa dopo aver controllato nella mappa degli articoli che la norma violata non abbia una sanzione propria.',
  norma:['Art. 18 c.1 Reg. P.U.: «Le violazioni alle disposizioni del presente Regolamento, per le quali non è indicata una specifica sanzione, sono punite, ai sensi degli artt. 7-bis del Decreto Legislativo n. 267 del 18 agosto 2000 e 16, comma 1, della Legge n. 689 del 24 novembre 1981, con la sanzione amministrativa pecuniaria prevista. Per qualsiasi violazione è possibile procedere al sequestro amministrativo».', N_7BIS] });

/* ── Arte di strada ───────────────────────────────────────────────── */
dicitura('arte-orario', {
  titolo:'Esibizione di arte di strada fuori dalla fascia oraria consentita',
  descr:'L\'arte di strada è consentita solo negli orari del regolamento: dalle 9:30 alle 24 da maggio a settembre; da ottobre ad aprile fino alle 23, alle 23:30 il venerdì e alle 24 il sabato e i prefestivi. Si contesta l\'esibizione fuori orario con cessazione immediata.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___ DEL ___, IN ___ (ALTEZZA ___), EFFETTUAVA UN\'ESIBIZIONE DI ARTE DI STRADA (___) FUORI DALLA FASCIA ORARIA CONSENTITA, CHE PER IL GIORNO E IL PERIODO DELL\'ACCERTAMENTO VA DALLE ORE ___ ALLE ORE ___. SI DISPONEVA LA CESSAZIONE DELL\'ESIBIZIONE.',
  norma:['Art. 6 c.1 Reg. Arte di strada: «dal 1 maggio al 30 settembre dalle ore 9.30 alle ore 24.00»; dal 1 ottobre al 30 aprile «dal lunedì al giovedì dalle ore 9.30 alle ore 23.00», «il venerdì dalle ore 9.30 alle 23.30», «il sabato e prefestivi dalle ore 9.30 alle 24.00», «la domenica e festivi dalle ore 9.30 alle ore 23.00».', 'Art. 6 c.2: la domenica e nei festivi le esibizioni con emissioni sonore «non possono iniziare prima delle ore 10.30».', N_ARTE9] });
dicitura('arte-luoghi', {
  titolo:'Esibizione di arte di strada in luogo vietato o a distanza insufficiente da ospedali, scuole ed esercizi',
  descr:'Non ci si può esibire sui sagrati, su monumenti e fontane e vicino a edifici monumentali. Cantanti e suonatori stanno ad almeno 30 metri da ospedali, università, biblioteche e scuole. Con i negozi aperti servono 1 metro dal ciglio del marciapiede e 1,5 dalle vetrine.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, IN ___ (ALTEZZA ___), EFFETTUAVA UN\'ESIBIZIONE DI ARTE DI STRADA (___) SUL SAGRATO / SU MONUMENTO O FONTANA / IN PROSSIMITA\' DELL\'EDIFICIO MONUMENTALE ___ / A CIRCA ML ___ DA ___, A DISTANZA INFERIORE A QUELLA PRESCRITTA DI ML ___. SI DISPONEVA LA CESSAZIONE DELL\'ESIBIZIONE.',
  norma:['Art. 5 c.3 Reg. Arte di strada: l\'attività «non è consentito sui sagrati dei luoghi di culto, monumenti e fontane ed in prossimità di palazzi ed edifici monumentali».', 'Art. 5 c.4: cantanti e suonatori non «ad una distanza inferiore a metri 30 da plessi ospedalieri e case di cura, nonché da Università, biblioteche e scuole».', 'Art. 5 c.5: «ad una distanza minima di metri 1 dal ciglio del marciapiede e/o di metri 1,5 dalle vetrine».', N_ARTE9] });
dicitura('arte-distanze', {
  titolo:'Esibizione di arte di strada troppo vicina a un altro artista o oltre tre ore nello stesso luogo',
  descr:'Tra un artista e l\'altro servono almeno 10 metri, 25 se c\'è musica o recitazione. Nello stesso luogo si resta al massimo tre ore effettive, poi ci si sposta di almeno 200 metri; per cantanti e suonatori contano le due ore di pausa. Si contesta con cessazione dell\'esibizione.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, IN ___ (ALTEZZA ___), EFFETTUAVA UN\'ESIBIZIONE DI ARTE DI STRADA (___) A CIRCA ML ___ DA ALTRO ARTISTA, A DISTANZA INFERIORE AI 10 / 25 METRI PRESCRITTI / NELLO STESSO LUOGO DALLE ORE ___ ALLE ORE ___, OLTRE LE TRE ORE CONSENTITE. SI DISPONEVA LA CESSAZIONE DELL\'ESIBIZIONE.',
  norma:['Art. 7 c.1 Reg. Arte di strada: «mai a meno di 10 metri da un altro artista. Qualora l\'esibizione dell\'artista di strada preveda recitazione o emissione di musica, la distanza da osservare è pari a almeno 25 metri.»', 'Art. 7 c.2: l\'attività «può essere realizzata nello stesso luogo per una durata non superiore a tre ore effettive di spettacolo».', N_ARTE9] });
dicitura('arte-amplificatori', {
  titolo:'Uso di amplificatori o strumenti a percussione in piazze, strade e spazi pubblici (a ogni ora)',
  descr:'In piazze, strade e altri spazi pubblici è vietato a chiunque, a ogni ora, usare strumenti di amplificazione, comunque alimentati, e percussioni. Vale anche per l\'arte di strada. Sono esclusi solo spettacoli e manifestazioni temporanee autorizzati.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, IN ___ (ALTEZZA ___), SU STRADA / PIAZZA PUBBLICA, DURANTE UN\'ESIBIZIONE DI ARTE DI STRADA, UTILIZZAVA STRUMENTI DI AMPLIFICAZIONE (___) / DI PERCUSSIONE (___), SENZA ALCUNA AUTORIZZAZIONE PER SPETTACOLO O MANIFESTAZIONE TEMPORANEA. SI DISPONEVA LA CESSAZIONE DELL\'ESIBIZIONE.',
  norma:['Art. 12 c.4 Reg. P.U.: «nelle piazze, strade o altri spazi pubblici è fatto divieto a chiunque l\'utilizzo di strumenti di amplificazione, comunque alimentati, e l\'utilizzo di strumenti di percussione. Questa disposizione si attua anche alla disciplina dell\'Arte di Strada».', N_12_7],
  note:'L\'art. 12 c.4 del testo coordinato vigente non ha un orario: il divieto vale a ogni ora. Il Reg. Arte di strada potrebbe indicare aree dove sono consentiti, ma oggi non ne prevede. Per lo stesso fatto una sola contestazione (specialità, art. 9 L. 689/1981).' });
dicitura('arte-acustica', {
  titolo:'Esibizione di arte di strada oltre i limiti acustici o con disturbo della quiete pubblica',
  descr:'Le esibizioni di cantanti, suonatori e simili devono rispettare le norme sull\'inquinamento acustico e non disturbare la quiete pubblica. Si contesta con cessazione dell\'esibizione e, se c\'è disturbo, con il Reg. P.U.',
  testo:'ALL\'ATTO DEL CONTROLLO, ALLE ORE ___, IN ___ (ALTEZZA ___), DURANTE UN\'ESIBIZIONE DI ARTE DI STRADA (___), PRODUCEVA MEDIANTE ___ EMISSIONI SONORE UDIBILI FINO A CIRCA ML ___, TALI DA DISTURBARE LA QUIETE PUBBLICA E IL RIPOSO DELLE PERSONE. SI DISPONEVA LA CESSAZIONE DELL\'ESIBIZIONE.',
  norma:['Art. 7 c.4 Reg. Arte di strada: le esibizioni si svolgono «nel rispetto delle norme vigenti in materia di inquinamento acustico e ambientale».', 'Art. 12 c.1 Reg. P.U.: «È fatto espresso divieto a chiunque, nei luoghi pubblici e privati, di disturbare la quiete pubblica con il proprio comportamento o attraverso la propria attività o mestiere.»', N_12_7] });

/* ── Strutture ricettive ──────────────────────────────────────────── */
dicitura('ric-bb-noscia', {
  titolo:'Esercizio dell\'attività di Bed & Breakfast senza SCIA',
  descr:'Il Bed & Breakfast è l\'offerta di alloggio e prima colazione da parte di un nucleo familiare in parte della propria abitazione, per non più di quattro camere e otto posti letto. Si contesta quando la struttura è operativa (ospiti, annunci, prenotazioni) senza SCIA protocollata.',
  testo:'ALL\'ATTO DEL CONTROLLO, NELL\'IMMOBILE SITO IN ___, ESERCITAVA ATTIVITA\' RICETTIVA DI BED & BREAKFAST, CON N. ___ CAMERE E N. ___ POSTI LETTO, OFFRENDO ALLOGGIO A PAGAMENTO A N. ___ OSPITI PRESENTI, SENZA AVER PRESENTATO LA PRESCRITTA SCIA AL SUAP DEL COMUNE DI NAPOLI. ALLA RICHIESTA DEGLI AGENTI NON ESIBIVA ALCUN TITOLO ABILITATIVO.',
  norma:['Art. 1 c.1 L.R. 5/2001: è Bed & Breakfast «l\'offerta di alloggio e prima colazione esercitata da un nucleo familiare utilizzando parte della propria abitazione, per non più di quattro camere e otto posti letto».', 'Art. 10 c.1 L.R. 5/2001: chi esercita «senza aver presentato regolare segnalazione certificata di inizio attività […] è soggetto alla sanzione amministrativa del pagamento della somma da euro 1.550,00 a euro 4.130,00».'] });
dicitura('ric-bb-residenza', {
  titolo:'Bed & Breakfast: titolare senza residenza o stabile domicilio nella struttura',
  norma:['Art. 1 c.5 L.R. 5/2001: l\'attività «comporta, per i titolari dell\'abitazione, l\'obbligo di residenza o di stabile domicilio nella stessa».', 'Art. 4 c.2 L.R. 5/2001: «Il Comune, previa diffida, può sospendere temporaneamente l\'attività».'] });
dicitura('ric-l17-noscia', {
  titolo:'Struttura extralberghiera senza SCIA: affittacamere, casa vacanze, casa per ferie, ostello, casa religiosa',
  descr:'Le strutture extralberghiere della L.R. 17/2001 (affittacamere, case vacanze, case per ferie, ostelli, case religiose di ospitalità) possono funzionare solo con regolare SCIA al SUAP. Si contesta a chi le fa funzionare senza averla presentata.',
  testo:'ALL\'ATTO DEL CONTROLLO, NELL\'IMMOBILE SITO IN ___, FACEVA FUNZIONARE UNA STRUTTURA RICETTIVA EXTRALBERGHIERA DI TIPO ___ CON N. ___ CAMERE E N. ___ POSTI LETTO, OSPITANDO A PAGAMENTO N. ___ PERSONE, SENZA AVER PRESENTATO LA PRESCRITTA SCIA AL SUAP DEL COMUNE DI NAPOLI. ALLA RICHIESTA DEGLI AGENTI NON ESIBIVA ALCUN TITOLO ABILITATIVO.',
  norma:['Art. 15 c.1 L.R. 17/2001: «Chiunque fa funzionare una delle strutture ricettive disciplinate dalla presente Legge senza aver presentato regolare segnalazione certificata di inizio attività […] è soggetto alla sanzione amministrativa del pagamento della somma da euro 2.000,00 ad euro 10.000,00.»'] });
dicitura('ric-loc-impresa', {
  titolo:'Locazione turistica o breve in forma imprenditoriale (dal 3° immobile) senza SCIA',
  descr:'Chi esercita la locazione turistica o breve in forma imprenditoriale, anche tramite intermediario, deve presentare la SCIA al SUAP. Con tre o più immobili l\'impresa si presume. Si contesta a chi gestisce almeno tre unità con la sola comunicazione o senza titolo.',
  testo:'ALL\'ATTO DEL CONTROLLO, LOCATORE DI N. ___ UNITA\' IMMOBILIARI DESTINATE A LOCAZIONE BREVE / PER FINALITA\' TURISTICHE, TRA CUI QUELLA SITA IN ___, OCCUPATA DA N. ___ OSPITI, ESERCITAVA L\'ATTIVITA\' IN FORMA IMPRENDITORIALE SENZA AVER PRESENTATO LA PRESCRITTA SCIA AL SUAP DEL COMUNE DI NAPOLI.',
  norma:['Art. 13-ter c.8 D.L. 145/2023: chi esercita l\'attività «in forma imprenditoriale […] è soggetto all\'obbligo di segnalazione certificata di inizio attività (SCIA)».', N_13T9 + 'l\'esercizio «in assenza della SCIA di cui al comma 8 del presente articolo è punito con la sanzione pecuniaria da euro 2.000 a euro 10.000, in relazione alle dimensioni della struttura o dell\'immobile».'] });
dicitura('ric-loc-comunic', {
  titolo:'Locazione breve senza la comunicazione preventiva al Comune',
  descr:'Chi esercita la locazione breve deve comunicare al Comune, prima dell\'inizio, dati catastali, indirizzo, camere, posti letto e propri recapiti. Si contesta quando l\'immobile è locato ai turisti senza la comunicazione.',
  testo:'ALL\'ATTO DEL CONTROLLO, LOCATORE DELL\'UNITA\' IMMOBILIARE SITA IN ___, CON N. ___ CAMERE E N. ___ POSTI LETTO, CONCESSA IN LOCAZIONE BREVE A N. ___ OSPITI PRESENTI DAL ___, NON AVEVA EFFETTUATO AL COMUNE DI NAPOLI, PRIMA DELL\'INIZIO DELL\'ATTIVITA\', LA PRESCRITTA COMUNICAZIONE DEI DATI DELL\'ALLOGGIO E DEL LOCATORE.',
  norma:['Art. 13 c.5 quater lett. a) L.R. 16/2019: occorre «comunicare al Comune, prima dell\'inizio dell\'attività di locazione, i dati catastali, l\'indirizzo, il numero di camere o unità abitative e dei posti letto dell\'alloggio».', 'Art. 13 c.5 quinquies L.R. 16/2019: «La mancata comunicazione ai Comuni, ai sensi del comma 5 quater, comporta la sanzione pecuniaria, irrogata dal Comune competente, da cinquecento a duemila euro.»'],
  note:'Misura ridotta: un terzo di € 2.000, cioè € 666,67.' });
dicitura('ric-cin-privo', {
  titolo:'Struttura ricettiva o immobile in locazione turistica o breve privo di CIN',
  descr:'Strutture alberghiere ed extralberghiere e immobili in locazione turistica o breve devono avere il Codice Identificativo Nazionale, assegnato dal Ministero del Turismo su istanza. Si contesta al titolare della struttura, o a chi propone o concede in locazione l\'immobile, senza CIN.',
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA RICETTIVA DI TIPO ___ / LOCATORE DELL\'UNITA\' IMMOBILIARE SITA IN ___, CON N. ___ CAMERE E N. ___ POSTI LETTO, DESTINATA A ___, ESERCITAVA L\'ATTIVITA\' IN ASSENZA DEL PRESCRITTO CODICE IDENTIFICATIVO NAZIONALE (CIN), CHE NON RISULTAVA RICHIESTO / ASSEGNATO.',
  norma:[N_13T9 + 'il titolare di una struttura «priva di CIN nonché chiunque propone o concede in locazione […] unità immobiliari o porzioni di esse prive di CIN è punito con la sanzione pecuniaria da euro 800 a euro 8.000, in relazione alle dimensioni della struttura o dell\'immobile».'],
  note:'Il c.3 regola la richiesta e l\'assegnazione del CIN; il fatto punito (struttura o immobile privo di CIN) è descritto nel c.9, che fissa anche la sanzione. Nel verbale cita entrambi.' });
dicitura('ric-cin-esposizione', {
  titolo:'CIN non esposto all\'esterno dello stabile o non indicato negli annunci',
  descr:'Il CIN va esposto all\'esterno dello stabile in cui si trova l\'appartamento o la struttura e indicato in ogni annuncio, ovunque pubblicato. Si contesta quando il CIN esiste ma non è esposto o non è riportato negli annunci. L\'annuncio irregolare va rimosso subito.',
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA / LOCATORE DELL\'UNITA\' IMMOBILIARE SITA IN ___, IN POSSESSO DEL CIN N. ___, NON LO ESPONEVA ALL\'ESTERNO DELLO STABILE IN CUI E\' COLLOCATA / NON LO INDICAVA NELL\'ANNUNCIO PUBBLICATO SU ___, CONSULTATO IN DATA ___.',
  norma:['Art. 13-ter c.6 D.L. 145/2023: il soggetto «è tenuto ad esporre il CIN all\'esterno dello stabile in cui è collocato l\'appartamento o la struttura […] nonché ad indicarlo in ogni annuncio ovunque pubblicato e comunicato».', N_13T9 + '«La mancata esposizione e indicazione del CIN […] è punita con la sanzione pecuniaria da euro 500 a euro 5.000 […] e con la sanzione dell\'immediata rimozione dell\'annuncio irregolare pubblicato.»'],
  note:'Il precetto è il c.6, la sanzione è nel c.9.' });
dicitura('ric-sicurezza', {
  titolo:'Locazione breve o turistica: assenza di rilevatori di gas e monossido di carbonio o di estintori',
  testo:'ALL\'ATTO DEL CONTROLLO, NELL\'UNITA\' IMMOBILIARE SITA IN ___, DI CIRCA MQ ___ SU N. ___ PIANI, CONCESSA IN LOCAZIONE BREVE / PER FINALITA\' TURISTICHE, NON RISULTAVANO INSTALLATI IL DISPOSITIVO PER LA RILEVAZIONE DI GAS COMBUSTIBILI / IL DISPOSITIVO PER LA RILEVAZIONE DEL MONOSSIDO DI CARBONIO / GLI ESTINTORI PORTATILI NEL NUMERO PRESCRITTO.',
  norma:['Art. 13-ter c.7 D.L. 145/2023: «tutte le unità immobiliari sono dotate di dispositivi per la rilevazione di gas combustibili e del monossido di carbonio funzionanti nonché di estintori portatili a norma di legge», «in ragione di uno ogni 200 metri quadrati di pavimento, o frazione, con un minimo di un estintore per piano».', N_13T9 + 'la mancanza di questi requisiti è punita «con la sanzione pecuniaria da euro 600 a euro 6.000 per ciascuna violazione accertata».'] });
dicitura('ric-alloggiati', {
  titolo:'Mancata comunicazione alla Questura delle generalità delle persone alloggiate (Alloggiati Web)',
  descr:'Gestori di strutture ricettive, affittacamere e locatori brevi devono comunicare alla Questura, entro 24 ore dall\'arrivo, le generalità delle persone alloggiate. L\'omissione è un reato contravvenzionale: si procede con informativa alla Procura.',
  testo:'ALL\'ATTO DEL CONTROLLO, NELLA STRUTTURA RICETTIVA / UNITA\' SITA IN ___, ERANO ALLOGGIATI N. ___ OSPITI ARRIVATI IN DATA ___, DA OLTRE VENTIQUATTRO ORE, PER I QUALI IL GESTORE NON ESIBIVA LA RICEVUTA DI COMUNICAZIONE DELLE GENERALITA\' ALLA QUESTURA TRAMITE IL SERVIZIO ALLOGGIATI WEB.',
  norma:['Art. 109 c.3 TULPS: «Entro le ventiquattro ore successive all\'arrivo, i soggetti di cui al comma 1 comunicano alle questure territorialmente competenti […] le generalità delle persone alloggiate».', 'Art. 17 c.1 TULPS: le violazioni senza una pena propria «sono punite con l\'arresto fino a tre mesi o con l\'ammenda».'] });
dicitura('ric-legionella', {
  titolo:'Mancata tenuta o esibizione del registro per la prevenzione della legionellosi' });
dicitura('ric-prezzi', {
  titolo:'Mancata esposizione della tabella dei prezzi praticati nella struttura ricettiva',
  descr:'Il B&B espone la tabella delle tariffe in luogo ben visibile nei locali. Le altre strutture extralberghiere espongono i prezzi dell\'anno in corso nella zona di ricevimento e in ogni camera o unità abitativa. Si contesta quando la tabella manca.',
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA RICETTIVA DI TIPO ___ SITA IN ___, NON ESPONEVA IN LUOGO BEN VISIBILE AL PUBBLICO, NELLA ZONA DI RICEVIMENTO DEGLI OSPITI / IN N. ___ CAMERE O UNITA\' ABITATIVE, LA PRESCRITTA TABELLA CON I PREZZI PRATICATI PER L\'ANNO IN CORSO.',
  norma:['B&B, art. 6 c.1 L.R. 5/2001: obbligo di esporre «in luogo ben visibile la tabella indicante le tariffe praticate». Sanzione art. 10 c.2: «da euro 155,00 a euro 365,00».', 'Altre strutture, art. 12 c.6 L.R. 17/2001: «È fatto obbligo di esporre in modo visibile al pubblico, nella zona ricevimento o recapito degli ospiti, ed in ogni camera o unità abitativa, una tabella con i prezzi praticati per l\'anno solare in corso.» Sanzione art. 15 c.2: «da euro 300,00 a euro 900,00», per ogni singola violazione.'] });
dicitura('ric-prezzi-diversi', {
  titolo:'Applicazione di prezzi superiori a quelli esposti (B&B) o comunicati (altre strutture)',
  descr:'Il titolare non può applicare prezzi superiori a quelli esposti, per il B&B, o a quelli comunicati alla Regione, per le altre strutture extralberghiere. Si contesta confrontando la ricevuta o il conto dell\'ospite con la tabella o la comunicazione.',
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA RICETTIVA DI TIPO ___ SITA IN ___, APPLICAVA ALL\'OSPITE IL PREZZO DI EURO ___ PER ___, COME DA RICEVUTA / CONTO N. ___ DEL ___, SUPERIORE A QUELLO ESPOSTO (B&B) / COMUNICATO (ALTRE STRUTTURE) DI EURO ___.',
  norma:['B&B, art. 10 c.3 L.R. 5/2001: «L\'applicazione di prezzi superiori a quelli esposti comporta la sanzione amministrativa del pagamento della somma da euro 258,00 a euro 1033,00.»', 'Altre strutture, art. 15 c.3 L.R. 17/2001: «L\'applicazione di prezzi superiori a quelli denunciati comporta la sanzione amministrativa del pagamento della somma da euro 500,00 a euro 2.000,00.»'] });
dicitura('ric-capacita', {
  titolo:'Superamento della capacità ricettiva consentita: ospiti o posti letto oltre quelli dichiarati',
  descr:'La struttura non può superare la capacità ricettiva consentita, cioè camere e posti letto indicati nella SCIA o nella comunicazione. Si contesta contando i letti e gli ospiti presenti e confrontandoli con il titolo.',
  testo:'ALL\'ATTO DEL CONTROLLO, NELLA STRUTTURA RICETTIVA DI TIPO ___ SITA IN ___, DICHIARATA CON SCIA PROT. ___ PER N. ___ CAMERE E N. ___ POSTI LETTO, RISULTAVANO N. ___ POSTI LETTO ALLESTITI / N. ___ OSPITI ALLOGGIATI, CON SUPERAMENTO DELLA CAPACITA\' RICETTIVA CONSENTITA DI N. ___ UNITA\'.',
  norma:['B&B, art. 10 c.4 L.R. 5/2001: «Il superamento della capacità ricettiva consentita comporta la sanzione amministrativa del pagamento della somma da euro 258,00 a euro 1033,00.»', 'Altre strutture, art. 15 c.5 L.R. 17/2001: il superamento «della capacità ricettiva consentita» comporta la sanzione da 500 a 2.000 euro, «applicata ad ogni singola violazione accertata».'] });
dicitura('ric-tipologia', {
  titolo:'Attribuzione alla struttura di servizi, attrezzature o tipologia diversi da quelli dichiarati',
  norma:['Art. 15 c.7 L.R. 17/2001: «Il titolare, il quale attribuisca alla propria azienda ricettiva, con scritti, stampati o pubblicamente in qualsiasi altro modo, la sussistenza di attrezzature e/o servizi e/o indichi tipologie diverse da quelle dichiarate, soggiace alla sanzione amministrativa della somma da euro 500,00 a euro 3000,00, sempreché il fatto non costituisca reato.»'],
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA RICETTIVA SITA IN ___, DICHIARATA CON SCIA PROT. ___ COME ___, LE ATTRIBUIVA PUBBLICAMENTE, MEDIANTE ___ (ANNUNCIO SU ___ / INSEGNA / STAMPATI), ATTREZZATURE / SERVIZI / TIPOLOGIA DI ___, DIVERSI DA QUELLI DICHIARATI.' });
dicitura('ric-istat', {
  titolo:'Mancata comunicazione del movimento degli ospiti ai fini statistici (ISTAT)',
  descr:'Strutture ricettive e locazioni brevi comunicano ogni mese, con il dettaglio dei singoli giorni, il movimento degli ospiti sul Rilevatore Turistico Regionale. Si contesta quando la comunicazione manca per uno o più periodi.',
  testo:'ALL\'ATTO DEL CONTROLLO, TITOLARE DELLA STRUTTURA RICETTIVA DI TIPO ___ SITA IN ___, NON AVEVA EFFETTUATO, PER IL PERIODO DAL ___ AL ___, LA PRESCRITTA COMUNICAZIONE MENSILE DEL MOVIMENTO DEGLI OSPITI AI FINI STATISTICI MEDIANTE IL RILEVATORE TURISTICO REGIONALE.',
  norma:['Art. 13 c.5 L.R. 16/2019: «Le strutture ricettive e le locazioni brevi sono tenute a dare comunicazione mensile, con specifica giornaliera, dei movimenti turistici mediante l\'applicazione web regionale denominata "Rilevatore Turistico Regionale"».', 'Art. 15 c.6 L.R. 17/2001: «La mancata comunicazione del movimento degli ospiti ai fini statistici comporta la sanzione amministrativa di euro 100,00.»'] });
dicitura('ric-soggiorno', {
  titolo:'Imposta di soggiorno: mancata iscrizione al portale o mancata informazione agli ospiti',
  testo:'ALL\'ATTO DEL CONTROLLO, GESTORE DELLA STRUTTURA RICETTIVA DI TIPO ___ SITA IN ___, IN ATTIVITA\' DAL ___, NON AVEVA RICHIESTO L\'ISCRIZIONE DELLA STRUTTURA SUL PORTALE DELL\'IMPOSTA DI SOGGIORNO (ART. 8 C.1 LETT. F) / NON DAVA INFORMAZIONE AGLI OSPITI, IN APPOSITI SPAZI, SU MODALITA\', ENTITA\' ED ESENZIONI DELL\'IMPOSTA (ART. 8 C.1 LETT. A).',
  norma:['Art. 8 c.1 lett. f) Reg.: i gestori «in concomitanza con l\'inizio dell\'attività devono richiedere l\'iscrizione delle proprie strutture sul portale Tourist Tax». Sanzione «da € 200,00 a € 500,00» (art. 9 c.2).', 'Art. 8 c.1 lett. a) Reg.: «dare informazione ai propri clienti sulle modalità di applicazione dell\'imposta di soggiorno, l\'entità e le esenzioni previste, istituendo, a tal fine, appositi spazi». Sanzione «da € 100,00 a € 500,00» (art. 9 c.3).'] });
