---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Afspil optagede sessioner { #play-recorded-sessions }

Find en optagelse ud fra et tidsinterval, og afspil den fra appen.

1. **Åbn Enhedsdata.** Åbn **Enhedsdata** i appen.
2. **Vælg agenten.** Vælg den agent, der ejer kameraet, under **Agent**.
3. **Åbn Optagede sessioner.** Åbn fanen **Optagede sessioner**. Appen viser alle optagede sessioner for agenten.
4. **Angiv intervallet.** Hvis du vil indsnævre listen, skal du indtaste en start i **Fra · UTC** og en slutning i **Til · UTC (eksklusiv)**. Lad et felt stå tomt, hvis der ikke skal være nogen grænse i den side.
5. **Anvend intervallet.** Klik på **Anvend tidsrum**. Listen viser alle sessioner, der overlapper intervallet.
6. **Åbn en session.** Klik på **Åbn session** på sessionsrækken.
7. **Afspil sessionen.** Klik på **Afspil session**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover"}, {"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover", "hl": true}, {"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover"}, {"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0, "hl": 1}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 1}, {"t": "field", "label": "Fra · UTC", "value": "2026-03-02 08:00:00", "placeholder": "YYYY-MM-DD HH:MM:SS", "hl": true}, {"t": "field", "label": "Til · UTC (eksklusiv)", "value": "2026-03-02 12:00:00", "placeholder": "YYYY-MM-DD HH:MM:SS"}, {"t": "buttons", "items": [{"label": "Anvend tidsrum", "primary": true}, {"label": "Ryd tidsrum"}]}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 1}, {"t": "field", "label": "Fra · UTC", "value": "2026-03-02 08:00:00", "placeholder": "YYYY-MM-DD HH:MM:SS"}, {"t": "field", "label": "Til · UTC (eksklusiv)", "value": "2026-03-02 12:00:00", "placeholder": "YYYY-MM-DD HH:MM:SS"}, {"t": "buttons", "items": [{"label": "Anvend tidsrum", "primary": true, "hl": true}, {"label": "Ryd tidsrum"}]}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 1}, {"t": "text", "text": "Anvendt tidsrum: 02 Mar 2026, 08:00:00 – 02 Mar 2026, 12:00:00 · UTC", "muted": true}, {"t": "text", "text": "2 matchende sessioner"}, {"t": "rows", "chevron": false, "items": [{"label": "Session cam-0412", "action": "Åbn session", "hl": true}, {"label": "Session cam-0413", "action": "Åbn session"}]}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 1}, {"t": "text", "text": "Session cam-0412"}, {"t": "text", "text": "Afspilning af optagelse", "muted": true}, {"t": "buttons", "items": [{"label": "Afspil session", "primary": true, "hl": true}]}, {"t": "rows", "chevron": false, "items": [{"label": "Sessionstilstand", "value": "Afsluttet"}, {"label": "Kontinuitet", "value": "Ingen huller rapporteret"}]}]}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

En optaget session er én sammenhængende optagelse fra et kamera. En ny session starter, hver gang agenten forbinder til kameraet.

## Før du begynder { #before-you-begin }

- Et kamera er tilsluttet, og **Videresend optaget video** er slået til. Se [Tilslut et kamera](camera-setup.md).
- Scurid Server kører med sin RTSPS-listener aktiveret. Appen afspiller optagelser via den listener. Se [Serverflag](rtsps-access.md#server-flags).
- Kameraet bruger H.264, H.265 eller MJPEG. Optagelser i andre codecs vises på listen, men kan ikke afspilles.

## Find en session { #find-a-session }

Trinnene står i guiden øverst på denne side.

Indtast hvert tidspunkt i formatet `YYYY-MM-DD HH:MM:SS`, eller klik på kalenderikonet for at vælge dato og klokkeslæt.

Alle tidspunkter er i UTC. Listen viser alle sessioner, der overlapper intervallet, og **Anvendt tidsrum** viser det anvendte interval. Klik på **Ryd tidsrum** for at vise alle sessioner igen.

Hver sessionsrække viser:

- sessions-id'et og dets start- og sluttidspunkt. **Åben** betyder, at der endnu ikke er rapporteret noget sluttidspunkt.
- en [verificeringsstatus](#verification-status).
- codecs, sessionens tilstand og en opsummering af [huller](#gaps-and-continuity).

Over listen viser en tidslinje sessionerne i intervallet. Blå er en afsluttet session, lilla er en session med huller, og ravgul er manglende medier.

### Ældre sessioner uden kendt slutning { #older-sessions-with-no-known-end }

Hvis en session startede før **From** og ikke har rapporteret et sluttidspunkt, kan appen ikke bekræfte, at den optog inden for dit interval. Disse sessioner vises særskilt under **Ældre sessioner · sluttidspunkt ukendt**. De er udelukket fra intervalmatch og fra afspilning af intervallet. Du kan stadig åbne dem én ad gangen.

## Afspil en session eller et interval { #play-a-session-or-a-range }

Følg trin 6 og 7 i guiden øverst på denne side for at afspille én session.

Sådan afspiller du alt i det anvendte interval:

1. Vent, indtil listen viser **Alle matchende sessioner er modtaget**.
2. Klik på **Afspil valgt tidsrum**.

    Appen afspiller de matchende sessioner i tidsrækkefølge, begrænset til intervallet. Afspilleren viser, hvilken del der afspilles, for eksempel **Valgt tidsrum · del 2 af 5**.

Klik på **Stop** for at afslutte afspilningen. Når afspilningen når til slutningen, viser afspilleren **Afspilningen er færdig.**

Mens der forbindes, viser afspilleren **Opretter sikker forbindelse…** og derefter **Sikker afspilning**. Hvis forbindelsen afbrydes, skal du klikke på **Opret forbindelse igen**.

## Huller og kontinuitet { #gaps-and-continuity }

Appen sætter aldrig video sammen hen over manglende medier. Afspilningen stopper ved hvert hul, så du ved, at der mangler optagelser.

| Hvad du ser | Betydning |
|---|---|
| **Ingen huller rapporteret** | Der er ikke registreret manglende medier i sessionen. |
| **N kendte huller** | Der mangler medier i de angivne intervaller. Sessionssiden viser hvert huls start og slutning under **Kontinuitet**. |
| **Huller rapporteret · tidspunkter ikke tilgængelige** | Der mangler medier, men intervallet kendes ikke. Sessionen afspilles ikke. |
| **Genoprettelse ukendt** | Et hul har en start, men ingen kendt slutning. |
| **Ufuldstændig afslutning** | Optagelsen sluttede midt i et billede. Afspilningen stopper efter det sidste komplette billede. |
| **Ufuldstændig** | Sessionen mangler medier. |
| **Anslåede tidspunkter** | Kameraet rapporterede ikke et ur, så tidspunkterne er baseret på, hvornår agenten modtog videoen. Tidspunkter er markeret med `≈`. |

Under afspilning:

- Ved et hul inde i en session viser afspilleren **Afspilningen stoppede ved et hul** med det manglende interval. Klik på **Fortsæt efter hullet** for at afspille den næste tilgængelige del.
- Mellem to sessioner i et interval stopper afspilleren og melder, at der ikke blev returneret nogen session for intervallet. Klik på **Fortsæt efter hullet**.
- Hvis en optagelse slutter før den valgte slutning, viser afspilleren **Optagelsen sluttede før den valgte grænse. Resten af mediet mangler muligvis.** Klik på **Fortsæt til næste del**, hvis der følger flere dele.

Tiden mellem to sessioner er tid, hvor agenten ikke optog, for eksempel fordi kameraet ikke kunne nås, eller fordi den [lokale lagerkapacitet](camera-setup.md#local-storage-capacity) var brugt op.

## Verificeringsstatus { #verification-status }

Hver session har en status, der opsummerer beviset for dens billeder.

| Status | Betydning |
|---|---|
| **Merkle-committet** | Alle tilgængelige billeder er verificeret og indgår i committede batches. |
| **Frames verificeret** | Alle tilgængelige billeder er verificeret. Nogle batches er endnu ikke committet. |
| **Delvist verificeret** | Nogle billeder er endnu ikke verificeret enkeltvis. Kun verificerede billeder kan afspilles. Manglende medier vises som et hul. |
| **Verificering ikke rapporteret** | Serveren har ikke rapporteret en status. |

Status er en opsummering for hele sessionen. Den er ikke et bevis for hver frame. Brug [Videobatches](evidence.md#video-batches) for at se beviset for en enkelt frame.

Sessionssiden viser også:

| Felt | Betydning |
|---|---|
| **Sessionstilstand** | **Afsluttet**, **Åben · sluttidspunkt ukendt** eller **Afslutning ikke endelig**. |
| **Kontinuitet** | Opsummeringen af huller og listen over kendte huller. |
| **Videocodecs** | De codecs, der indgår i optagelsen. |
| **Kameraets medie-ID** | Identifikatoren for kamerastreamen på agenten. |

Klik på **Opdater session** for at genindlæse status. Hvis sessionens huller ændrer sig, mens du afspiller den, stopper afspilningen og beder dig om at opdatere.
