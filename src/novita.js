/* ═══ NOVITÀ ═══
   Unico punto da toccare quando esce una nuova ordinanza o cambia qualcosa.
   Aggiungi la novità IN CIMA all'elenco:
     id       nome breve e unico, mai riusato (serve a mostrarla una volta sola su ogni telefono)
     dal      data da cui vale, 'AAAA-MM-GG'
     titolo   una riga
     testo    cosa cambia, una o due frasi
     schede   id delle schede interessate: il pop-up apre la prima
   Il pop-up mostra la più recente per 60 giorni dalla data; l'elenco «Novità» le tiene tutte. */
const NOVITA = [
  { id:'os32-2026', dal:'2026-12-22',
    titolo:'Movida, nuova ordinanza: O.S. 32/2026',
    testo:'Chiusura entro le 01:00 da domenica a giovedì, le 02:00 il venerdì e le 03:00 il sabato.',
    schede:['os32-chiusura','os32-asporto'] },
];
