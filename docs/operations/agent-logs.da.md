---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Indsaml logge fra en agent { #collect-logs-from-an-agent }

Få en agent til at uploade sine logfiler til serveren, og søg i og læs dem derefter i appen.

1. **Åbn agenten.** Gå til **Agenter** i appen, og åbn agenten.
2. **Åbn fanen Logge.** Åbn fanen **Logge**.
3. **Aktivér upload af logge.** Slå **Aktivér logupload** til.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Agents", "title": "Agenter", "body": [
    {"t": "chips", "items": ["Godkendt: 3", "Afventer: 0", "Tilbagekaldt: 0"], "on": 0},
    {"t": "cards", "items": [
      {"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true},
      {"name": "Inspection arm", "sub": "Assembly floor"},
      {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Logge", "Filer"], "on": 0, "hl": 2}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [
    {"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Logge", "Filer"], "on": 2},
    {"t": "switch", "label": "Aktivér logupload", "on": true, "hl": true},
    {"t": "switch", "label": "Slet logge efter upload", "on": false},
    {"t": "field", "label": "Antal logge", "value": "50"}]}
]}
</script>

Du kan også anmode om de seneste linjer fra en kørende agent uden at vente på næste upload.

## Før du begynder { #before-you-begin }

- Agenten er godkendt og forbundet til serveren.
- Agenten skriver sine logge til en mappe. Standarden er `./log`. Start agenten med `-log` for at ændre den.

## Aktivér upload af logge { #enable-log-upload }

Trinnene står i guiden øverst på denne side.

Agenten anvender indstillingen, næste gang den synkroniserer med serveren, og starter derefter en upload.

### Hvad agenten uploader { #what-the-agent-uploads }

- Agenten uploader de logfiler, den er færdig med at skrive, med de ældste først. Den springer den nyeste fil over, fordi den stadig skriver til den. Den fil bliver uploadet, når agenten har påbegyndt en nyere.
- I `-mode auto` skriver upgrade manageren sin egen logfil ved siden af agentens. Den indeholder hentnings- og installationstrinnene for en over-the-air-opdatering. Agenten uploader den ikke, mens upgrade manageren stadig skriver til den. Efter en opdatering uploades hele filen, når den nye agent er startet.
- Første gang uploader agenten de 2 seneste færdige filer og ignorerer ældre. Start agenten med `-loguploadbacktrack` for at ændre antallet.
- Derefter uploader agenten igen hver 6. time. Start agenten med `-loguploadinterval` for at ændre intervallet.
- Agenten springer en upload over, når enheden er optaget: CPU- eller hukommelsesforbruget er på 80 % eller derover, eller en SSH-session, en filhentning eller en signeringsoperation er i gang. Den prøver igen ved næste interval.

### Agentflag { #agent-flags }

| Flag | Standard | Beskrivelse |
|---|---|---|
| `-logupload` | `false` | Holder upload af logge slået til, uanset hvad der er indstillet i appen. |
| `-loguploadinterval` | `6h` | Tid mellem uploads. |
| `-loguploadbacktrack` | `2` | Antal tidligere logfiler, der uploades første gang. Med `0` uploades ingen tidligere filer. |

```shell
./<binary name> -spaaddr scurid.example.com:443 -loguploadinterval 1h -loguploadbacktrack 5
```

Se [Agentflag](../agent/flags.md) for alle agentflag.

## Anmod om de seneste logge { #request-the-latest-logs }

Brug dette til at læse, hvad en kørende agent senest har logget, herunder linjer fra den fil, den stadig skriver til.

1. Find **Download logge** på fanen **Logge**.
2. Angiv antallet af linjer, fra 1 til 100, i **Antal logge**. Standarden er 50.
3. Klik på hentningsikonet, **Download seneste logge**.

En **Udført**-meddelelse bekræfter, at anmodningen er sendt. Listen opdateres efter 10 sekunder.

Hvis du ser **Mislykkedes**, skal du kontrollere, at agenten er forbundet, og prøve igen.

## Søg i og læs loglinjer { #search-and-read-log-lines }

1. Vælg **24h**, **7d** eller **30d** under **Tidsperiode**. Standarden er de seneste 24 timer.
2. Skriv i **Søg i logge efter log eller logfilnavn** for at filtrere.
3. Klik på en post for at folde den ud og læse dens linjer. Hver post viser sin **Hændelsestidspunkt** i UTC.
4. Klik på **Indlæs flere** ved en lang post for at læse flere linjer.

Klik på opdateringsikonet, **Opdater logge**, for at genindlæse listen.

Hvis listen viser **Ingen logge fundet for denne agent.**, har agenten ikke uploadet logge i den valgte periode.

## Slet logge efter upload { #delete-logs-after-upload }

For at frigøre diskplads på enheden kan agenten slette hver logfil, når den har uploadet den.

1. Slå **Slet logge efter upload** til på fanen **Logge**.

Agenten anvender indstillingen, næste gang den synkroniserer med serveren. Den sletter kun filer, den har uploadet. Den beholder den fil, den stadig skriver til, og de ældre filer, der blev udeladt ved den første upload.

## Relateret { #related }

- [App- og identitetslogge](../app/logs.md)
