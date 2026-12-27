---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Tilslut et kamera { #connect-a-camera }

Peg en Edge Agent mod et RTSP-kamera, så den optager, signerer og videresender video.

1. **Åbn en agent.** Åbn **Agenter** i appen, og vælg agenten.
2. **Åbn Kamera.** <span class="sg-d">Åbn fanen **Kamera**.</span><span class="sg-p">Tryk på **Kamera**.</span>
3. **Aktivér optagelse.** Slå **Aktivér kameraoptagelse** til.
4. **Angiv kameraet.** Udfyld [kameraets adresse og loginoplysninger](#camera-address-and-credentials).
5. **Videresend videoen.** Hvis video skal sendes til Scurid Server, skal du slå **Videresend optaget video** til og angive **Lokal lagerkapacitet (MB)**.
6. **Gem indstillingerne.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på **Gem kameraindstillinger**. Appen viser **Kameraindstillingerne er gemt.**

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agenter", "body": [{"t": "chips", "items": ["Godkendt   3", "Afventer   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 0, "hl": 3}], "phone": {"body": [{"t": "rows", "items": [{"label": "Overblik"}, {"label": "Generelle oplysninger"}, {"label": "Kontekst"}]}, {"t": "text", "text": "Data og optagelse", "muted": true}, {"t": "rows", "items": [{"label": "Kamera", "hl": true}, {"label": "Videolevering"}]}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 3}, {"t": "text", "text": "Kameraindstillinger"}, {"t": "switch", "label": "Aktivér kameraoptagelse", "on": true, "hl": true}, {"t": "field", "label": "Kameraadresse"}, {"t": "field", "label": "Kameraport"}], "phone": {"crumb": "Line 01 Rover", "title": "Kamera", "status": "", "body": [{"t": "text", "text": "Kameraindstillinger"}, {"t": "switch", "label": "Aktivér kameraoptagelse", "on": true, "hl": true}, {"t": "field", "label": "Kameraadresse"}, {"t": "field", "label": "Kameraport"}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 3}, {"t": "field", "label": "Kameraadresse", "value": "192.0.2.10", "hl": true}, {"t": "field", "label": "Kameraport", "value": "554"}, {"t": "field", "label": "Brugernavn", "value": "viewer"}], "phone": {"crumb": "Line 01 Rover", "title": "Kamera", "status": "", "body": [{"t": "field", "label": "Kameraadresse", "value": "192.0.2.10", "hl": true}, {"t": "field", "label": "Kameraport", "value": "554"}, {"t": "field", "label": "Brugernavn", "value": "viewer"}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 3}, {"t": "field", "label": "Adgangskode", "value": "••••••••"}, {"t": "switch", "label": "Videresend optaget video", "on": true, "hl": true}, {"t": "field", "label": "Lokal lagerkapacitet (MB)", "value": "2048"}], "phone": {"crumb": "Line 01 Rover", "title": "Kamera", "status": "", "body": [{"t": "field", "label": "Adgangskode", "value": "••••••••"}, {"t": "switch", "label": "Videresend optaget video", "on": true, "hl": true}, {"t": "field", "label": "Lokal lagerkapacitet (MB)", "value": "2048"}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 3}, {"t": "switch", "label": "Videresend optaget video", "on": true}, {"t": "field", "label": "Lokal lagerkapacitet (MB)", "value": "2048"}, {"t": "buttons", "items": [{"label": "Gem kameraindstillinger", "primary": true, "hl": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "Kamera", "status": "", "body": [{"t": "switch", "label": "Videresend optaget video", "on": true}, {"t": "field", "label": "Lokal lagerkapacitet (MB)", "value": "2048"}, {"t": "buttons", "items": [{"label": "Gem kameraindstillinger", "primary": true, "hl": true}]}]}}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Når du er færdig, henter agenten video fra kameraet, signerer hvert billede med enhedens identitet og sender det til Scurid Server.

## Før du begynder { #before-you-begin }

- Agenten er godkendt og forbundet til Scurid Server.
- Kameraet leverer RTSP, og den enhed, der kører agenten, kan nå kameraets adresse og port. Scurid Server forbinder ikke til kameraet.
- Kameraet sender et af de [understøttede codecs](#supported-codecs) over TCP.
- For at videresende video skal agenten have en pakkemappe til den video, der endnu ikke er nået frem til serveren. Agenten bruger den mappe, der er angivet med flaget `-pkg`. Se [Agentflag](../agent/flags.md).

## Aktivér kameraoptagelse { #enable-camera-capture }

Trinnene står i guiden øverst på denne side. Se [Videresend optaget video](#forward-captured-video) for trin 5.

På iPhone og iPad skal du åbne agenten fra fanen **Agenter** og trykke på **Kamera**.

Når du har gemt, viser appen **Kameraindstillingerne er gemt.** Agenten anvender indstillingerne, næste gang den læser sin konfiguration fra serveren.

Hvis du vil stoppe optagelsen, skal du slå **Aktivér kameraoptagelse** fra og gemme. Agenten holder op med at læse fra kameraet og fjerner den kameraadgangskode, der er gemt på enheden. Video, der allerede er optaget og venter på enheden, sendes stadig til serveren.

## Kameraadresse og loginoplysninger { #camera-address-and-credentials }

| Felt | Hvad du skal indtaste |
|---|---|
| **Kameraadresse** | Kameraets IP-adresse eller værtsnavn, for eksempel `192.0.2.10`. Du kan også indtaste en fuld URL, der begynder med `rtsp://` eller `rtsps://` og indeholder stream-stien, for eksempel `rtsp://192.0.2.10/stream1`. En adresse uden skema behandles som `rtsp://`. |
| **Kameraport** | Kameraets RTSP-port, fra 1 til 65535. Lad feltet stå tomt, hvis porten allerede er en del af **Kameraadresse**. Angiv ikke porten i begge felter. |
| **Brugernavn** | Brugernavnet til kameraets stream. Lad feltet stå tomt, hvis kameraet ikke kræver login. |
| **Adgangskode** | Adgangskoden til kameraets stream. |

Skriv ikke brugernavnet eller adgangskoden ind i **Kameraadresse**. Agenten afviser en adresse, der indeholder loginoplysninger.

Adgangskoden sendes til agenten sammen med resten af kameraindstillingerne. Agenten gemmer den på enheden i sin egen fil. På Linux og andre Unix-systemer kan kun agentens brugerkonto læse filen. Filen er ikke krypteret.

Når du har gemt en adgangskode, viser feltet **Adgangskode** teksten **Gemt adgangskode (tryk på øjet for at se den)**. Hvis du vil slette den, skal du vælge **Fjern gemt adgangskode** og klikke på **Gem kameraindstillinger**.

## Lokal lagerkapacitet { #local-storage-capacity }

**Lokal lagerkapacitet (MB)** er den maksimale lagerplads på enheden, der reserveres til kameradata. Agenten beholder optaget video på enheden, indtil serveren bekræfter, at den har gemt den, så optagelsen fortsætter, mens enheden er uden forbindelse.

- Værdien er påkrævet, når **Videresend optaget video** er slået til. Den skal være større end nul.
- Når den gemte video når denne grænse, holder agenten op med at optage. Den bliver ved med at sende den gemte video og genoptager optagelsen, når serveren har bekræftet nok af den til at frigøre plads.
- Video, som kameraet producerer, mens optagelsen er stoppet, bliver ikke optaget.

Vælg en værdi, der dækker det længste forbindelsesudfald, du forventer, ved kameraets bitrate.

## Videresend optaget video { #forward-captured-video }

**Videresend optaget video** sender den optagede video til Scurid Server, når der er forbindelse. Videresendelse er en forudsætning for alt, hvad du gør med video på serveren:

- [Videobatches, frames og Merkle-beviser](evidence.md)
- [Optagede sessioner](playback.md)
- [Livevisning](live-view.md)
- [RTSPS-adgang for andre systemer](rtsps-access.md)
- [Publicering til en anden RTSP-server](publish.md)

Agenten uploader hver video én gang. Den beholder ubekræftet video på enheden og sender den igen efter en mistet forbindelse.

Hvis videresendelse er slået til, men **Lokal lagerkapacitet (MB)** er tom eller nul, eller agenten ikke har nogen pakkemappe, starter agenten ikke optagelsen og rapporterer en fejl i sine logge.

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
