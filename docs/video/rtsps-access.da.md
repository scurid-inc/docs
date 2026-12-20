# Giv et andet system adgang til video { #give-another-system-access-to-video }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Lad en tredjepartsafspiller eller -optager hente en agents video via RTSPS. Det andet system forbinder til Scurid Server, ikke til kameraet eller enheden. Hver agent har én live-kilde med en stabil adresse.

## Før du begynder { #before-you-begin }

- Et kamera er tilsluttet, og både **Enable camera capture** og **Forward captured video** er slået til. Se [Tilslut et kamera](camera-setup.md).
- Scurid Server kører med den listener, du har brug for. Se [Serverflag](#server-flags).
- Det andet system kan nå serverens annoncerede adresse og port og understøtter RTSP over TCP.
- Kameraet bruger H.264, H.265 eller MJPEG.

## RTSPS-adressen { #the-rtsps-address }

1. Åbn **Agents** i appen, og vælg agenten.
2. Åbn fanen **Video delivery**.
3. Bliv på **Source access**.

Du kan åbne de samme indstillinger fra fanen **Live view** i **Device Data** ved at klikke på **Source settings**.

Siden viser:

| Felt | Betydning |
|---|---|
| **App: available** / **App: not serving** | Om serveren har live-video for denne agent på RTSPS-listeneren. |
| **Third-party: serving** / **Third-party: not serving** | Om en tredjepartsadgangstilstand er slået til, og der er live-video tilgængelig. |
| **App RTSPS URL** | RTSPS-adressen på live-kilden. **Not available** betyder, at RTSPS-listeneren ikke er aktiveret. |
| **Third-party URL** | Den adresse, du skal give det andet system. Den vises, når du har slået en tredjepartsadgangstilstand til. |

Adressen har denne form:

```text
rtsps://scurid.example.com:8322/agents/<stream-id>/live
```

Stream-id'et er en tilfældig identifikator, som serveren genererer til agenten. Det forbliver det samme, selv om kameraet forbinder igen, eller loginoplysningerne roteres. URL'en indeholder aldrig et brugernavn eller en adgangskode.

Vælg én tilstand under **Third-party access**:

| Tilstand | Hvem kan forbinde | Adresse |
|---|---|---|
| **Off** | Ingen tredjepartsadgang. | Ingen |
| **Dedicated credentials** | Klienter, der præsenterer det genererede brugernavn og den genererede adgangskode. | `rtsps://` |
| **Private / VPN** | Klienter, hvis IP-adresse ligger i de intervaller, du angiver. Ingen adgangskode. | `rtsp://` |
| **Unrestricted** | Enhver klient, der kan nå RTSP-porten. Ingen adgangskode. | `rtsp://` |

## Adgang med dedikerede loginoplysninger { #access-with-dedicated-credentials }

Brug denne tilstand, når det andet system forbinder over et netværk, du ikke kontrollerer. Den kræver RTSPS-listeneren.

1. Vælg **Dedicated credentials** under **Third-party access**.
2. Klik på **Enable dedicated access**.
3. Klik på **Copy username** og **Copy password** i dialogen **Save these credentials**, og gem begge værdier et sikkert sted.
4. Klik på **I have saved them**.

Adgangskoden vises én gang. Du kan ikke hente den frem senere. Hvis du mister den, skal du [rotere loginoplysningerne](#rotate-credentials).

Giv det andet system tre værdier: **Third-party URL**, brugernavnet og adgangskoden. Indtast brugernavnet og adgangskoden i systemets egne felter til loginoplysninger. Sæt dem ikke ind i URL'en. Serveren afviser en anmodning, hvis URL indeholder loginoplysninger.

Serveren accepterer kun disse loginoplysninger over RTSPS og bruger RTSP Basic-autentificering. En forbindelse, der sender et forkert brugernavn eller en forkert adgangskode, afvises. Loginoplysningerne er adskilt fra dit login til appen.

Sådan tester du adressen fra en computer med FFmpeg installeret:

```bash
ffplay -rtsp_transport tcp "rtsps://scurid.example.com:8322/agents/<stream-id>/live"
```

Serveren leverer kun video over TCP. En afspiller, der er indstillet til UDP-transport, kan ikke forbinde.

## Begræns efter IP-interval { #restrict-by-ip-range }

Brug denne tilstand, når det andet system er på dit private netværk eller VPN og ikke kan sende loginoplysninger. Den kræver den ukrypterede RTSP-listener.

1. Vælg **Private / VPN** under **Third-party access**.
2. Indtast klientintervallerne, adskilt med kommaer, i **Allowed client networks · CIDRs**. For eksempel: `10.20.0.0/16, 192.168.5.14/32`.
3. Klik på **Save allowed networks**.

Appen viser **Source settings saved.**, og **Third-party URL** skifter til en `rtsp://`-adresse.

Regler for intervallerne:

- Indtast fra 1 til 64 intervaller.
- Skriv hver post i CIDR-form med en præfikslængde. For en enkelt adresse skal du tilføje `/32` (IPv4) eller `/128` (IPv6).
- Skriv hvert interval i netværksform. Brug for eksempel `10.20.0.0/16`, ikke `10.20.3.1/16`.
- Hvert interval skal ligge inden for en privat adresseblok eller en VPN-adresseblok: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `100.64.0.0/10` eller `fc00::/7`.

Hvis en post bryder en regel, viser appen **The server rejected these settings. Check the values and try again.**

Klienter inden for intervallerne forbinder uden adgangskode, og videoen er ikke krypteret. Klienter uden for intervallerne afvises. Serveren kontrollerer forbindelsens kildeadresse, som den ser ud, når den ankommer til serveren, så en klient bag NAT eller en proxy matches ud fra den oversatte adresse.

### Ubegrænset adgang { #unrestricted-access }

**Unrestricted** lader enhver, der kan nå RTSP-porten, se streamen uden adgangskode og uden netværksbegrænsning. Brug den kun på et isoleret netværk. Den kræver den ukrypterede RTSP-listener.

1. Vælg **Unrestricted**.
2. Klik på **Review unrestricted access**.
3. Læs advarslen, og klik på **I understand · Enable unrestricted access**.

### Slå tredjepartsadgang fra { #turn-third-party-access-off }

1. Vælg **Off**.
2. Klik på **Save source settings**.

Afspilning i appen bliver ved med at virke. Dedikerede loginoplysninger slettes. Hvis du senere aktiverer **Dedicated credentials** igen, genererer serveren et nyt brugernavn og en ny adgangskode.

## Rotér loginoplysninger { #rotate-credentials }

Rotér loginoplysningerne, når adgangskoden kan være blevet kompromitteret, eller når du har mistet den.

1. Klik på **Rotate credentials** på **Source access**. Knappen vises kun, når **Dedicated credentials** er den gemte tilstand.
2. Klik på **Rotate credentials** i bekræftelsesdialogen.
3. Gem det nye brugernavn og den nye adgangskode fra dialogen **Save these credentials**, og klik derefter på **I have saved them**.
4. Opdatér det andet system med de nye værdier.

Den tidligere adgangskode holder op med at virke med det samme. Stream-URL'en ændres ikke.

## Serverflag { #server-flags }

Videolistenerne er slået fra, indtil du sætter disse flag på Scurid Server. For de øvrige serverflag, se [Serverflag](../server/flags.md).

| Flag | Eksempel | Formål |
|---|---|---|
| `-video-rtsps-listen` | `:8322` | Den adresse, RTSPS-listeneren binder til. Påkrævet for livevisning i appen, afspilning af optagelser og **Dedicated credentials**. |
| `-video-rtsps-advertise` | `scurid.example.com:8322` | Offentlig `host:port`, som appen og andre systemer bruger til at nå RTSPS-listeneren. |
| `-video-rtsp-listen` | `:8554` | Den adresse, den ukrypterede RTSP-listener binder til. Påkrævet for **Private / VPN** og **Unrestricted**. |
| `-video-rtsp-advertise` | `scurid.example.com:8554` | Offentlig `host:port` for den ukrypterede RTSP-listener. |
| `-video-rtsp-publish-cidrs` | `203.0.113.0/24` | Destinationer, som serveren må publicere til. Se [Publicér video til en anden RTSP-server](publish.md#allowed-destinations). |

Hvis du for eksempel vil aktivere RTSPS-listeneren, skal du føje disse flag til serverens startkommando:

```bash
-video-rtsps-listen :8322 -video-rtsps-advertise scurid.example.com:8322
```

- Sæt hvert `listen`-flag sammen med dets `advertise`-flag. Serveren starter ikke, hvis kun det ene i parret er sat.
- En advertise-værdi skal være `host:port`.
- RTSPS-listeneren bruger serverens eksisterende TLS-certifikat. Det annoncerede værtsnavn skal kunne slås op fra klienten og svare til certifikatet.
- Serveren lukker hver afspilningsforbindelse efter fem timer. Klienten skal forbinde igen.

Hvis en tilstands listener ikke er aktiveret, mislykkes det at gemme den tilstand, og appen viser **The server prerequisites are not met. Refresh the agent and delivery settings.**
