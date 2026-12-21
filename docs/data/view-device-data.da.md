# Se gemte enhedsdata { #view-stored-device-data }

Se, hvor mange poster der er gemt i databasen for en agent, og hvilke der ikke bestod signaturverificeringen.

Denne side dækker agenter, der gemmer data i en SQL- eller NoSQL-database. For agenter, der leverer til MQTT, se [Overvåg dataflow](monitor-data-flow.md).

## Åbn Device Data { #open-device-data }

1. Åbn **Data > Device Data**.
2. Vælg fanen **Database entries**.
3. Vælg agenten på listen til højre.
4. Vælg perioden med datointervalvælgeren til venstre.

Klik på opdateringsknappen ved siden af agentlisten for at indlæse nye poster.

## Databaseposter { #database-entries }

Tællerne dækker den valgte agent og periode.

| Tæller | Betydning |
|---|---|
| **Total Database Entries** | Alle rækker, der er gemt for agenten. |
| **Valid Entries** | Rækker, hvis signatur kan verificeres mod agentens identitet. |
| **Invalid Entries** | Rækker, hvis signatur ikke kan verificeres. |

## Ugyldige poster { #invalid-entries }

Når der er ugyldige poster, vises de under **Invalid Entries**. Udvid en post for at se dens detaljer.

| Felt | Betydning |
|---|---|
| **Row Number** | Rækkens nummer i databasen. |
| **Full Entry Data** | Dataene, som de er gemt. |
| **Signature** | Den signatur, der blev sendt med rækken. |
| **Data Collection Timestamp** | Hvornår agenten indsamlede dataene. |
| **Time Updated on Server** | Hvornår serveren gemte rækken. |

En ugyldig post betyder, at de gemte data ikke svarer til det, agenten signerede, eller at rækken blev signeret med en anden nøgle. Som standard gemmer serveren sådanne rækker og rapporterer dem i app-loggen. Start serveren med `-data-reject-invalid-signatures` for at afvise dem. Se [Serverflag](../server/flags.md).

## Se også { #see-also }

- [Vælg hvor enhedsdata sendes hen](storage-destinations.md)
- [App- og identitetslogge](../app/logs.md)
