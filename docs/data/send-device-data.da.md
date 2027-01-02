# Send data fra en enhed { #send-data-from-a-device }

Kald Edge Agents lokale API for at sende enhedsdata. Agenten signerer dem og videresender dem til Scurid Server, som gemmer dem i en database eller leverer dem til MQTT-abonnenter.

## Før du begynder { #before-you-begin }

- [Installér Edge Agent](../devices/install-edge-agent.md) på enheden, og [godkend den](../devices/approve-devices.md).
- [Definér en datastruktur](schemas.md) for de data, enheden sender.
- [Vælg, hvor agentens data sendes hen](storage-destinations.md).
- Hav agentens DID klar, som det vises for agenten i Scurid App.

Dit program taler med agenten via gRPC på selve enheden. Som standard lytter agenten på `localhost:4040`. [Agentflagene](../agent/flags.md) `-address` og `-port` ændrer dette.

## Send en post { #send-a-record }

Kald `SendDeviceDataWithCustomFields` på tjenesten `ScuridEdgeAgentAPI`. Hvert element i `data` er én række: et JSON-objekt, sendt som en streng.

| Felt | Beskrivelse |
|---|---|
| `agentDID` | DID'et for agenten på denne enhed. |
| `data` | En eller flere rækker. Hver række er et JSON-objekt i en streng. |
| `influxData` | Kun for en InfluxDB-destination: `tags` og `fields` i stedet for `data`. |

Dette eksempel sender én række med [grpcurl](https://github.com/fullstorydev/grpcurl):

```shell
grpcurl -plaintext -d '{
  "agentDID": "did:scurid:0x0000000000000000000000000000000000000000",
  "data": ["{\"temperature\": 21.5, \"status\": \"ok\"}"]
}' localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/SendDeviceDataWithCustomFields
```

Et vellykket kald returnerer:

```json
{
  "result": true
}
```

Hvis du vil kalde API'et fra din egen kode, skal du generere en klient ud fra definitionen af [Edge Agent API](../api/grpc/edgeAgent.md).

### Regler for en række { #rules-for-a-row }

En række skal passe til agentens [datastruktur](schemas.md):

- Den er ét JSON-objekt.
- Den må ikke indeholde `agent_did`, `agent_timestamp`, `agent_signature` eller `agent_raw_data`. Dem sætter Scurid.
- For en typebestemt struktur må den kun indeholde felter, som strukturen definerer, og hver værdi skal passe til feltets type. Felter kan udelades, og `null` passer til alle typer. Indlejrede objekter og arrays understøttes ikke.
- For en struktur i fri form accepteres ethvert JSON-objekt uden de fire reserverede felter.

### Send til InfluxDB { #send-to-influxdb }

For en agent, der gemmer sine data i InfluxDB, skal du sende `influxData` i stedet for `data`. Tags er strenge. En feltværdi er en af `intValue`, `doubleValue`, `stringValue` eller `boolValue`.

```shell
grpcurl -plaintext -d '{
  "agentDID": "did:scurid:0x0000000000000000000000000000000000000000",
  "influxData": {
    "tags": {"line": "a1"},
    "fields": {"temperature": {"doubleValue": 21.5}}
  }
}' localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/SendDeviceDataWithCustomFields
```

## Hvad agenten gør med dem { #what-the-agent-does-with-it }

Hvad der sker derefter, afhænger af agentens destination.

| Destination | Hvad agenten gør | Hvornår kaldet returnerer |
|---|---|---|
| SQL- eller NoSQL-database | Signerer hver række med agentens identitetsnøgle og sender den til serveren. Serveren gemmer den i databasen. | Når serveren har svaret. |
| MQTT | Kontrollerer hver række mod datastrukturen, opbygger en [datapost](mqtt/message-format.md) med et sekvensnummer og et registreringstidspunkt, signerer den og skriver den til en udbakke på enhedens disk. Derefter uploader den posterne og fjerner hver enkelt, når serveren har bekræftet, at den er gemt. | Så snart rækkerne ligger på disken. |

For MQTT gemmer ét kald enten alle sine rækker eller ingen af dem.

## Når enheden er offline { #when-the-device-is-offline }

**MQTT-destination.** Agenten bliver ved med at tage imod data. Posterne venter i udbakken på disken og overlever en genstart af agenten eller enheden. Når forbindelsen vender tilbage, uploader agenten dem i rækkefølge, og serveren kasserer enhver post, den allerede har.

Agenten skal have været forbundet til serveren én gang, efter at du satte dens destination til MQTT. Den modtager sin datastruktur fra serveren og beholder den til brug offline.

**Databasedestination.** Der er ingen udbakke. Kaldet mislykkes, når agenten ikke kan nå serveren, og dit program må sende rækken igen.

## Når udbakken er fuld { #when-the-outbox-is-full }

Udbakken rummer op til 256 MiB for hver version af en datastruktur. Når et kald ikke kan være der, gemmer agenten intet fra det kald og returnerer en fejl.

| gRPC-status | Betydning | Hvad du skal gøre |
|---|---|---|
| `RESOURCE_EXHAUSTED` | Udbakken er fuld. | Behold dataene, og prøv igen, når agenten har uploadet sit efterslæb. |
| `INVALID_ARGUMENT` | En række passer ikke til datastrukturen. Meddelelsen angiver rækken og feltet. | Ret rækken, eller [gem en ny version](schemas.md#edit-fields-and-save-a-new-version) af strukturen, og tildel den til agenten. |

Du kan se, hvor fuld en agents udbakke er, i [Overvåg dataflow](monitor-data-flow.md).

## Se også { #see-also }

- [Definér datastrukturer](schemas.md)
- [Vælg hvor enhedsdata sendes hen](storage-destinations.md)
- [Modtag enhedsdata via MQTT](mqtt/index.md)
- [Reference til Edge Agent API](../api/grpc/edgeAgent.md)
