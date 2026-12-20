# Indsaml logge fra en agent { #collect-logs-from-an-agent }

Få en agent til at uploade sine logfiler til serveren, og søg i og læs dem derefter i appen. Du kan også anmode om de seneste linjer fra en kørende agent uden at vente på næste upload.

## Før du begynder { #before-you-begin }

- Agenten er godkendt og forbundet til serveren.
- Agenten skriver sine logge til en mappe. Standarden er `./log`. Start agenten med `-log` for at ændre den.

## Aktivér upload af logge { #enable-log-upload }

1. Gå til **Agents** i appen, og åbn agenten.
2. Åbn fanen **Logs**.
3. Slå **Enable log uploads** til.

Agenten anvender indstillingen, næste gang den synkroniserer med serveren, og starter derefter en upload.

### Hvad agenten uploader { #what-the-agent-uploads }

- Agenten uploader de logfiler, den er færdig med at skrive, med de ældste først. Den springer den nyeste fil over, fordi den stadig skriver til den. Den fil bliver uploadet, når agenten har påbegyndt en nyere.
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

1. Find **Download logs** på fanen **Logs**.
2. Angiv antallet af linjer, fra 1 til 100, i **Log count**. Standarden er 50.
3. Klik på hentningsikonet, **Download latest logs**.

En **Success**-meddelelse bekræfter, at anmodningen er sendt. Listen opdateres efter 10 sekunder.

Hvis du ser **Failed**, skal du kontrollere, at agenten er forbundet, og prøve igen.

## Søg i og læs loglinjer { #search-and-read-log-lines }

1. Vælg **24h**, **7d** eller **30d** under **Time Period**. Standarden er de seneste 24 timer.
2. Skriv i **Search logs by specific log or log file name** for at filtrere.
3. Klik på en post for at folde den ud og læse dens linjer. Hver post viser sin **Event Time** i UTC.
4. Klik på **Load more** ved en lang post for at læse flere linjer.

Klik på opdateringsikonet, **Refresh logs**, for at genindlæse listen.

Hvis listen viser **No logs found for this agent.**, har agenten ikke uploadet logge i den valgte periode.

## Slet logge efter upload { #delete-logs-after-upload }

For at frigøre diskplads på enheden kan agenten slette hver logfil, når den har uploadet den.

1. Slå **Delete logs after upload** til på fanen **Logs**.

Agenten anvender indstillingen, næste gang den synkroniserer med serveren. Den sletter kun filer, den har uploadet. Den beholder den fil, den stadig skriver til, og de ældre filer, der blev udeladt ved den første upload.

## Relateret { #related }

- [App- og identitetslogge](../app/logs.md)
