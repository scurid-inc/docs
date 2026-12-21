# MQTT-topics { #mqtt-topics }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Topic-layoutet for levering af kundedata. Se [Forbind en MQTT-klient](../data/mqtt/connect-client.md) for, hvordan du forbinder og abonnerer.

## Topics for kundedata { #customer-data-topics }

Hver post publiceres på et topic med dette layout:

```
scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>
```

For eksempel:

```
scurid/v1/data/acme/did:scurid:0x2c7536E3605D9C16a7a3D7b1898e529396a65c23/ur_demo_jan_2025/1
```

Ét topic indeholder én strøm: posterne fra én agent for én version af en datastruktur, i `seq`-rækkefølge.

## Topic-segmenter { #topic-segments }

| Segment | Værdi |
|---|---|
| `scurid/v1/data` | Fast præfiks. |
| `<organization>` | Abonnentens organisation. `_` for agenter, der ikke tilhører nogen organisation. |
| `<agent DID>` | DID for den agent, der producerede posten, for eksempel `did:scurid:0x…`. |
| `<schema alias>` | Navnet på den datastruktur, posten følger. |
| `<schema version>` | Versionen af den datastruktur, som et tal. |

Hvis et DID eller et skemaalias indeholder `/`, `+` eller `#`, erstattes hvert af disse tegn med `_` i topic'et. Selve posten indeholder de uændrede værdier.

## Wildcards { #wildcards }

En abonnent kan kun abonnere inden for sin egen organisation. Filteret skal begynde med `scurid/v1/data/<organization>/` og angive mindst ét niveau mere.

| Filter | Modtager |
|---|---|
| `scurid/v1/data/<organization>/#` | Alle poster, abonnenten har lov til at modtage. |
| `scurid/v1/data/<organization>/<agent DID>/#` | Alle strømme fra én agent. |
| `scurid/v1/data/<organization>/+/<schema alias>/#` | Én datastruktur, fra alle agenter og i alle versioner. |
| `scurid/v1/data/<organization>/<agent DID>/<schema alias>/<schema version>` | Én strøm. |

Disse filtre afvises:

| Filter | Hvorfor |
|---|---|
| `#` | Det rækker ud over organisationen. |
| `scurid/v1/data/#` | Det rækker ind i andre organisationer. |
| `scurid/v1/data/<organization>` | Det angiver intet niveau under organisationen. |
| `scurid/v1/data/<another organization>/#` | Det tilhører en anden organisation. |
| `$share/<group>/…` | Delte abonnementer er ikke tilgængelige. |

Et filter vælger kun blandt de agenter, der er tildelt abonnenten. Når du abonnerer på `#` under din organisation, får du ikke data fra agenter, som administratoren ikke har tildelt dig.

Poster på topics, du ikke har abonneret på, venter på serveren inden for [opbevaringsperioden](../data/mqtt/delivery-and-retention.md).

Øvrige regler:

| Regel | Værdi |
|---|---|
| Publicering | Afvises. Forbindelsen er skrivebeskyttet. |
| Maksimal QoS | 1 |
| Retained-meddelelser | Bruges ikke. |

## Brugeregenskaber { #user-properties }

Med MQTT 5 har hver meddelelse disse brugeregenskaber (user properties) og en indholdstype.

| Egenskab | Værdi |
|---|---|
| `agent` | Agentens DID som tekst. |
| `schema` | Skemaaliaset. |
| `schemaVersion` | Skemaversionen. |
| `seq` | Postens sekvensnummer. |
| `signed` | `true`, når posten har en signatur, ellers `false`. |

| Abonnentens meddelelsesformat | Indholdstype |
|---|---|
| Protobuf | `application/x-protobuf` |
| JSON | `application/json` |

## Se også { #see-also }

- [Meddelelsesformat](../data/mqtt/message-format.md)
- [Levering og opbevaring](../data/mqtt/delivery-and-retention.md)
- [Hændelseskatalog](events.md), for de interne hændelser, Scurid-komponenter udveksler
