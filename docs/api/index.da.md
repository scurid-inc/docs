# API-oversigt { #api-overview }

Scurids API'er er gRPC-tjenester, der er defineret med Protocol Buffers. Edge Agent udstiller et lokalt API til software på enheden, og Scurid Server udstiller de API'er, som appen og agenterne bruger.

Brug agentens lokale API, når din software kører på enheden og har brug for en identitet, en signatur eller en måde at sende data på. Brug server-API'et, når du bygger et værktøj, der administrerer agenter, identiteter eller data uden for enheden.

## Endpoints { #endpoints }

| API | Adresse | Transport | Autentificering |
|---|---|---|---|
| Agentens lokale API | `localhost:4040` på enheden | gRPC uden TLS | Ingen |
| Server-API | `<server host>:443` | gRPC over TLS | Token i metadatanøglen `authorization`. Se [Autentificering](authentication.md) |

Serverens TLS-certifikat er udstedt af Scurid CA. For at verificere det skal din klient bruge Scurid CA-certifikatet. Hent det i Scurid App under **Settings > General** i rækken **Scurid CA certificate**. Forbind med et værtsnavn eller en IP-adresse, der står i servercertifikatet; se [Serverens konfigurationsfil](../reference/server-config.md).

Begge API'er returnerer standard gRPC-statuskoder. Se [Fejl](errors.md).

## Agentens lokale API { #agent-local-api }

Edge Agent udstiller `edgeagentapis.v1.ScuridEdgeAgentAPI` på `localhost:4040`. Du ændrer adresse og port med [agentflagene](../agent/flags.md) `-address` og `-port`.

| Gruppe | Metoder |
|---|---|
| Identitet | `CreateDeviceIdentity`, `GetDeviceIdentity`, `RegisterDeviceIdentity`, `DeleteDeviceDID` |
| Signaturer | `SignWithIdentity`, `VerifySignature`, `SignBytePayloadWithIdentity`, `VerifyBytePayloadWithIdentity` |
| Enhedsdata | `SendDeviceData`, `SendDeviceDataWithCustomFields` |
| Filer | `DownloadFiles`, `UploadFiles` |
| Agent | `GetScuridEdgeAgentVersion`, `GetAgentInfo`, `GetDeviceUsers`, `GetToken` |

Det lokale API understøtter gRPC server reflection, så du kan udforske det med et værktøj som [grpcurl](https://github.com/fullstorydev/grpcurl):

```shell
# List the services
grpcurl -plaintext localhost:4040 list

# Get the agent version
grpcurl -plaintext localhost:4040 edgeagentapis.v1.ScuridEdgeAgentAPI/GetScuridEdgeAgentVersion
```

Se [referencen til Scurid Edge Agent](grpc/edgeAgent.md) for alle meddelelser og felter. Mikrocontrollere bruger [MicroScurid-C SDK](grpc/microscurid.md) i stedet for det lokale API.

!!! warning
    Det lokale API har ingen autentificering. Enhver proces, der kan nå porten, kan bruge enhedens identitet. Hold det på `localhost`.

## Server-API { #server-api }

Scurid Server udstiller sine gRPC-tjenester på port 443.

| Tjeneste | Bruges til | Reference |
|---|---|---|
| `auth.v1.Auth` | Log ind samt forny, verificér og tilbagekald tokens | [Auth](grpc/auth.md) |
| `scuridplatformagentapi.v1.ScuridPlatformAgentAPI` | Identiteter, enhedsregistrering og filoverførsel | [Platform API](grpc/platformapi.md) |
| `platform.v2.Platform` | Agenter og deres konfiguration | [Platform API v2](grpc/platformapiv2.md) |
| `platform.v2.Subsystems` | Brugere, logge, integrationer og andre serverindstillinger | [Platform API v2](grpc/platformapiv2.md) |
| `platformInternal.AgentManagement` og relaterede tjenester | Kald, som Edge Agent foretager til serveren | [Platform Internal](grpc/platform-internals.md) |

De meddelelsestyper, som disse tjenester deler, er beskrevet i [Device Context](grpc/deviceContext.md), [Device Data](grpc/deviceData.md), [Logs](grpc/logapi.md), [Certificate](grpc/certificate.md), [Integration](grpc/integration.md) og [Signature](grpc/signature.md).

Alle kald kræver et token, undtagen login og de kald, en ny bruger eller enhed foretager, før den har et. Hvad et token må, afhænger af [rollen](../app/user_group_mgmt.md) for den bruger, det tilhører.

Enhedsdata er også tilgængelige via MQTT på samme port. Se [Modtag data via MQTT](../data/mqtt/index.md).

## Klientbiblioteker { #client-libraries }

!!! note "Kladde"
    Dette afsnit er ved at blive skrevet.

## Versionering { #versioning }

Et API's version er en del af dets Protocol Buffers-pakkenavn, for eksempel `auth.v1` eller `platform.v2`. Det fulde metodenavn, som en klient kalder, indeholder den: `/auth.v1.Auth/Login`.

Begge versioner af Platform API udstilles samtidig: `scuridplatformagentapi.v1` og `platform.v2`.

Edge Agents fra v26.1.3.0 sender deres version til serveren med deres kald. Ældre agenter sender ikke et sessionstoken og accepteres kun i en begrænset varslingsperiode. Se [serverflagene](../server/flags.md) `-agent-require-tokens` og `-agent-token-deadline`.
