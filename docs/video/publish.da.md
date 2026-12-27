---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Publicér video til en anden RTSP-server { #publish-video-to-another-rtsp-server }

Lad Scurid Server sende en agents video til en RTSP-server, du selv driver, for eksempel et videostyringssystem eller en medieserver, der accepterer RTSP-ingest.

1. **Åbn en agent.** Åbn **Agenter** i appen, og vælg agenten.
2. **Åbn Videolevering.** <span class="sg-d">Åbn fanen **Videolevering**.</span><span class="sg-p">Tryk på **Videolevering**.</span>
3. **Åbn Publisher.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på **Publisher**.
4. **Angiv destinationen.** Indtast adressen på din RTSP-server i **Destinations-URL**.
5. **Aktivér publisheren.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på **Aktivér publisher**. Appen viser **Publisherindstillingerne er gemt.**, og **Ønsket** skifter til **Aktiveret**.
6. **Tjek status.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på **Opdater status**, og aflæs **Faktisk**. **Publicerer** betyder, at serveren er forbundet og sender video.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agenter", "body": [{"t": "chips", "items": ["Godkendt   3", "Afventer   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 0, "hl": 4}], "phone": {"body": [{"t": "rows", "items": [{"label": "Overblik"}, {"label": "Generelle oplysninger"}, {"label": "Kontekst"}]}, {"t": "text", "text": "Data og optagelse", "muted": true}, {"t": "rows", "items": [{"label": "Kamera"}, {"label": "Videolevering", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 4}, {"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0, "hl": 1}, {"t": "chips", "items": ["App: tilgængelig", "Tredjepart: leverer ikke"], "on": 0}], "phone": {"crumb": "Line 01 Rover", "title": "Videolevering", "status": "", "body": [{"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0, "hl": 1}, {"t": "chips", "items": ["App: tilgængelig", "Tredjepart: leverer ikke"], "on": 0}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 4}, {"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 1}, {"t": "chips", "items": ["Ønsket: Deaktiveret", "Faktisk: Deaktiveret"], "on": -1}, {"t": "field", "label": "Destinations-URL", "value": "rtsp://203.0.113.20:8554/dock-1", "hl": true}, {"t": "buttons", "items": [{"label": "Aktivér publisher", "primary": true}, {"label": "Opdater status"}]}], "phone": {"crumb": "Line 01 Rover", "title": "Videolevering", "status": "", "body": [{"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 1}, {"t": "chips", "items": ["Ønsket: Deaktiveret", "Faktisk: Deaktiveret"], "on": -1}, {"t": "field", "label": "Destinations-URL", "value": "rtsp://203.0.113.20:8554/dock-1", "hl": true}, {"t": "buttons", "items": [{"label": "Aktivér publisher", "primary": true}, {"label": "Opdater status"}]}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 4}, {"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 1}, {"t": "chips", "items": ["Ønsket: Deaktiveret", "Faktisk: Deaktiveret"], "on": -1}, {"t": "field", "label": "Destinations-URL", "value": "rtsp://203.0.113.20:8554/dock-1"}, {"t": "buttons", "items": [{"label": "Aktivér publisher", "primary": true, "hl": true}, {"label": "Opdater status"}]}], "phone": {"crumb": "Line 01 Rover", "title": "Videolevering", "status": "", "body": [{"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 1}, {"t": "chips", "items": ["Ønsket: Deaktiveret", "Faktisk: Deaktiveret"], "on": -1}, {"t": "field", "label": "Destinations-URL", "value": "rtsp://203.0.113.20:8554/dock-1"}, {"t": "buttons", "items": [{"label": "Aktivér publisher", "primary": true, "hl": true}, {"label": "Opdater status"}]}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 4}, {"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 1}, {"t": "chips", "items": ["Ønsket: Aktiveret", "Faktisk: Publicerer"], "on": -1}, {"t": "buttons", "items": [{"label": "Gem destination", "primary": true}, {"label": "Deaktivér publisher"}, {"label": "Opdater status", "hl": true}]}, {"t": "text", "text": "Publisherindstillingerne er gemt.", "muted": true}], "phone": {"crumb": "Line 01 Rover", "title": "Videolevering", "status": "", "body": [{"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 1}, {"t": "chips", "items": ["Ønsket: Aktiveret", "Faktisk: Publicerer"], "on": -1}, {"t": "buttons", "items": [{"label": "Gem destination", "primary": true}, {"label": "Deaktivér publisher"}, {"label": "Opdater status", "hl": true}]}, {"t": "text", "text": "Publisherindstillingerne er gemt.", "muted": true}]}}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Det er Scurid Server, der åbner forbindelsen. Agenten uploader ikke videoen en gang til, og serveren gemmer ikke endnu en kopi.

Hver agent kan have én destination.

## Før du begynder { #before-you-begin }

- Et kamera er tilsluttet, og både **Aktivér kameraoptagelse** og **Videresend optaget video** er slået til. Se [Tilslut et kamera](camera-setup.md). Appen lader dig ikke aktivere publisheren, før begge er slået til.
- Scurid Server er startet med `-video-rtsp-publish-cidrs`, og destinationens IP-adresse ligger inden for et af de angivne intervaller. Se [Tilladte destinationer](#allowed-destinations).
- Destinationen accepterer RTSP-publicering (ANNOUNCE og RECORD) uden brugernavn eller adgangskode.
- Kameraet bruger H.264, H.265 eller MJPEG.

## Angiv destinationen { #set-the-destination }

Trinnene står i guiden øverst på denne side. Trin 1 til 4 angiver destinationen.

På iPhone og iPad skal du åbne agenten fra fanen **Agenter** og trykke på **Videolevering**.

Du kan åbne de samme indstillinger fra fanen **Livevisning** i **Enhedsdata** ved at klikke på **Udgiverstatus**.

Destinationen skal have denne form:

```text
rtsp://203.0.113.20:8554/cameras/dock-1
```

| Regel | Detalje |
|---|---|
| Skema | Kun `rtsp://`. `rtsps://` accepteres ikke. |
| Vært | En numerisk IP-adresse. Værtsnavne accepteres ikke. Loopback-, link-local- og multicast-adresser afvises. |
| Port | Påkrævet, fra 1 til 65535. |
| Sti | Påkrævet. Hvert stisegment kan indeholde bogstaver, cifre og `-`, `.`, `_`, `~`. |
| Loginoplysninger | Ikke tilladt. Tilføj ikke brugernavn, adgangskode, forespørgselsstreng eller fragment. |

Den video, der sendes til destinationen, er ikke krypteret, og destinationen autentificeres ikke. Publicér kun over et netværk, du har tillid til.

## Aktivér og deaktivér publicering { #enable-and-disable-publishing }

Følg trin 4 og 5 i guiden øverst på denne side for at starte publicering.

Appen viser **Publisherindstillingerne er gemt.**, og **Ønsket** skifter til **Aktiveret**. Serveren begynder at forbinde. At indstillingerne er gemt, beviser ikke, at forbindelsen virker. Tjek [publisher-status](#publisher-status).

Hvis du vil ændre destinationen, skal du redigere **Destinations-URL** og klikke på **Gem destination**. Serveren stopper den aktuelle forbindelse og forbinder til den nye adresse.

Klik på **Deaktivér publisher** for at stoppe publiceringen. Serveren lukker forbindelsen og rydder den gemte destination.

Publisher-indstillingerne gemmes på serveren. Efter en genstart af serveren genoptager den publiceringen for alle agenter med en aktiveret publisher.

Destinationen bruges ikke til afspilning i appen, og når du gemmer den, ændres hverken kameraindstillingerne eller [tredjepartsadgangstilstanden](rtsps-access.md).

## Publisher-status { #publisher-status }

Fanen **Publisher** viser to værdier. Klik på **Opdater status** for at opdatere dem.

- **Ønsket** er det, du har konfigureret: **Aktiveret** eller **Deaktiveret**.
- **Faktisk** er det, serveren gør lige nu.

| Effective | Betydning |
|---|---|
| **Deaktiveret** | Publicering er slået fra. |
| **Starter** | Serveren venter på live-video fra agenten eller er ved at forbinde til destinationen. |
| **Publicerer** | Serveren er forbundet og sender video. |
| **Prøver igen** | Forbindelsen mislykkedes eller blev afbrudt. Serveren prøver igen af sig selv og venter fra 1 sekund og op til 30 sekunder mellem forsøgene. |
| **Fejl** | Publicering er aktiveret, men kører ikke på serveren. Klik på **Gem destination** for at starte den igen. |

En meddelelse under knapperne giver flere detaljer, for eksempel `waiting for verified live video` eller `RTSP publisher interrupted; retrying`. Meddelelsen indeholder aldrig destinations-URL'en.

Hvis status bliver stående på **Starter**, har serveren ingen live-video for agenten. Kontrollér, at agenten er online, og at optagelse og videresendelse er slået til. Hvis den bliver stående på **Prøver igen**, skal du kontrollere, at destinationen kører, kan nås fra Scurid Server og accepterer uautentificeret RTSP-publicering på den sti.

## Tilladte destinationer { #allowed-destinations }

Serveren publicerer kun til IP-intervaller, som serverens operatør tillader. Angiv dem med flaget `-video-rtsp-publish-cidrs` som en kommasepareret liste af CIDR-intervaller:

```bash
-video-rtsp-publish-cidrs 203.0.113.0/24,10.50.0.0/16
```

- Hvis flaget ikke er sat, kan du ikke aktivere en publisher for nogen agent.
- Hvis du indtaster en destination uden for intervallerne, viser appen **Serveren afviste disse indstillinger. Kontrollér værdierne, og prøv igen.**
- Serveren starter ikke, hvis et interval på listen ikke er et gyldigt CIDR.

!!! warning "Deaktivér publishere, før du indsnævrer listen"
    Ved opstart gendanner serveren alle aktiverede publishere. Hvis en aktiveret publishers destination ikke længere ligger inden for de tilladte intervaller, starter serveren ikke. Før du fjerner et interval eller flaget, skal du klikke på **Deaktivér publisher** for hver agent, der publicerer til det interval.

For de øvrige videoflag, se [Serverflag](rtsps-access.md#server-flags).
