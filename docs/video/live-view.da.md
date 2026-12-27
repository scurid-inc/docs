---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Se live-video { #watch-live-video }

Se en agents kamera live fra appen.

1. **Åbn Enhedsdata.** Åbn **Enhedsdata** i appen.
2. **Vælg agenten.** Vælg den agent, der ejer kameraet, under **Agent**.
3. **Åbn Livevisning.** Åbn fanen **Livevisning**.
4. **Kontrollér tilgængeligheden.** Kontrollér, at **Afspilning i appen** viser **Tilgængelig**.
5. **Afspil live.** Klik på **Afspil live**. Afspilleren viser **Opretter sikker forbindelse…** og derefter **Sikker afspilning** med live-videoen.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover"}, {"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover", "hl": true}, {"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover"}, {"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0, "hl": 2}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 2}, {"t": "rows", "chevron": false, "items": [{"label": "Afspilning i appen", "value": "Tilgængelig", "hl": true}, {"label": "Tredjepartsadgang", "value": "Leverer ikke"}]}, {"t": "text", "text": "Klar til at vise livevideo", "muted": true}, {"t": "buttons", "items": [{"label": "Afspil live", "primary": true}, {"label": "Kildeindstillinger"}, {"label": "Udgiverstatus"}]}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 2}, {"t": "rows", "chevron": false, "items": [{"label": "Afspilning i appen", "value": "Tilgængelig"}, {"label": "Tredjepartsadgang", "value": "Leverer ikke"}]}, {"t": "text", "text": "Klar til at vise livevideo", "muted": true}, {"t": "buttons", "items": [{"label": "Afspil live", "primary": true, "hl": true}, {"label": "Kildeindstillinger"}, {"label": "Udgiverstatus"}]}]}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Appen afspiller den video, som Scurid Server har modtaget fra agenten og verificeret, ikke en direkte forbindelse til kameraet. Regn med en forsinkelse på et par sekunder.

## Før du begynder { #before-you-begin }

- Et kamera er tilsluttet, og både **Aktivér kameraoptagelse** og **Videresend optaget video** er slået til. Se [Tilslut et kamera](camera-setup.md).
- Scurid Server kører med sin RTSPS-listener aktiveret, og din computer kan nå den annoncerede adresse og port. Se [Serverflag](rtsps-access.md#server-flags).
- Kameraet bruger H.264, H.265 eller MJPEG.

## Start livevisning { #start-live-view }

Trinnene står i guiden øverst på denne side.

Klik på **Stop** for at afslutte afspilningen.

Serveren lukker en afspilningsforbindelse efter fem timer. Klik på **Opret forbindelse igen** for at fortsætte.

### Hvis livevisning ikke er tilgængelig { #if-live-view-is-not-available }

| Hvad du ser | Hvad du skal gøre |
|---|---|
| **Afspilning i appen** viser **Leverer ikke** og meddelelsen **Serveren leverer i øjeblikket ikke livevideo.** | Serveren har ingen aktuel live-video for denne agent, eller RTSPS-listeneren er ikke aktiveret. Kontrollér, at agenten er online, at optagelse og videresendelse er slået til, og at serverflagene er sat. Klik derefter på **Opdater kilde**. |
| **Livekilde ikke tilgængelig** | Appen kunne ikke indlæse kilden. Klik på **Opdater kilde**. |
| **Denne stream bruger et codec, der ikke understøttes. H.264, H.265 og MJPEG understøttes.** | Kameraet sender et codec, der ikke kan afspilles. Skift kameraets codec. |
| **Serverens certifikat kunne ikke verificeres. Afspilningen er stoppet.** | Appen har ikke tillid til det certifikat, der præsenteres på den annoncerede RTSPS-adresse. Kontrollér, at det annoncerede værtsnavn svarer til servercertifikatet. Se [Serverflag](rtsps-access.md#server-flags). |
| **Der kom ingen video. Opret forbindelse igen for at prøve igen.** | Klik på **Opret forbindelse igen**. Hvis det gentager sig, skal du kontrollere, at agenten stadig videresender video. |
| Fanen hedder **Livevisning · Kommer snart!** | Dette build af appen indeholder ikke live-afspilning. |

Fanen **Livevisning** viser også:

- **Tredjepartsadgang**: om et andet system kan hente denne video. Se [Giv et andet system adgang](rtsps-access.md).
- **Appkilde · RTSPS**: den adresse, appen afspiller fra.
- **Kildeindstillinger**: åbner adgangsindstillingerne for andre systemer.

## Publisher-status { #publisher-status }

Klik på **Udgiverstatus** på fanen **Livevisning** for at se, om serveren sender denne agents video til en anden RTSP-server. Dialogen åbner på fanen **Publisher**, hvor du kan aflæse status og ændre destinationen.

Se [Publicér video til en anden RTSP-server](publish.md#publisher-status) for, hvad hver status betyder.
