---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Vælg hvor enhedsdata sendes hen { #choose-where-device-data-goes }

Angiv, hvor en agent sender sine data hen: en SQL-database, en NoSQL-database eller MQTT-abonnenter.

1. **Åbn en agent.** Åbn **Enheder > Agenter**, og vælg agenten.
2. **Åbn Datalagring.** Åbn fanen **Datalagring**.
3. **Vælg destinationen.** Vælg **SQL**, **NoSQL** eller **MQTT** under **Datadestination**.
4. **Udfyld felterne.** Udfyld felterne for dit valg. For **MQTT** skal du vælge **Dataskemaskabelon** og dens **Version**.
5. **Gem.** Klik på **Opdater**.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Agents", "title": "Agenter", "body": [{"t": "chips", "items": ["Godkendt   3", "Afventer   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Logge", "Filer", "Kontekst", "Datalagring"], "on": 0, "hl": 5}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Logge", "Filer", "Kontekst", "Datalagring"], "on": 5}, {"t": "text", "text": "Datadestination"}, {"t": "chips", "items": ["SQL", "NoSQL", "MQTT"], "on": -1, "hl": 2}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Logge", "Filer", "Kontekst", "Datalagring"], "on": 5}, {"t": "text", "text": "Datadestination"}, {"t": "chips", "items": ["SQL", "NoSQL", "MQTT"], "on": 2}, {"t": "select", "label": "Dataskemaskabelon", "value": "my_sensor", "hl": true}, {"t": "select", "label": "Version", "value": "v1 · nyeste"}]},
  {"nav": "Agents", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "chips", "items": ["SQL", "NoSQL", "MQTT"], "on": 2}, {"t": "select", "label": "Dataskemaskabelon", "value": "my_sensor"}, {"t": "switch", "label": "Signér poster", "on": true}, {"t": "buttons", "items": [{"label": "Opdater", "primary": true, "hl": true}]}]}
]}
</script>

Du angiver destinationen pr. agent i Scurid App.

## Destinationer i overblik { #destinations-at-a-glance }

| Destination | Database | Data sendes til | Brug den når |
|---|---|---|---|
| **SQL** | CockroachDB | En tabel i din database, én række pr. post. | Du forespørger på enhedsdata med SQL. |
| **NoSQL** | MongoDB | Din MongoDB-database under et eller flere lagernavne. | Du gemmer dokumenter med flere forskellige strukturer. |
| **NoSQL** | InfluxDB | En bucket, som taggede tidsseriepunkter. | Du gemmer målinger over tid. |
| **MQTT** | Ingen | Dine egne systemer, via MQTT fra Scurid Server. | Et andet system forbruger dataene, efterhånden som de ankommer. Se [Modtag enhedsdata via MQTT](mqtt/index.md). |

En agent har præcis én destination. En agent, der er sat til MQTT, skriver ikke også til en database, og destinationstypen kan ikke ændres, efter at du har gemt den.

## Konfigurér lager på serveren { #configure-storage-on-the-server }

En databasedestination kræver først en forbindelse til den pågældende database. MQTT kræver ingen lagerkonfiguration.

1. Åbn **Indstillinger > Lager**.
2. Klik på **Selvhostet** eller **Cloud-hostet** på kortet for din database.
3. Udfyld forbindelsen som beskrevet nedenfor.

## CockroachDB { #cockroachdb }

Klik på **Selvhostet** på kortet **CockroachDB**, og udfyld:

| Felt | Beskrivelse |
|---|---|
| **Databasenavn** | Den database, enhedsdata skal gemmes i. |
| **Database-URL** | Databasens adresse. |
| **Brugernavn** | Databasebrugeren. |
| **Adgangskode** | Den pågældende brugers adgangskode. |
| **Alias/navn** | Et navn til denne forbindelse i appen. |

Klik på **Gem**.

## MongoDB { #mongodb }

Klik på **Selvhostet** på kortet **MongoDB**, og udfyld:

| Felt | Beskrivelse |
|---|---|
| **Databasenavn** | Den database, enhedsdata skal gemmes i. |
| **Database-URL** | Databasens adresse. |
| **Brugernavn** | Databasebrugeren. |
| **Adgangskode** | Den pågældende brugers adgangskode. |
| **Alias/navn** | Et navn til denne forbindelse i appen. |
| **Maks. poolstørrelse** | Det største antal forbindelser, serveren åbner. |
| **Forbindelsestimeout (ms)** | Hvor længe serveren venter på en forbindelse, i millisekunder. |
| **Godkendelseskilde** | Den database, der indeholder brugeren, for eksempel `admin`. |

Klik på **Gem**.

## InfluxDB { #influxdb }

InfluxDB-forbindelser er navngivne konfigurationer. En agent får tildelt én konfiguration.

Klik på **Selvhostet** på kortet **InfluxDB**, vælg **Opret ny konfiguration**, og udfyld:

| Felt | Beskrivelse |
|---|---|
| **Database-URL** | InfluxDB-serverens adresse. |
| **Servertoken** | Et InfluxDB API-token. |
| **Konfigurationsnavn** | Et navn til denne konfiguration. Navne er entydige. |
| **Bucket-navn** | Den bucket, der skal skrives til. |
| **Organisation** | InfluxDB-organisationen. |
| **Opbevaringsperiode (timer)** | Hvor længe InfluxDB opbevarer dataene, i timer. |

Klik på **Tilføj konfiguration**.

## Cloud-hostede databaser { #cloud-hosted-databases }

!!! note "Kladde"
    Dette afsnit er under udarbejdelse.

## Angiv destinationen for en agent { #set-the-destination-for-an-agent }

Trinnene står i guiden øverst på denne side.

Før du angiver destinationen, skal du [definere en datastruktur](schemas.md) for agentens data. InfluxDB bruger ikke nogen.

Felterne afhænger af den destination, du vælger:

| Destination | Felter |
|---|---|
| **SQL** | **Databasenavn**: CockroachDB. **Hostingplacering**: **Cloud** eller **Lokalt (on-premise)**. **Dataskemaskabelon**: én struktur. **Navn på datalager**: tabelnavnet. |
| **NoSQL**, MongoDB | **Databasenavn**: MongoDB. **Dataskemaskabelon**: en eller flere strukturer. **Navn på datalager**: et eller flere navne, adskilt med kommaer. |
| **NoSQL**, InfluxDB | **Databasenavn**: InfluxDB. **Konfigurationsnavn**: den InfluxDB-konfiguration, der skal skrives til. |
| **MQTT** | **Dataskemaskabelon**: én struktur og dens **Version**. **Signér poster**: slået til som standard. |

Et **Navn på datalager** kan indeholde bogstaver, cifre og `_`.

For en databasedestination kan indstillingerne ikke ændres, efter at du har klikket på **Opdater**. For MQTT kan du senere vælge en anden struktur eller version og slå **Signér poster** til eller fra. Agenten opfanger ændringen uden genstart.

Når du har sat en agent til MQTT, skal du [tilføje en abonnent](mqtt/add-subscriber.md) for at modtage dens data.

## Signerede og usignerede poster { #signed-and-unsigned-records }

**MQTT.** Når **Signér poster** er slået til, signerer agenten hver post med nøglen til sit DID, og abonnenter kan [verificere signaturen](mqtt/verify-signatures.md). Serveren afviser usignerede poster fra den agent. Slå kontakten fra for at levere poster uden signatur. De indeholder stadig digestet af deres payload, et sekvensnummer og registreringstidspunktet, men de beviser ikke, hvilken enhed der har sendt dem.

**Databaser.** Agenten signerer hver række. Serveren kontrollerer signaturen, når den gemmer rækken, undtagen for rækker, der gemmes i InfluxDB, som den ikke kontrollerer. En række, hvis signatur ikke kan verificeres, gemmes, tælles som en ugyldig post og rapporteres i app-loggen, højst én gang om dagen for hver agent. Se [Se gemte enhedsdata](view-device-data.md). Hvis du i stedet vil afvise sådanne rækker, skal du starte serveren med `-data-reject-invalid-signatures`. Se [Serverflag](../server/flags.md).
