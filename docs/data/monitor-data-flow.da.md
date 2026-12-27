---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Overvåg dataflow { #monitor-data-flow }

Se, om hver agents data når frem til serveren og dens abonnenter, og hvor de bliver holdt tilbage, når de ikke gør.

1. **Åbn Enhedsdata.** Åbn **Data > Enhedsdata**.
2. **Åbn Dataflow.** Vælg fanen **Dataflow**.
3. **Filtrér efter agent.** Hvis du kun vil se én agent, skal du vælge den under **Agent**. Standarden er **Alle agenter**.
4. **Åbn en strøm.** Klik på en strøm for at følge dens poster fra agenten til hver abonnent.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Device Data", "title": "Enhedsdata", "body": [
    {"t": "tabs", "items": ["Videobatches", "Databaseposter", "MQTT-levering", "Dataflow"], "on": 0}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [
    {"t": "tabs", "items": ["Videobatches", "Databaseposter", "MQTT-levering", "Dataflow"], "on": 0, "hl": 3}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [
    {"t": "tabs", "items": ["Videobatches", "Databaseposter", "MQTT-levering", "Dataflow"], "on": 3},
    {"t": "select", "label": "Agent", "value": "Alle agenter", "hl": true},
    {"t": "text", "text": "Streams", "muted": true},
    {"t": "rows", "items": [
      {"label": "Line 01 Rover · my_sensor v1", "value": "Flyder"},
      {"label": "Inspection arm · my_sensor v1", "value": "Inaktiv"}]}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [
    {"t": "tabs", "items": ["Videobatches", "Databaseposter", "MQTT-levering", "Dataflow"], "on": 3},
    {"t": "select", "label": "Agent", "value": "Alle agenter"},
    {"t": "text", "text": "Streams", "muted": true},
    {"t": "rows", "items": [
      {"label": "Line 01 Rover · my_sensor v1", "value": "Flyder", "hl": true},
      {"label": "Inspection arm · my_sensor v1", "value": "Inaktiv"}]}]}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Dataflow dækker agenter, hvis destination er MQTT. En **strøm** er én agents poster for én version af en datastruktur. For agenter, der gemmer data i en database, se [Se gemte enhedsdata](view-device-data.md).

## Åbn Dataflow { #open-data-flow }

Du skal være administrator.

Trinnene står i guiden øverst på denne side.

Visningen opdateres, mens den er åben. Felterne øverst opsummerer de viste strømme:

| Felt | Betydning |
|---|---|
| **Streams** | Antallet af strømme, og hvor mange der flyder, bufferer eller er inaktive. |
| **Kræver opmærksomhed** | Strømme i en tilstand, der kræver handling: gået i stå, fuld udbakke, afviser, bagud, offline eller ved at udløbe. |
| **Gemt · 24 t** | Poster og payload-bytes, som serveren har gemt inden for de seneste 24 timer. |
| **Venter på agenter** | Poster i agenternes udbakker, som serveren endnu ikke har bekræftet. |

## Strømtilstande { #stream-states }

Hver strøm på listen **Streams** har én tilstand. Når flere gælder, viser appen den første i denne tabel.

| Tilstand | Betydning | Hvad du skal gøre |
|---|---|---|
| **Udbakke fuld** | Agentens udbakke er mindst 95 % fuld. Agenten afviser nye data fra enheden. | Genopret agentens forbindelse til serveren, så den kan uploade sit efterslæb. |
| **Gået i stå på agenten** | Der venter poster på agenten, og serveren har ikke bekræftet nogen af dem i 5 minutter, eller agenten er holdt op med at rapportere, mens der venter poster. | Kontrollér, at agenten kører og kan nå serveren. |
| **Afviser** | Poster er blevet afvist inden for de seneste 5 minutter: af serveren (signatur, datastruktur eller usigneret, når signering er påkrævet) eller af agenten, fordi rækker ikke passede til datastrukturen. | Sammenlign det, enheden sender, med agentens [datastruktur](schemas.md) og dens indstilling **Signér poster**. |
| **Opbevaring i fare** | En abonnents ældste ventende post har brugt 80 % af opbevaringsperioden. Den udløber ulæst, medmindre abonnenten indhenter det forsømte. | Få abonnenten online igen, eller [forlæng opbevaringsperioden](mqtt/delivery-and-retention.md#set-the-retention-period) for nye poster. |
| **Abonnent offline** | En abonnent er afbrudt, og der venter poster på den. | Forbind abonnentens MQTT-klient igen. |
| **Abonnent er bagud** | En forbundet abonnent er mere end 5 minutter bagud. | Kontrollér, at klienten kvitterer for meddelelser og kan følge med tempoet. |
| **Bufferlagres på agenten** | Der venter poster i agentens udbakke, og uploads skrider frem. | Ingenting. Det er normalt efter et udfald. |
| **Flyder** | Der er ankommet poster inden for de seneste 5 minutter, og intet af ovenstående gælder. | Ingenting. |
| **Inaktiv** | Intet venter, og intet er ankommet i 5 minutter. | Ingenting, medmindre du forventer data. |

Tilstandene udledes af det, serveren og agenten rapporterer. En agent rapporterer sin udbakkes tilstand cirka hvert 30. sekund.

## Strømdetaljer { #stream-detail }

Klik på en strøm for at følge dens poster fra agenten til hver abonnent. Overskriften viser tilstanden, siden hvornår og årsagen.

| Felt | Betydning |
|---|---|
| **Agent** | Poster, der venter i agentens udbakke, alderen på den ældste, og hvor fuld udbakken er. Viser *ingen rapport fra denne agent* for en agent, der ikke rapporterer sin udbakke. |
| **Server** | Poster gemt pr. sekund over de seneste 5 minutter, poster gemt inden for de seneste 24 timer og afviste poster. |
| **Datalog** | Poster, som serveren i øjeblikket opbevarer til abonnenter, alderen på den ældste og opbevaringsperioden. |
| **Abonnenter** | Antallet af abonnenter på denne agent, hvor mange der er ajour, og hvor mange der er offline. |

Kortet **Abonnenter** viser hver abonnent på strømmen med et mærkat:

| Mærkat | Betydning |
|---|---|
| **Ajour** | Forbundet, og den har kvitteret for alle gemte poster. |
| **Bagud** | Forbundet, med poster, den endnu ikke har kvitteret for. Rækken viser hvor mange, og hvornår den ældste udløber. |
| **Offline** | Ikke forbundet. |

Hver række viser også det højeste `seq`, abonnenten har kvitteret for, dens leveringshastighed, og hvor mange poster der blev sendt igen, fordi der ikke blev kvitteret for dem.

Diagrammet **Gemte poster** viser gemte poster over de seneste **2 days**, **7 days** eller **30 dage**. Under det står totalerne for de seneste 24 timer: poster, der er gemt, afvist og sendt to gange. Poster sendt to gange er dubletter, som en agent har uploadet igen efter en genforbindelse. Serveren kasserer dem.

## Levering til abonnenter { #subscriber-delivery }

Fanen **MQTT-levering** viser de samme data set fra en abonnents side.

1. Åbn **Data > Enhedsdata**.
2. Vælg fanen **MQTT-levering**.
3. Vælg abonnenten under **Abonnent**.

Overskriften viser, om abonnenten er forbundet, status for dens certifikat og, for en forbundet abonnent, dens adresse og MQTT-version.

| Felt | Betydning |
|---|---|
| **Senest leveret** | Hvornår abonnenten senest kvitterede for en post. |
| **Venter** | Poster gemt til abonnenten, som den ikke har kvitteret for. |
| **I dag** | Poster og payload-bytes, der er kvitteret for siden midnat UTC. |
| **Hastighed** | Poster pr. sekund over de seneste 5 minutter. |
| **Sprunget over** | Poster, som abonnenten ikke modtog, fordi de udløb først eller blev afvist ved upload, talt siden serveren startede. |

**Seneste data** viser de seneste poster fra abonnentens agenter med de nyeste først. Hver post viser sit registreringstidspunkt, agent, datastruktur, `seq` og payload samt to mærkater:

| Mærkat | Betydning |
|---|---|
| **Verificeret**, **Usigneret** eller **Ugyldig signatur** | Resultatet af kontrollen af postens signatur. |
| **Leveret** eller **Venter** | Om abonnenten har kvitteret for posten. |

Klik på en post for at se dens fulde payload og topic.

## Én agents levering { #one-agents-delivery }

For en agent, hvis datadestination er MQTT, følger agentens fane **Overblik** dens poster fra enheden til hver abonnent. Fanen kalder abonnenter **Kundesystemer**.

1. Åbn **Enheder > Agenter**, og vælg agenten.
2. Vælg fanen **Overblik**.

Fanen opdateres hvert 10. sekund, mens den er åben. Den viser en af tre visninger:

| Overskrift | Vises når | Det ser du |
|---|---|---|
| **Data flyder.** eller **Online, ingen nye data.** | Agenten er online: serveren har gemt en post fra den inden for det seneste minut, eller agenten har rapporteret sin udbakke inden for de seneste 90 sekunder. | **Nu**, antallet af poster gemt pr. sekund. **Leveret i dag**. **Venter**, posterne på agenten og på serveren tilsammen. Nedenunder vises vejen fra agenten gennem serveren til hver abonnent, listen **Streams** og **Gemt · seneste 24 timer**. |
| *N* **poster er endnu ikke leveret.** | Agenten er offline, og der venter poster på agenten eller på serveren. | **På enheden** og **På serveren**, de poster, der venter hvert sted. **Udløber**, tiden indtil den første ventende post udløber. Nedenunder vises, hvor posterne venter, for agenten og for hver abonnent. |
| **Alt er leveret.** | Agenten er offline, og ingen poster venter. | **Gemt · seneste 24 timer**, **Seneste post gemt**, **Kundesystemer** og **Opbevares for kunder**, som er opbevaringsperioden. |

De to offline-visninger viser også antallet af poster, der er gået tabt (**mistet**). En post er gået tabt, når agenten kasserede den, før serveren bekræftede den, når agenten afviste den, fordi dens udbakke var fuld, eller når en abonnent ikke længere kan modtage den, fordi den udløb først, eller serveren afviste den ved upload.

## Alarmer { #alerts }

Serveren udløser en alarm, når en strøm kommer i en af disse tilstande, og fjerner den, når tilstanden ophører. Hver ændring vises én gang som en notifikation i Scurid App med **Enhedsdata** som kilde.

| Notifikation | Udløses når | Fjernes med |
|---|---|---|
| *Agent* er holdt op med at uploade | Der venter poster på agenten, og ingen er blevet bekræftet i 5 minutter. | *Agent* uploader igen |
| Data fra *agent* blev afvist | Poster bliver afvist. | Data fra *agent* accepteres igen |
| Udbakken på *agent* er næsten fuld | Agentens udbakke er mindst 80 % fuld. | Udbakken på *agent* har plads igen |
| *Abonnent* er bagud med *agent* | En forbundet abonnent er mere end 5 minutter bagud. | *Abonnent* har indhentet *agent* |
| Poster fra *agent* udløber ulæst | En abonnents ældste ventende post har brugt 80 % af opbevaringsperioden. | Poster fra *agent* er ikke længere i fare |

En afbrudt abonnent vises som **Abonnent offline** i visningen, men udløser ingen selvstændig notifikation. Hvis den bliver væk, får du notifikationen *Poster fra … udløber ulæst*, inden dens data går tabt.

Se [Notifikationer](../operations/notifications.md).

## Prometheus-metrikker { #prometheus-metrics }

Serveren udstiller disse metrikker på sit `/metrics`-endpoint. Se [Servermetrikker](../monitoring.md) for, hvordan du scraper det.

| Metrik | Type | Labels | Beskrivelse |
|---|---|---|---|
| `scurid_data_ingest_records_total` | Counter | `result` | Poster uploadet af agenter, efter resultat: `stored`, eller hvorfor de blev afvist (`invalid`, `signature`, `schema`, `unsigned`, `duplicate`). |
| `scurid_data_ingest_bytes_total` | Counter | | Payload-bytes i gemte poster. |
| `scurid_data_delivered_records_total` | Counter | | Poster, som MQTT-abonnenter har kvitteret for. |
| `scurid_data_delivered_bytes_total` | Counter | | Payload-bytes i poster, som MQTT-abonnenter har kvitteret for. |
| `scurid_data_streams` | Gauge | `state` | Strømme efter flowtilstand, for eksempel `FLOW_STATE_FLOWING`. |
| `scurid_data_agent_outbox_pending_records` | Gauge | | Poster, der venter i agenternes udbakker, som senest rapporteret. |
| `scurid_data_subscriber_lag_records` | Gauge | `subscriber` | Poster, der er gemt og endnu ikke kvitteret for, efter abonnent-id. |
| `scurid_data_stage_seconds` | Histogram | `stage` | Tid brugt pr. trin på serveren: `signature`, `schema`, `commit` og `send`. |

Nyttige alarmbetingelser:

- `scurid_data_streams{state="FLOW_STATE_STALLED_AT_AGENT"} > 0`
- `scurid_data_streams{state="FLOW_STATE_RETENTION_AT_RISK"} > 0`
- `scurid_data_subscriber_lag_records`, der stiger over tid for en abonnent
