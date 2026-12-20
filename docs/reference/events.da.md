# Hændelseskatalog { #event-catalogue }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

De hændelser, som Scurid Server, Edge Agents og Scurid App udveksler via MQTT.

!!! warning "Intern grænseflade"
    Disse hændelser er interne for Scurid-komponenter. De er anført som reference, for eksempel for at forstå netværkstrafik eller logposter. De er ikke en integrationsflade: Dine systemer kan ikke forbinde til denne broker, og topics og payloads kan ændre sig mellem udgivelser. Brug [levering af kundedata](../data/mqtt/index.md) for at modtage enhedsdata i dine egne systemer.

## To MQTT-grænseflader { #two-mqtt-interfaces }

Scurid Server har to adskilte MQTT-grænseflader.

| | Levering af kundedata | Interne hændelser |
|---|---|---|
| Bruges af | Dine systemer | Edge Agents og Scurid App |
| Transporterer | Dataposter fra enheder | Kontrol- og statushændelser |
| Protokol | MQTT 3.1.1 eller 5 over TLS | MQTT 5 over TLS |
| Port | Serverens hovedport, normalt 443 | 8883 som standard (`-mqtt-listen`) samt serverens hovedport |
| Autentificering | Klientcertifikat udstedt pr. abonnent | Legitimationsoplysning udstedt til en agent eller App-bruger ved login |
| Topics | `scurid/v1/data/…` | `scurid/<tenant>/<domain>/v<N>/…` |
| Dokumentation | [Modtag enhedsdata via MQTT](../data/mqtt/index.md) | Denne side |

## Envelope { #envelope }

Alle hændelser har samme topic-layout:

```
scurid/<tenant>/<domain>/v<N>/<entity>/<event>
```

| Segment | Værdi |
|---|---|
| `<tenant>` | Udgiverens tenant: et kort navn med små bogstaver på op til 16 tegn. |
| `<domain>`, `v<N>` | Hvad hændelsen handler om, og versionen af det domæne. |
| `<entity>` | Det DID, hændelsen vedrører. `%`, `/`, `+` og `#` i det er procentkodet. |
| `<event>` | Hændelsens navn, i et eller flere segmenter. |

MQTT-payloaden er hændelsen som en Protobuf-meddelelse. Hændelser bruger CloudEvents' binære tilstand for MQTT 5: Attributterne sendes som MQTT 5-egenskaber.

| MQTT 5-egenskab | Værdi |
|---|---|
| Content Type | `application/protobuf` |
| Brugeregenskaben `specversion` | `1.0` |
| Brugeregenskaben `id` | Et ULID, der identificerer hændelsen. |
| Brugeregenskaben `source` | `/s/<tenant>` |
| Brugeregenskaben `type` | `com.` efterfulgt af det fulde Protobuf-meddelelsesnavn, for eksempel `com.scurid.events.ssh.v1.SshState`. |

Hver hændelse har præcis én udgivende rolle. Brokeren håndhæver, hvem der kan publicere og abonnere:

| Rolle | Kan nå |
|---|---|
| Server | Alle hændelser i alle tenants. |
| Agent | Kun hændelser om sit eget DID i sin egen tenant. |
| App | Hændelser i sin egen tenant. Serverhændelser går kun til administratorer. |

I tabellerne nedenfor betyder **Retained**, at brokeren gemmer den seneste meddelelse, så en ny abonnent straks modtager den aktuelle tilstand.

## Agenthændelser { #agent-events }

| Hændelse | Topic | Udgiver | Abonnenter | QoS | Retained | Beskrivelse |
|---|---|---|---|---|---|---|
| `agent.v1.RuntimeFlags` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags` | Agent | Server | 1 | Nej | Et øjebliksbillede af agentens runtime-flag, sendt når de ændres, og ved genforbindelse, indtil der er kvitteret for det. |
| `agent.v1.RuntimeFlagsAck` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags/ack` | Server | Agent | 1 | Nej | Bekræfter, at serveren har gemt et øjebliksbillede af runtime-flagene. |
| `agent.v1.RuntimeFlagsState` | `scurid/{tenant_id}/agent/v1/{agent_did}/runtime-flags/state` | Server | App | 1 | Ja | De senest gemte runtime-flag for en agent. |

## Identitetshændelser { #identity-events }

| Hændelse | Topic | Udgiver | Abonnenter | QoS | Retained | Beskrivelse |
|---|---|---|---|---|---|---|
| `identity.v1.IdentityPending` | `scurid/{tenant_id}/identity/v1/{did}/pending` | Server | App | 1 | Nej | En enheds- eller agentidentitet afventer godkendelse. |
| `identity.v1.IdentityStatus` | `scurid/{tenant_id}/identity/v1/{did}/status` | Server | App | 1 | Nej | Status for en enheds- eller agentidentitet er ændret, eller dens post er slettet. |

## Rotationshændelser { #rotation-events }

| Hændelse | Topic | Udgiver | Abonnenter | QoS | Retained | Beskrivelse |
|---|---|---|---|---|---|---|
| `did.v1.RotationPolicy` | `scurid/{tenant_id}/did/v1/{did}/rotation-policy` | Server | Agent, App | 1 | Ja | Politikken for identitetsrotation for en agentidentitet. |
| `did.v1.RotationReported` | `scurid/{tenant_id}/did/v1/{did}/rotation-reported` | Agent | Server | 1 | Nej | Agenten er færdig med at skifte til en ny identitet. |
| `did.v1.IdentityRotated` | `scurid/{tenant_id}/did/v1/{did}/rotated` | Server | App | 1 | Nej | En agent bruger nu en ny identitet. |

## SSH-hændelser { #ssh-events }

| Hændelse | Topic | Udgiver | Abonnenter | QoS | Retained | Beskrivelse |
|---|---|---|---|---|---|---|
| `ssh.v1.SshState` | `scurid/{tenant_id}/ssh/v1/{agent_did}/state` | Server | Agent, App | 1 | Ja | Den SSH-sessionstilstand, serveren gemmer for en agent. Agenten starter eller stopper sin tunnel ud fra den. |
| `ssh.v1.SshReported` | `scurid/{tenant_id}/ssh/v1/{agent_did}/reported` | Agent | Server | 1 | Nej | Agentens rapport om status for sin egen SSH-tunnel. |

## Kamerahændelser { #camera-events }

| Hændelse | Topic | Udgiver | Abonnenter | QoS | Retained | Beskrivelse |
|---|---|---|---|---|---|---|
| `camera.v1.StreamStarted` | `scurid/{tenant_id}/camera/v1/{agent_did}/stream/started` | Agent | Server | 1 | Nej | Agenten er begyndt at streame et af sine kameraer. |
| `camera.v1.StreamEnded` | `scurid/{tenant_id}/camera/v1/{agent_did}/stream/ended` | Agent | Server | 1 | Nej | Agenten er holdt op med at streame et af sine kameraer, med angivelse af årsagen. |

## Datahændelser { #data-events }

| Hændelse | Topic | Udgiver | Abonnenter | QoS | Retained | Beskrivelse |
|---|---|---|---|---|---|---|
| `data.v1.FlowAlert` | `scurid/{tenant_id}/data/v1/{agent}/flow-alert` | Server | App | 1 | Nej | En strøm af en agents enhedsdata kræver opmærksomhed eller gør det ikke længere. Se [Overvåg dataflow](../data/monitor-data-flow.md#alerts). |

Denne hændelse rapporterer om datalevering. Selve dataposterne fra enheder sendes ikke som hændelser: De bruger [levering af kundedata](../data/mqtt/index.md).

## Loghændelser { #log-events }

| Hændelse | Topic | Udgiver | Abonnenter | QoS | Retained | Beskrivelse |
|---|---|---|---|---|---|---|
| `logs.v1.AgentlogRequest` | `scurid/{tenant_id}/logs/v1/{did}/agentlog-request` | Server | Agent | 1 | Nej | Beder en agent om at sende logposter fra sin kørende proces. |

## Serverhændelser { #server-events }

Kun administratorer modtager serverhændelser.

| Hændelse | Topic | Udgiver | Abonnenter | QoS | Retained | Beskrivelse |
|---|---|---|---|---|---|---|
| `server.v1.ServerInfo` | `scurid/{tenant_id}/server/v1/{platform}/info` | Server | App | 1 | Ja | Den hardware, serveren kører på, og dens version. |
| `server.v1.ServerTelemetry` | `scurid/{tenant_id}/server/v1/{platform}/telemetry` | Server | App | 0 | Ja | Hvordan serveren har det, hvert 10. sekund. |
| `server.v1.ServerAlert` | `scurid/{tenant_id}/server/v1/{platform}/alert` | Server | App | 1 | Nej | En af serverens tærskelværdier er overskredet eller er det ikke længere. |

## Se også { #see-also }

- [MQTT-topics](mqtt-topics.md), for levering af kundedata
- [Porte](ports.md)
