# Kommandolinjeflag { #command-line-flags }

Flag, der hjælper dig med at konfigurere serveren ved opstart. Flagene kan angives på kommandolinjen, når du starter serveren.

```shell
./<binary name> -serverconfig config/config.yaml -keystore keys/ -log log/
```

Angiv booleske flag med `=`, for eksempel `-logtofile=true`. Varigheder angives med en enhed, for eksempel `40s`, `5m` eller `24h`.

Hovedporten, 443, er ikke et flag. Den bærer gRPC og MQTT og kan ikke ændres ved opstart. Se [Porte](../reference/ports.md).

## Generelt { #general }

| Flag | Standard | Beskrivelse |
|---|---|---|
| `-serverconfig` | `config/config.yaml` | Sti til [serverens konfigurationsfil](../reference/server-config.md). Serveren starter ikke, hvis filen mangler. |
| `-keystore` | `keys/` | Mappe, hvor serveren opbevarer sit nøglelager. SSH-værtsnøglerne gemmes også her. |
| `-pkgstore` | `devicepkg/` | Mappe til filer, der sendes til og modtages fra agenter, herunder optaget video. |
| `-scuridservice` | `beta2.scurid.com:443` | Adressen på den Scurid SSI-tjeneste, serveren forbinder til. Ændr den ikke, medmindre Scurid offentliggør en ny adresse. |
| `-tcp` | `:8888` | Lytteadresse for det TLS TCP-endpoint, som MicroScurid-enheder bruger. |
| `-monitor` | `true` | Indsamler Prometheus-metrikker og udstiller dem på `/metrics` på den adresse, der er angivet under `Monitoring` i konfigurationsfilen. |
| `-log` | `log/` | Mappe, hvor serverens logge skrives. Oprettes, hvis den ikke findes. |
| `-logtofile` | `false` | Hvis `true`, skrives logge kun til fil, uden output i konsollen. |

## SSH { #ssh }

Disse flag styrer fjernadgang til enheder. Se [SSH til en enhed](../app/ssh.md).

| Flag | Standard | Beskrivelse |
|---|---|---|
| `-sshport` | `2200` | Port, som agenter forbinder til for reverse SSH. Hvis du ændrer den, skal du angive samme værdi med agentens `-sshport`-flag. |
| `-multiplexport` | `2201` | Port, som Scurid App forbinder til for SSH-sessioner. Hvis du ændrer den, skal du angive **SSH Connection Port** i appen under **Settings > General**. |
| `-ssh-handshake-timeout` | `40s` | Tilladt tid til det indledende SSH-handshake. Etablerede sessioner har ingen alders- eller inaktivitetsgrænse. |
| `-ssh-channel-open-timeout` | `40s` | Tilladt tid til at åbne en videresendt SSH-kanal. Begrænser ikke etablerede sessioner. |
| `-ssh-channel-open-grace` | `60s` | Ekstra tid, serveren venter på, at fastlåste kanalåbninger løser sig, før den lukker den berørte forbindelse. |
| `-ssh-max-handshakes` | `32` | Maksimalt antal samtidige SSH-handshakes på tværs af alle SSH-lyttere. |
| `-ssh-max-connections` | `512` | Maksimalt antal SSH-forbindelser, inklusive igangværende handshakes. Forbindelser over grænsen afvises. |
| `-ssh-max-channels-per-connection` | `16` | Maksimalt antal videresendte kanaler på én SSH-forbindelse. |
| `-ssh-max-channels` | `128` | Maksimalt antal aktive videresendte kanalpar på tværs af alle SSH-lyttere. |

For SSH-grænserne vælger `0` standardværdien. En negativ værdi forhindrer SSH i at starte.

## Video { #video }

Videolytterne er slået fra, indtil du angiver disse flag. Angiv hvert listen-flag sammen med dets advertise-flag. Serveren starter ikke, hvis kun det ene i parret er angivet.

| Flag | Standard | Beskrivelse |
|---|---|---|
| `-video-rtsps-listen` | tom | Lytteadresse for RTSPS-lytteren (RTSP over TLS), for eksempel `:8322`. Bruger servercertifikatet. |
| `-video-rtsps-advertise` | tom | Offentlig `host:port`, som klienter bruger til at nå RTSPS-lytteren, for eksempel `scurid.example.com:8322`. Værten skal matche servercertifikatet. |
| `-video-rtsp-listen` | tom | Lytteadresse for den ukrypterede RTSP-lytter, for eksempel `:8554`. |
| `-video-rtsp-advertise` | tom | Offentlig `host:port`, som klienter bruger til at nå RTSP-lytteren. |
| `-video-rtsp-publish-cidrs` | tom | Kommaseparerede IP-intervaller (CIDR), som serveren må publicere video til. Serveren publicerer ikke til en destination uden for disse intervaller. |

!!! warning
    Ukrypteret RTSP er ikke krypteret. Brug `-video-rtsps-listen`, medmindre lytteren kun kan nås på et privat netværk eller via VPN.

## MQTT { #mqtt }

| Flag | Standard | Beskrivelse |
|---|---|---|
| `-mqtt-listen` | `:8883` | Lytteadresse for den MQTT over TLS-lytter, som agenter og Scurid App bruger til live-hændelser. Agenter og appen forbinder altid til port 8883, så sørg for, at den port kan nås, hvis du ændrer denne adresse. |
| `-mqtt-require-credentials` | `false` | Hvis `true`, afvises MQTT-forbindelser uden gyldige legitimationsoplysninger. Hvis `false`, accepteres og logges de, men de kan ikke nå noget topic. Slå det til, når alle agenter og apps er på en version, der sender legitimationsoplysninger. |
| `-customer-data-address` | tom | Den `host:port`, dine abonnenter bruger til at modtage enhedsdata via MQTT, for eksempel `scurid.example.com:443`. Hvis den er tom, bruger serveren den første IP-adresse eller det første DNS-navn i sit certifikat sammen med hovedporten. |

## Agenter { #agents }

Agenter fra v26.1.3.0 logger ind og sender et sessionstoken med deres kald. Ældre agenter gør ikke. Serveren accepterer ældre agenter i en varslingsperiode på 90 dage, regnet fra første start af en serverversion med denne politik, og afviser dem derefter.

| Flag | Standard | Beskrivelse |
|---|---|---|
| `-agent-require-tokens` | `false` | Hvis `true`, afviser serveren agenter ældre end v26.1.3.0 med det samme uden at vente på, at varslingsperioden udløber. |
| `-agent-token-deadline` | tom | Varslingsperiodens slutdato som `YYYY-MM-DD` (UTC). Erstatter den gemte dato for denne kørsel. Hvis den er tom, bruges den gemte dato. |

## Data { #data }

| Flag | Standard | Beskrivelse |
|---|---|---|
| `-data-reject-invalid-signatures` | `false` | Hvis `true`, afvises enhedsdataposter, hvis signatur ikke kan verificeres. Hvis `false`, gemmes de og rapporteres i appens log. |
| `-strict-data-schemas` | `false` | Hvis `true`, afviser serveren datastrukturer med problemer og enhedsdata, der ikke passer til deres datastruktur. Hvis `false`, gemmes begge dele og rapporteres i appens log. |

## Forældede flag { #legacy-flags }

Serveren accepterer stadig disse flag, så eksisterende startkommandoer bliver ved med at virke. De har ingen effekt.

| Flag | Standard | Beskrivelse |
|---|---|---|
| `-port` | `8082` | Tidligere hovedport for serveren. Serveren lytter på 443. |
| `-authport` | `8083` | Tidligere port for Auth HTTP-serveren. |
| `-bakloc` | `backup/` | Tidligere mappe til sikkerhedskopier. |
| `-backduration` | `24h` | Tidligere interval mellem sikkerhedskopier. |
