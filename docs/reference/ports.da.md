# Porte { #ports }

De netværksporte, Scurid Server og Edge Agent bruger.

Alle forbindelser åbnes mod Scurid Server. Serveren åbner ikke forbindelser til agenter eller til Scurid App, så enheder behøver ingen indgående porte.

## Server { #server }

### Indgående { #inbound }

| Port | Protokol | Fra | Bruges til | Angives med |
|---|---|---|---|---|
| 443 | TCP, TLS | Edge Agents, Scurid App, API-klienter, MQTT-abonnenter | gRPC-API'er og MQTT på samme port. Se [Port 443](#port-443) | Fast |
| 8883 | TCP, MQTT over TLS | Edge Agents, Scurid App | Live-hændelser, såsom SSH-sessionstilstand og identitetsstatus | `-mqtt-listen` |
| 2200 | TCP, SSH | Edge Agents | Omvendte SSH-forbindelser fra agenter, til [SSH til en enhed](../app/ssh.md) | `-sshport` |
| 2201 | TCP, SSH | Scurid App | SSH-sessioner fra appen til en enhed | `-multiplexport` |
| 8888 | TCP, TLS | MicroScurid-enheder | Registrering og verificering af identitet for mikrocontrollere | `-tcp` |
| 8081 | TCP, HTTP | Prometheus | [Servermetrikker](../monitoring.md) på `/metrics`. Lytter som standard på `localhost` | `Monitoring` i [konfigurationsfilen](server-config.md) |
| Efter eget valg, for eksempel 8322 | TCP, RTSPS | Scurid App, videoklienter | Videoafspilning over TLS. Slået fra som standard | `-video-rtsps-listen` |
| Efter eget valg, for eksempel 8554 | TCP, RTSP | Videoklienter | Videoafspilning uden kryptering. Slået fra som standard | `-video-rtsp-listen` |

Flagene er beskrevet i [Serverflag](../server/flags.md).

Serveren lytter også på følgende porte. Intet uden for serverværten har brug for dem. Blokér dem i din firewall.

| Port | Protokol | Bemærkninger |
|---|---|---|
| 8080 | TCP, HTTP | Intern diagnostik. Ingen autentificering |
| 8443 | TCP, HTTPS | Intern diagnostik |
| Tildeles af operativsystemet | TCP, SSH | Én port for hver agent med en SSH-forbindelse. Appen når i stedet agenterne gennem port 2201 |

### Port 443 { #port-443 }

Port 443 accepterer TLS-forbindelser og router hver enkelt efter den ALPN-protokol, klienten tilbyder:

| ALPN | Routes til | Klienter |
|---|---|---|
| `h2` | gRPC-API'er | Scurid App, Edge Agents, dine API-klienter |
| `mqtt` | MQTT-broker til enhedsdata. Kræver et klientcertifikat | Dine MQTT-abonnenter. Se [Forbind en MQTT-klient](../data/mqtt/connect-client.md) |
| `scurid-events` | MQTT-broker til live-hændelser | Scurid-komponenter |

En klient, der ikke tilbyder nogen ALPN, routes efter de første bytes, den sender: En HTTP/2-forbindelse går til gRPC, og en MQTT `CONNECT`-pakke går til brokeren for enhedsdata. TLS 1.2 er minimumsversionen.

### Udgående { #outbound }

| Destination | Port | Bruges til |
|---|---|---|
| Scurid SSI-tjenesten (`-scuridservice`) | 443 | Identitetsregistrering og serverens TLS-certifikat |
| Systemer, du konfigurerer | Som konfigureret | Integrationer såsom [hawkBit](../integrate/hawkbit.md) og [ThingWorx](../integration/integration-thingworx.md), dine databaser og RTSP-destinationer, du publicerer video til |

## Edge Agent { #edge-agent }

### Udgående { #outbound_1 }

| Destination | Port | Protokol | Bruges til |
|---|---|---|---|
| Scurid Server | 443 | TCP, TLS (gRPC) | Registrering, login, synkronisering af konfiguration, enhedsdata, filer og logge. Angives med `-spaaddr` |
| Scurid Server | 8883 | TCP, MQTT over TLS | Live-hændelser fra serveren |
| Scurid Server | 2200 | TCP, SSH | Omvendt SSH-forbindelse, der åbnes, når der anmodes om en SSH-session. Angives med `-sshport` |
| IP-kamera | Som konfigureret | TCP, RTSP eller RTSPS | Videooptagelse, når et [kamera er tilsluttet](../video/camera-setup.md) |

### Lokalt { #local }

| Adresse | Protokol | Bruges til |
|---|---|---|
| `localhost:4040` | gRPC, uden TLS | Agentens lokale API til software på enheden. Angives med `-address` og `-port` |
| `localhost:22` | SSH | Enhedens egen SSH-server, som agenten videresender SSH-sessioner til. Angives med `-localssh` |

Det lokale API har ingen autentificering. Behold `-address` på `localhost`, medmindre alle værter, der kan nå porten, er betroede.

Agenten behøver ingen indgående porte fra netværket.

Flagene er beskrevet i [Agentflag](../agent/flags.md).

## Tjekliste til firewallen { #firewall-checklist }

**Foran Scurid Server**

- Tillad indgående TCP 443 fra agenter, App-brugere, API-klienter og MQTT-abonnenter.
- Tillad indgående TCP 8883 fra agenter og App-brugere.
- Tillad indgående TCP 2200 fra agenter, hvis du bruger SSH til enheder.
- Tillad indgående TCP 2201 fra App-brugere, hvis du bruger SSH til enheder.
- Tillad indgående TCP 8888 fra MicroScurid-enheder, hvis du bruger dem.
- Tillad indgående trafik til din RTSPS-port fra App-brugere og videoklienter, hvis du har aktiveret videoafspilning.
- Tillad kun metrikporten fra din Prometheus-server.
- Blokér indgående TCP 8080 og 8443.
- Blokér alle andre indgående porte.
- Tillad udgående TCP 443 til Scurid SSI-tjenesten.

**På enhedsnetværket**

- Tillad udgående TCP 443 og 8883 til Scurid Server.
- Tillad udgående TCP 2200 til Scurid Server, hvis du bruger SSH til enheder.
- Der kræves ingen indgående regler.

**På App-brugernes netværk**

- Tillad udgående TCP 443 og 8883 til Scurid Server.
- Tillad udgående TCP 2201 til Scurid Server, hvis du bruger SSH til enheder.
- Tillad udgående trafik til din RTSPS-port, hvis du har aktiveret videoafspilning.

Hvis serveren kører i en container, skal du publicere de samme porte, for eksempel `-p 443:443 -p 8883:8883 -p 2200:2200 -p 2201:2201`.
