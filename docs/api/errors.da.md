# Fejl { #errors }

Scurids API'er returnerer standard gRPC-statuskoder.

Hvert mislykket kald returnerer en statuskode og en meddelelse. Brug koden til at afgøre, hvad din klient skal gøre som det næste. Meddelelsen er skrevet til mennesker og kan ændre sig mellem udgivelser, så lad være med at parse den.

## Statuskoder { #status-codes }

| Kode | Hvornår serveren returnerer den | Hvad du skal gøre |
|---|---|---|
| `UNAUTHENTICATED` | Kaldet har intet token, eller tokenet er udløbet, tilbagekaldt eller udstedt, før serveren blev genstartet (servere ældre end v26.1.3.0). | [Log ind](authentication.md#log-in) igen, og gentag derefter kaldet. |
| `PERMISSION_DENIED` | Tokenet er gyldigt, men må ikke foretage dette kald: brugerens rolle tillader ikke operationen, metoden er kun for administratorer, eller en agents token blev brugt til et kald, der ikke er et agentkald. Returneres også af `Login` ved forkert adgangskode eller en identitet, der ikke er godkendt. | Prøv ikke igen. Brug en konto med den rette [rolle](../app/user_group_mgmt.md), eller ret loginoplysningerne. |
| `INVALID_ARGUMENT` | Et obligatorisk felt mangler, eller en værdi er forkert udformet. | Ret anmodningen. Prøv ikke igen uændret. |
| `NOT_FOUND` | Agenten, identiteten, filen eller en anden ressource findes ikke. Returneres også, når din rolles tilladelser er ændret, efter at dit token blev udstedt. | Kontrollér identifikatoren. Log ind igen, hvis din rolle er ændret. |
| `ALREADY_EXISTS` | Det, du opretter, findes allerede, for eksempel en identitet, der allerede er registreret eller under gennemgang, eller en adgangssætning, der allerede er sat. | Betragt det som udført, eller læs den eksisterende ressource. |
| `FAILED_PRECONDITION` | Anmodningen er gyldig, men serveren eller agenten er ikke sat op til den, for eksempel er der ikke konfigureret lagring til en agents data, eller en videolytter er ikke aktiveret. | Ret den konfiguration, der nævnes i meddelelsen, og prøv derefter igen. |
| `RESOURCE_EXHAUSTED` | En hastighedsgrænse eller en kapacitetsgrænse er nået, eller en stream er større end sin størrelsesgrænse. Se [Hastighedsgrænser](#rate-limits). | Vent, og prøv igen med backoff. Ved en størrelsesgrænse skal du opdele anmodningen. |
| `ABORTED` | Ressourcen ændrede sig, mens kaldet kørte, for eksempel en SSH-session, der blev erstattet. | Læs den aktuelle tilstand, og afgør derefter, om du vil prøve igen. |
| `UNAVAILABLE` | En af serverens afhængigheder kunne ikke nås, for eksempel mislykkedes en databaseskrivning. Intet blev gemt. | Prøv igen med backoff. |
| `INTERNAL` | En uventet fejl på serveren. | Prøv igen én gang. Hvis det bliver ved med at fejle, skal du kontrollere serverens log. |

**Autentificeringsfejl i detaljer**

| Situation | Kode |
|---|---|
| Ingen `authorization`-metadata på et kald, der kræver det | `UNAUTHENTICATED` |
| Token udløbet, tilbagekaldt med `Logout` eller udstedt før en servergenstart (servere ældre end v26.1.3.0) | `UNAUTHENTICATED` |
| Rollen tillader ikke metoden | `PERMISSION_DENIED` |
| Metoden er kun for administratorer | `PERMISSION_DENIED` |
| Agenttoken brugt til et kald, der ikke er et agentkald | `PERMISSION_DENIED` |
| Agenttoken brugt til en anden agents data | `PERMISSION_DENIED` |
| Agent ældre end v26.1.3.0 efter udløbet af dens varslingsperiode | `UNAUTHENTICATED` |
| Rollens tilladelser er ændret, siden tokenet blev udstedt | `NOT_FOUND` |
| Forkert adgangskode eller adgangssætning ved `Login` | `PERMISSION_DENIED` |
| Agentlogin med en ukendt, brugt eller udløbet challenge | `UNAUTHENTICATED` |

## Hastighedsgrænser { #rate-limits }

**Anmodninger pr. token**

Serveren begrænser, hvor hurtigt hvert token kan foretage kald.

| | |
|---|---|
| Vedvarende hastighed | 10 kald pr. sekund |
| Burst | 100 kald |
| Tælles | Hvert unary-kald og hver stream, der åbnes. Meddelelser i en åben stream tælles ikke |
| Omfang | Én grænse for hvert token. Et kald uden token tælles mod den agent, det gælder, og ellers mod den adresse, det kommer fra. På en server, der er ældre end v26.1.3.0, deler alle kald uden token en enkelt grænse |

Når du overskrider grænsen, returnerer kaldet `RESOURCE_EXHAUSTED` med meddelelsen `too many requests from your session`. Grænsen er fast og kan ikke ændres.

For at holde dig under grænsen skal du genbruge én kanal, foretrække streaming- og listemetoder frem for mange enkeltkald og forny et token i stedet for at logge ind ved hvert kald.

**Kapacitetsgrænser**

En administrator kan begrænse, hvor mange agenter der uploader enhedsdata samtidig, i Scurid App under **Settings > Server**. Se [Serverbelastning og grænser](../operations/server-performance.md).

Når serveren har nået den grænse, returnerer en agents dataupload `RESOURCE_EXHAUSTED`. Agenten beholder sine poster og uploader dem senere. Ingen data går tabt, og du behøver ikke at gøre noget på enheden.

**Andre grænser**

| Grænse | Værdi |
|---|---|
| Udestående login-challenges for én agent | 4. En ny anmodning erstatter den ældste challenge |
| Bufferede data i én video-upload-stream | 64 MiB. Opdel større batches i flere streams |

## Gentagelse af anmodninger { #retrying-requests }

| Kode | Prøv igen? |
|---|---|
| `UNAVAILABLE` | Ja, med eksponentiel backoff |
| `RESOURCE_EXHAUSTED` | Ja, efter en ventetid. Start med et sekund, og øg ventetiden |
| `UNAUTHENTICATED` | Log ind igen, og prøv derefter igen én gang |
| `ABORTED` | Efter at have læst den aktuelle tilstand |
| `INTERNAL` | Én gang |
| `INVALID_ARGUMENT`, `PERMISSION_DENIED`, `NOT_FOUND`, `ALREADY_EXISTS`, `FAILED_PRECONDITION` | Nej. Den samme anmodning fejler igen |

Tilføj tilfældig jitter til din backoff, så mange klienter ikke prøver igen i samme øjeblik.

**Forbindelser**

- Serveren lukker hver gRPC-forbindelse efter cirka 10 minutter og beder klienten om at åbne en ny. Kald, der kører, afsluttes på den gamle forbindelse i op til 5 minutter. gRPC-klientbiblioteker genopretter selv forbindelsen, så det kræver ingen kode.
- Hvis du slår keepalive-pings fra klienten til, må du højst sende dem én gang hvert 60. sekund. Serveren lukker forbindelser, der pinger oftere.

**Kald, der ændrer data**

Før du gentager et kald, der opretter eller ændrer noget, skal du overveje, at det første forsøg kan være lykkedes, selvom din klient så en fejl. Oprettelse af en identitet, der allerede er registreret, returnerer `ALREADY_EXISTS`, som du kan betragte som en succes.
