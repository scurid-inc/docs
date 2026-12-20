# Tilslut et kamera { #connect-a-camera }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Peg en Edge Agent mod et RTSP-kamera, så den optager, signerer og videresender video. Når du er færdig, henter agenten video fra kameraet, signerer hvert billede med enhedens identitet og sender det til Scurid Server.

## Før du begynder { #before-you-begin }

- Agenten er godkendt og forbundet til Scurid Server.
- Kameraet leverer RTSP, og den enhed, der kører agenten, kan nå kameraets adresse og port. Scurid Server forbinder ikke til kameraet.
- Kameraet sender et af de [understøttede codecs](#supported-codecs) over TCP.
- For at videresende video skal agenten have en pakkemappe til den video, der endnu ikke er nået frem til serveren. Agenten bruger den mappe, der er angivet med flaget `-pkg`. Se [Agentflag](../agent/flags.md).

## Aktivér kameraoptagelse { #enable-camera-capture }

1. Åbn **Agents** i appen, og vælg agenten.
2. Åbn fanen **Camera**.
3. Slå **Enable camera capture** til.
4. Udfyld [kameraets adresse og loginoplysninger](#camera-address-and-credentials).
5. Hvis video skal sendes til Scurid Server, skal du slå **Forward captured video** til og angive **Local storage capacity (MB)**. Se [Videresend optaget video](#forward-captured-video).
6. Klik på **Save camera settings**.

Appen viser **Camera settings saved.** Agenten anvender indstillingerne, næste gang den læser sin konfiguration fra serveren.

Hvis du vil stoppe optagelsen, skal du slå **Enable camera capture** fra og gemme. Agenten holder op med at læse fra kameraet og fjerner den kameraadgangskode, der er gemt på enheden. Video, der allerede er optaget og venter på enheden, sendes stadig til serveren.

## Kameraadresse og loginoplysninger { #camera-address-and-credentials }

| Felt | Hvad du skal indtaste |
|---|---|
| **Camera address** | Kameraets IP-adresse eller værtsnavn, for eksempel `192.0.2.10`. Du kan også indtaste en fuld URL, der begynder med `rtsp://` eller `rtsps://` og indeholder stream-stien, for eksempel `rtsp://192.0.2.10/stream1`. En adresse uden skema behandles som `rtsp://`. |
| **Camera port** | Kameraets RTSP-port, fra 1 til 65535. Lad feltet stå tomt, hvis porten allerede er en del af **Camera address**. Angiv ikke porten i begge felter. |
| **Username** | Brugernavnet til kameraets stream. Lad feltet stå tomt, hvis kameraet ikke kræver login. |
| **Password** | Adgangskoden til kameraets stream. |

Skriv ikke brugernavnet eller adgangskoden ind i **Camera address**. Agenten afviser en adresse, der indeholder loginoplysninger.

Adgangskoden sendes til agenten sammen med resten af kameraindstillingerne. Agenten gemmer den på enheden i sin egen fil. På Linux og andre Unix-systemer kan kun agentens brugerkonto læse filen. Filen er ikke krypteret.

Når du har gemt en adgangskode, viser feltet **Password** teksten **Saved password (tap the eye to view)**. Hvis du vil slette den, skal du vælge **Remove saved password** og klikke på **Save camera settings**.

## Lokal lagerkapacitet { #local-storage-capacity }

**Local storage capacity (MB)** er den maksimale lagerplads på enheden, der reserveres til kameradata. Agenten beholder optaget video på enheden, indtil serveren bekræfter, at den har gemt den, så optagelsen fortsætter, mens enheden er uden forbindelse.

- Værdien er påkrævet, når **Forward captured video** er slået til. Den skal være større end nul.
- Når den gemte video når denne grænse, holder agenten op med at optage. Den bliver ved med at sende den gemte video og genoptager optagelsen, når serveren har bekræftet nok af den til at frigøre plads.
- Video, som kameraet producerer, mens optagelsen er stoppet, bliver ikke optaget.

Vælg en værdi, der dækker det længste forbindelsesudfald, du forventer, ved kameraets bitrate.

## Videresend optaget video { #forward-captured-video }

**Forward captured video** sender den optagede video til Scurid Server, når der er forbindelse. Videresendelse er en forudsætning for alt, hvad du gør med video på serveren:

- [Videobatches, frames og Merkle-beviser](evidence.md)
- [Optagede sessioner](playback.md)
- [Livevisning](live-view.md)
- [RTSPS-adgang for andre systemer](rtsps-access.md)
- [Publicering til en anden RTSP-server](publish.md)

Agenten uploader hver video én gang. Den beholder ubekræftet video på enheden og sender den igen efter en mistet forbindelse.

Hvis videresendelse er slået til, men **Local storage capacity (MB)** er tom eller nul, eller agenten ikke har nogen pakkemappe, starter agenten ikke optagelsen og rapporterer en fejl i sine logge.

## Understøttede codecs { #supported-codecs }

Agenten modtager kun video. Lyd optages ikke.

| Codec | Optaget og signeret af agenten | Livevisning, afspilning af optagelser og RTSP-levering |
|---|---|---|
| H.264 | Ja | Ja |
| H.265 | Ja | Ja |
| MJPEG | Ja | Ja |
| AV1 | Ja | Nej |
| VP9 | Ja | Nej |

AV1- og VP9-video optages, signeres og committes i batches, og du kan inspicere dens frames og beviser. Du kan ikke afspille den i appen eller levere den via RTSP.

## Næste trin { #next-steps }

- [Verificér videobevis](evidence.md)
- [Se live-video](live-view.md)
