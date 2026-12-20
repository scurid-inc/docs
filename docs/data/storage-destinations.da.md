# Vælg hvor enhedsdata sendes hen { #choose-where-device-data-goes }

Hver agent sender sine data til én destination: en SQL-database, en NoSQL-database eller MQTT-abonnenter. Du angiver destinationen pr. agent i Scurid App.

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

1. Åbn **Settings > Storage**.
2. Klik på **Self-hosted** eller **Cloud-hosted** på kortet for din database.
3. Udfyld forbindelsen som beskrevet nedenfor.

## CockroachDB { #cockroachdb }

Klik på **Self-hosted** på kortet **CockroachDB**, og udfyld:

| Felt | Beskrivelse |
|---|---|
| **Database Name** | Den database, enhedsdata skal gemmes i. |
| **Database Url** | Databasens adresse. |
| **Username** | Databasebrugeren. |
| **Password** | Den pågældende brugers adgangskode. |
| **Alias/Name** | Et navn til denne forbindelse i appen. |

Klik på **Save**.

## MongoDB { #mongodb }

Klik på **Self-hosted** på kortet **MongoDB**, og udfyld:

| Felt | Beskrivelse |
|---|---|
| **Database Name** | Den database, enhedsdata skal gemmes i. |
| **Database Url** | Databasens adresse. |
| **Username** | Databasebrugeren. |
| **Password** | Den pågældende brugers adgangskode. |
| **Alias/Name** | Et navn til denne forbindelse i appen. |
| **Max Pool Size** | Det største antal forbindelser, serveren åbner. |
| **ConnectTimeout (ms)** | Hvor længe serveren venter på en forbindelse, i millisekunder. |
| **Auth Source** | Den database, der indeholder brugeren, for eksempel `admin`. |

Klik på **Save**.

## InfluxDB { #influxdb }

InfluxDB-forbindelser er navngivne konfigurationer. En agent får tildelt én konfiguration.

Klik på **Self-hosted** på kortet **InfluxDB**, vælg **Create new configuration**, og udfyld:

| Felt | Beskrivelse |
|---|---|
| **Database URL** | InfluxDB-serverens adresse. |
| **Server Token** | Et InfluxDB API-token. |
| **Config Name** | Et navn til denne konfiguration. Navne er entydige. |
| **Bucket Name** | Den bucket, der skal skrives til. |
| **Organization** | InfluxDB-organisationen. |
| **Retention Period Hours** | Hvor længe InfluxDB opbevarer dataene, i timer. |

Klik på **Add configuration**.

## Cloud-hostede databaser { #cloud-hosted-databases }

!!! note "Kladde"
    Dette afsnit er under udarbejdelse.

## Angiv destinationen for en agent { #set-the-destination-for-an-agent }

1. [Definér en datastruktur](schemas.md) for agentens data. InfluxDB bruger ikke nogen.
2. Åbn **Devices > Agents**, og vælg agenten.
3. Åbn fanen **Data Storage**.
4. Vælg **SQL**, **NoSQL** eller **MQTT** under **Data Destination**.
5. Udfyld felterne for dit valg:

    | Destination | Felter |
    |---|---|
    | **SQL** | **Database Name**: CockroachDB. **Hosted Location**: **Cloud** eller **On Premise**. **Data Schema Template**: én struktur. **Data Storage Name**: tabelnavnet. |
    | **NoSQL**, MongoDB | **Database Name**: MongoDB. **Data Schema Template**: en eller flere strukturer. **Data Storage Name**: et eller flere navne, adskilt med kommaer. |
    | **NoSQL**, InfluxDB | **Database Name**: InfluxDB. **Configuration Name**: den InfluxDB-konfiguration, der skal skrives til. |
    | **MQTT** | **Data Schema Template**: én struktur og dens **Version**. **Sign records**: slået til som standard. |

6. Klik på **Update**.

Et **Data Storage Name** kan indeholde bogstaver, cifre og `_`.

For en databasedestination kan indstillingerne ikke ændres, efter at du har klikket på **Update**. For MQTT kan du senere vælge en anden struktur eller version og slå **Sign records** til eller fra. Agenten opfanger ændringen uden genstart.

Når du har sat en agent til MQTT, skal du [tilføje en abonnent](mqtt/add-subscriber.md) for at modtage dens data.

## Signerede og usignerede poster { #signed-and-unsigned-records }

**MQTT.** Når **Sign records** er slået til, signerer agenten hver post med nøglen til sit DID, og abonnenter kan [verificere signaturen](mqtt/verify-signatures.md). Serveren afviser usignerede poster fra den agent. Slå kontakten fra for at levere poster uden signatur. De indeholder stadig digestet af deres payload, et sekvensnummer og registreringstidspunktet, men de beviser ikke, hvilken enhed der har sendt dem.

**Databaser.** Agenten signerer hver række. Serveren kontrollerer signaturen, når den gemmer rækken, undtagen for rækker, der gemmes i InfluxDB, som den ikke kontrollerer. En række, hvis signatur ikke kan verificeres, gemmes, tælles som en ugyldig post og rapporteres i app-loggen, højst én gang om dagen for hver agent. Se [Se gemte enhedsdata](view-device-data.md). Hvis du i stedet vil afvise sådanne rækker, skal du starte serveren med `-data-reject-invalid-signatures`. Se [Serverflag](../server/flags.md).
