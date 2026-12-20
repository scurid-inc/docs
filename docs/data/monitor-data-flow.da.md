# Overvåg dataflow { #monitor-data-flow }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Se, om hver agents data når frem til serveren og dens abonnenter, og hvor de bliver holdt tilbage, når de ikke gør.

Dataflow dækker agenter, hvis destination er MQTT. En **strøm** er én agents poster for én version af en datastruktur. For agenter, der gemmer data i en database, se [Se gemte enhedsdata](view-device-data.md).

## Åbn Data flow { #open-data-flow }

Du skal være administrator.

1. Åbn **Data > Device Data**.
2. Vælg fanen **Data flow**.
3. Hvis du kun vil se én agent, skal du vælge den under **Agent**. Standarden er **All agents**.

Visningen opdateres, mens den er åben. Felterne øverst opsummerer de viste strømme:

| Felt | Betydning |
|---|---|
| **Streams** | Antallet af strømme, og hvor mange der flyder, bufferer eller er inaktive. |
| **Need attention** | Strømme i en tilstand, der kræver handling: gået i stå, fuld udbakke, afviser, bagud, offline eller ved at udløbe. |
| **Stored · 24 h** | Poster og payload-bytes, som serveren har gemt inden for de seneste 24 timer. |
| **Waiting on agents** | Poster i agenternes udbakker, som serveren endnu ikke har bekræftet. |

## Strømtilstande { #stream-states }

Hver strøm på listen **Streams** har én tilstand. Når flere gælder, viser appen den første i denne tabel.

| Tilstand | Betydning | Hvad du skal gøre |
|---|---|---|
| **Outbox full** | Agentens udbakke er mindst 95 % fuld. Agenten afviser nye data fra enheden. | Genopret agentens forbindelse til serveren, så den kan uploade sit efterslæb. |
| **Stalled at agent** | Der venter poster på agenten, og serveren har ikke bekræftet nogen af dem i 5 minutter, eller agenten er holdt op med at rapportere, mens der venter poster. | Kontrollér, at agenten kører og kan nå serveren. |
| **Rejecting** | Poster er blevet afvist inden for de seneste 5 minutter: af serveren (signatur, datastruktur eller usigneret, når signering er påkrævet) eller af agenten, fordi rækker ikke passede til datastrukturen. | Sammenlign det, enheden sender, med agentens [datastruktur](schemas.md) og dens indstilling **Sign records**. |
| **Retention at risk** | En abonnents ældste ventende post har brugt 80 % af opbevaringsperioden. Den udløber ulæst, medmindre abonnenten indhenter det forsømte. | Få abonnenten online igen, eller [forlæng opbevaringsperioden](mqtt/delivery-and-retention.md#set-the-retention-period) for nye poster. |
| **Subscriber offline** | En abonnent er afbrudt, og der venter poster på den. | Forbind abonnentens MQTT-klient igen. |
| **Subscriber lagging** | En forbundet abonnent er mere end 5 minutter bagud. | Kontrollér, at klienten kvitterer for meddelelser og kan følge med tempoet. |
| **Buffering on agent** | Der venter poster i agentens udbakke, og uploads skrider frem. | Ingenting. Det er normalt efter et udfald. |
| **Flowing** | Der er ankommet poster inden for de seneste 5 minutter, og intet af ovenstående gælder. | Ingenting. |
| **Idle** | Intet venter, og intet er ankommet i 5 minutter. | Ingenting, medmindre du forventer data. |

Tilstandene udledes af det, serveren og agenten rapporterer. En agent rapporterer sin udbakkes tilstand cirka hvert 30. sekund.

## Strømdetaljer { #stream-detail }

Klik på en strøm for at følge dens poster fra agenten til hver abonnent. Overskriften viser tilstanden, siden hvornår og årsagen.

| Felt | Betydning |
|---|---|
| **Agent** | Poster, der venter i agentens udbakke, alderen på den ældste, og hvor fuld udbakken er. Viser *no report from this agent* for en agent, der ikke rapporterer sin udbakke. |
| **Server** | Poster gemt pr. sekund over de seneste 5 minutter, poster gemt inden for de seneste 24 timer og afviste poster. |
| **Data log** | Poster, som serveren i øjeblikket opbevarer til abonnenter, alderen på den ældste og opbevaringsperioden. |
| **Subscribers** | Antallet af abonnenter på denne agent, hvor mange der er ajour, og hvor mange der er offline. |

Kortet **Subscribers** viser hver abonnent på strømmen med et mærkat:

| Mærkat | Betydning |
|---|---|
| **Up to date** | Forbundet, og den har kvitteret for alle gemte poster. |
| **Behind** | Forbundet, med poster, den endnu ikke har kvitteret for. Rækken viser hvor mange, og hvornår den ældste udløber. |
| **Offline** | Ikke forbundet. |

Hver række viser også det højeste `seq`, abonnenten har kvitteret for, dens leveringshastighed, og hvor mange poster der blev sendt igen, fordi der ikke blev kvitteret for dem.

Diagrammet **Records stored** viser gemte poster over de seneste **2 days**, **7 days** eller **30 days**. Under det står totalerne for de seneste 24 timer: poster, der er gemt, afvist og sendt to gange. Poster sendt to gange er dubletter, som en agent har uploadet igen efter en genforbindelse. Serveren kasserer dem.

## Levering til abonnenter { #subscriber-delivery }

Fanen **MQTT delivery** viser de samme data set fra en abonnents side.

1. Åbn **Data > Device Data**.
2. Vælg fanen **MQTT delivery**.
3. Vælg abonnenten under **Subscriber**.

Overskriften viser, om abonnenten er forbundet, status for dens certifikat og, for en forbundet abonnent, dens adresse og MQTT-version.

| Felt | Betydning |
|---|---|
| **Last delivered** | Hvornår abonnenten senest kvitterede for en post. |
| **Waiting** | Poster gemt til abonnenten, som den ikke har kvitteret for. |
| **Today** | Poster og payload-bytes, der er kvitteret for siden midnat UTC. |
| **Rate** | Poster pr. sekund over de seneste 5 minutter. |
| **Skipped** | Poster, som abonnenten ikke modtog, fordi de udløb først eller blev afvist ved upload, talt siden serveren startede. |

**Recent data** viser de seneste poster fra abonnentens agenter med de nyeste først. Hver post viser sit registreringstidspunkt, agent, datastruktur, `seq` og payload samt to mærkater:

| Mærkat | Betydning |
|---|---|
| **Verified**, **Unsigned** eller **Signature invalid** | Resultatet af kontrollen af postens signatur. |
| **Delivered** eller **Waiting** | Om abonnenten har kvitteret for posten. |

Klik på en post for at se dens fulde payload og topic.

## Én agents levering { #one-agents-delivery }

For en agent, hvis datadestination er MQTT, følger agentens fane **Overview** dens poster fra enheden til hver abonnent. Fanen kalder abonnenter **Customer systems**.

1. Åbn **Devices > Agents**, og vælg agenten.
2. Vælg fanen **Overview**.

Fanen opdateres hvert 10. sekund, mens den er åben. Den viser en af tre visninger:

| Overskrift | Vises når | Det ser du |
|---|---|---|
| **Data is flowing.** eller **Online, no new data.** | Agenten er online: serveren har gemt en post fra den inden for det seneste minut, eller agenten har rapporteret sin udbakke inden for de seneste 90 sekunder. | **Now**, antallet af poster gemt pr. sekund. **Delivered today**. **Waiting**, posterne på agenten og på serveren tilsammen. Nedenunder vises vejen fra agenten gennem serveren til hver abonnent, listen **Streams** og **Stored · last 24 hours**. |
| *N* **records not yet delivered.** | Agenten er offline, og der venter poster på agenten eller på serveren. | **On the device** og **On the server**, de poster, der venter hvert sted. **Expires**, tiden indtil den første ventende post udløber. Nedenunder vises, hvor posterne venter, for agenten og for hver abonnent. |
| **All caught up.** | Agenten er offline, og ingen poster venter. | **Stored · last 24 hours**, **Last record stored**, **Customer systems** og **Kept for customers**, som er opbevaringsperioden. |

De to offline-visninger viser også antallet af poster, der er gået tabt (**lost**). En post er gået tabt, når agenten kasserede den, før serveren bekræftede den, når agenten afviste den, fordi dens udbakke var fuld, eller når en abonnent ikke længere kan modtage den, fordi den udløb først, eller serveren afviste den ved upload.

## Alarmer { #alerts }

Serveren udløser en alarm, når en strøm kommer i en af disse tilstande, og fjerner den, når tilstanden ophører. Hver ændring vises én gang som en notifikation i Scurid App med **Device Data** som kilde.

| Notifikation | Udløses når | Fjernes med |
|---|---|---|
| *Agent* stopped uploading | Der venter poster på agenten, og ingen er blevet bekræftet i 5 minutter. | *Agent* is uploading again |
| *Agent* data refused | Poster bliver afvist. | *Agent* data accepted again |
| *Agent* outbox nearly full | Agentens udbakke er mindst 80 % fuld. | *Agent* outbox has room again |
| *Subscriber* is behind on *agent* | En forbundet abonnent er mere end 5 minutter bagud. | *Subscriber* caught up on *agent* |
| *Agent* records expire unread | En abonnents ældste ventende post har brugt 80 % af opbevaringsperioden. | *Agent* records no longer at risk |

En afbrudt abonnent vises som **Subscriber offline** i visningen, men udløser ingen selvstændig notifikation. Hvis den bliver væk, får du notifikationen *records expire unread*, inden dens data går tabt.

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
