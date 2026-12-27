---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Se gemte enhedsdata { #view-stored-device-data }

Se, hvor mange poster der er gemt i databasen for en agent, og hvilke der ikke bestod signaturverificeringen.

1. **Åbn Enhedsdata.** Åbn **Data > Enhedsdata**.
2. **Åbn Databaseposter.** Vælg fanen **Databaseposter**.
3. **Vælg agenten.** Vælg agenten på listen til højre.
4. **Vælg perioden.** Vælg perioden med datointervalvælgeren til venstre.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Device Data", "title": "Enhedsdata", "body": [
    {"t": "tabs", "items": ["Videobatches", "Databaseposter", "MQTT-levering", "Dataflow"], "on": 0}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [
    {"t": "tabs", "items": ["Videobatches", "Databaseposter", "MQTT-levering", "Dataflow"], "on": 0, "hl": 1}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [
    {"t": "tabs", "items": ["Videobatches", "Databaseposter", "MQTT-levering", "Dataflow"], "on": 1},
    {"t": "buttons", "items": [{"label": "2026-12-13 - 2026-12-27", "primary": true}]},
    {"t": "select", "value": "Line 01 Rover", "hl": true},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Databaseposter i alt:", "value": "1204"},
      {"label": "Gyldige poster:", "value": "1204"}]}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [
    {"t": "tabs", "items": ["Videobatches", "Databaseposter", "MQTT-levering", "Dataflow"], "on": 1},
    {"t": "buttons", "items": [{"label": "2026-12-13 - 2026-12-27", "primary": true, "hl": true}]},
    {"t": "select", "value": "Line 01 Rover"},
    {"t": "rows", "chevron": false, "items": [
      {"label": "Databaseposter i alt:", "value": "1204"},
      {"label": "Gyldige poster:", "value": "1204"}]}]}
]}
</script>

Denne side dækker agenter, der gemmer data i en SQL- eller NoSQL-database. For agenter, der leverer til MQTT, se [Overvåg dataflow](monitor-data-flow.md).

## Åbn Enhedsdata { #open-device-data }

Trinnene står i guiden øverst på denne side.

Klik på opdateringsknappen ved siden af agentlisten for at indlæse nye poster.

## Databaseposter { #database-entries }

Tællerne dækker den valgte agent og periode.

| Tæller | Betydning |
|---|---|
| **Databaseposter i alt** | Alle rækker, der er gemt for agenten. |
| **Gyldige poster** | Rækker, hvis signatur kan verificeres mod agentens identitet. |
| **Ugyldige poster** | Rækker, hvis signatur ikke kan verificeres. |

## Ugyldige poster { #invalid-entries }

Når der er ugyldige poster, vises de under **Ugyldige poster**. Udvid en post for at se dens detaljer.

| Felt | Betydning |
|---|---|
| **Rækkenummer** | Rækkens nummer i databasen. |
| **Postens fulde data** | Dataene, som de er gemt. |
| **Signatur** | Den signatur, der blev sendt med rækken. |
| **Tidsstempel for dataindsamling** | Hvornår agenten indsamlede dataene. |
| **Opdateret på serveren** | Hvornår serveren gemte rækken. |

En ugyldig post betyder, at de gemte data ikke svarer til det, agenten signerede, eller at rækken blev signeret med en anden nøgle. Som standard gemmer serveren sådanne rækker og rapporterer dem i app-loggen. Start serveren med `-data-reject-invalid-signatures` for at afvise dem. Se [Serverflag](../server/flags.md).

## Se også { #see-also }

- [Vælg hvor enhedsdata sendes hen](storage-destinations.md)
- [App- og identitetslogge](../app/logs.md)
