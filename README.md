# Prontuario unico di polizia amministrativa

Norme, importi, atti e testi di verbale per i controlli di polizia amministrativa a Napoli, in un'unica pagina consultabile anche offline.

**Aprire il prontuario:** scarica `index.html` e aprilo nel browser. Il repository è privato, quindi non c'è una pagina online.

Strumento di consultazione: non sostituisce i testi normativi. Norme e importi vanno riscontrati sul testo vigente alla data del fatto.

## Documenti di esempio

Tutti i documenti mostrati in «Cosa controllare» sono fac-simili: nomi, codici fiscali, partite IVA, indirizzi, numeri di pratica, firme e QR sono inventati.

## Segnalare un errore

Chi ha accesso al repository usa il pulsante «Segnala un errore» in fondo a ogni scheda, oppure apre una segnalazione nella scheda *Issues*. Gli altri condividono o copiano il testo preparato dallo stesso pulsante.

Indica solo la scheda e cosa correggere. **Non inserire nomi di persone o attività, indirizzi, targhe, numeri di verbale o documenti.** Ogni segnalazione viene verificata sulle fonti ufficiali prima di modificare il prontuario.

## Ricostruire la pagina

```
python3 build.py
```

Unisce i file di `src/` in `index.html` ed esegue il controllo di coerenza (`strumenti/verifica.js`, richiede Node).
