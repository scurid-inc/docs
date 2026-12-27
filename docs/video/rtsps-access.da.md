---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Giv et andet system adgang til video { #give-another-system-access-to-video }

Lad en tredjepartsafspiller eller -optager hente en agents video via RTSPS.

1. **Åbn en agent.** Åbn **Agenter** i appen, og vælg agenten.
2. **Åbn Videolevering.** <span class="sg-d">Åbn fanen **Videolevering**.</span><span class="sg-p">Tryk på **Videolevering**.</span>
3. **Find adressen.** Bliv på **Kildeadgang**. **App RTSPS-URL** er RTSPS-adressen på live-kilden.
4. **Vælg tilstanden.** Vælg **Dedikerede legitimationsoplysninger** under **Tredjepartsadgang**.
5. **Aktivér adgang.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på **Aktivér dedikeret adgang**.
6. **Gem loginoplysningerne.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på **Kopiér brugernavn** og **Kopiér adgangskode** i dialogen **Gem disse legitimationsoplysninger**, og gem begge værdier et sikkert sted.
7. **Luk dialogen.** <span class="sg-d">Klik</span><span class="sg-p">Tryk</span> på **Jeg har gemt dem**. Adgangskoden vises én gang.

</div>
<script type="application/json" class="sg-data">
{"screens": [
  {"nav": "Agents", "title": "Agenter", "body": [{"t": "chips", "items": ["Godkendt   3", "Afventer   0"], "on": 0}, {"t": "cards", "items": [{"name": "Line 01 Rover", "sub": "Assembly floor", "hl": true}, {"name": "Inspection arm", "sub": "Assembly floor"}, {"name": "Ground station", "sub": "Test site"}]}]},
  {"nav": "Agents", "crumb": "Agenter", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 0, "hl": 4}], "phone": {"body": [{"t": "rows", "items": [{"label": "Overblik"}, {"label": "Generelle oplysninger"}, {"label": "Kontekst"}]}, {"t": "text", "text": "Data og optagelse", "muted": true}, {"t": "rows", "items": [{"label": "Kamera"}, {"label": "Videolevering", "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 4}, {"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0, "hl": 0}, {"t": "chips", "items": ["App: tilgængelig", "Tredjepart: leverer ikke"], "on": 0}, {"t": "text", "text": "App RTSPS-URL", "muted": true}, {"t": "text", "text": "rtsps://scurid.example.com:8322/agents/<stream-id>/live", "mono": true}], "phone": {"crumb": "Line 01 Rover", "title": "Videolevering", "status": "", "body": [{"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0, "hl": 0}, {"t": "chips", "items": ["App: tilgængelig", "Tredjepart: leverer ikke"], "on": 0}, {"t": "text", "text": "App RTSPS-URL", "muted": true}, {"t": "text", "text": "rtsps://scurid.example.com:8322/agents/<stream-id>/live", "mono": true}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 4}, {"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0}, {"t": "text", "text": "Tredjepartsadgang"}, {"t": "buttons", "items": [{"label": "Fra", "primary": true}, {"label": "Dedikerede legitimationsoplysninger", "hl": true}, {"label": "Privat / VPN"}, {"label": "Ubegrænset"}]}, {"t": "buttons", "items": [{"label": "Gem kildeindstillinger", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "Videolevering", "status": "", "body": [{"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0}, {"t": "text", "text": "Tredjepartsadgang"}, {"t": "buttons", "items": [{"label": "Fra", "primary": true}, {"label": "Dedikerede legitimationsoplysninger", "hl": true}, {"label": "Privat / VPN"}, {"label": "Ubegrænset"}]}, {"t": "buttons", "items": [{"label": "Gem kildeindstillinger", "primary": true}]}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 4}, {"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0}, {"t": "text", "text": "Tredjepartsadgang"}, {"t": "buttons", "items": [{"label": "Fra"}, {"label": "Dedikerede legitimationsoplysninger", "primary": true}, {"label": "Privat / VPN"}, {"label": "Ubegrænset"}]}, {"t": "buttons", "items": [{"label": "Aktivér dedikeret adgang", "primary": true, "hl": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "Videolevering", "status": "", "body": [{"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0}, {"t": "text", "text": "Tredjepartsadgang"}, {"t": "buttons", "items": [{"label": "Fra"}, {"label": "Dedikerede legitimationsoplysninger", "primary": true}, {"label": "Privat / VPN"}, {"label": "Ubegrænset"}]}, {"t": "buttons", "items": [{"label": "Aktivér dedikeret adgang", "primary": true, "hl": true}]}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 4}, {"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0}, {"t": "text", "text": "Tredjepartsadgang"}, {"t": "buttons", "items": [{"label": "Fra"}, {"label": "Dedikerede legitimationsoplysninger", "primary": true}, {"label": "Privat / VPN"}, {"label": "Ubegrænset"}]}, {"t": "buttons", "items": [{"label": "Aktivér dedikeret adgang", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "Videolevering", "status": "", "body": [{"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0}, {"t": "text", "text": "Tredjepartsadgang"}, {"t": "buttons", "items": [{"label": "Fra"}, {"label": "Dedikerede legitimationsoplysninger", "primary": true}, {"label": "Privat / VPN"}, {"label": "Ubegrænset"}]}, {"t": "buttons", "items": [{"label": "Aktivér dedikeret adgang", "primary": true}]}]}, "dialog": {"title": "Gem disse legitimationsoplysninger", "body": [{"t": "rows", "chevron": false, "items": [{"label": "Brugernavn", "value": "viewer-4f2a9c"}, {"label": "Adgangskode", "value": "sample-password"}]}, {"t": "buttons", "items": [{"label": "Kopiér brugernavn", "hl": true}, {"label": "Kopiér adgangskode"}]}], "actions": [{"label": "Jeg har gemt dem", "primary": true}]}},
  {"nav": "Agents", "crumb": "Agenter   /   Line 01 Rover", "title": "Line 01 Rover", "status": "Godkendt", "body": [{"t": "tabs", "items": ["Overblik", "Generelle oplysninger", "Organisation", "Kamera", "Videolevering"], "on": 4}, {"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0}, {"t": "text", "text": "Tredjepartsadgang"}, {"t": "buttons", "items": [{"label": "Fra"}, {"label": "Dedikerede legitimationsoplysninger", "primary": true}, {"label": "Privat / VPN"}, {"label": "Ubegrænset"}]}, {"t": "buttons", "items": [{"label": "Aktivér dedikeret adgang", "primary": true}]}], "phone": {"crumb": "Line 01 Rover", "title": "Videolevering", "status": "", "body": [{"t": "tabs", "items": ["Kildeadgang", "Publisher"], "on": 0}, {"t": "text", "text": "Tredjepartsadgang"}, {"t": "buttons", "items": [{"label": "Fra"}, {"label": "Dedikerede legitimationsoplysninger", "primary": true}, {"label": "Privat / VPN"}, {"label": "Ubegrænset"}]}, {"t": "buttons", "items": [{"label": "Aktivér dedikeret adgang", "primary": true}]}]}, "dialog": {"title": "Gem disse legitimationsoplysninger", "body": [{"t": "rows", "chevron": false, "items": [{"label": "Brugernavn", "value": "viewer-4f2a9c"}, {"label": "Adgangskode", "value": "sample-password"}]}, {"t": "buttons", "items": [{"label": "Kopiér brugernavn"}, {"label": "Kopiér adgangskode"}]}], "actions": [{"label": "Jeg har gemt dem", "primary": true, "hl": true}]}}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Det andet system forbinder til Scurid Server, ikke til kameraet eller enheden. Hver agent har én live-kilde med en stabil adresse.

## Før du begynder { #before-you-begin }

- Et kamera er tilsluttet, og både **Aktivér kameraoptagelse** og **Videresend optaget video** er slået til. Se [Tilslut et kamera](camera-setup.md).
- Scurid Server kører med den listener, du har brug for. Se [Serverflag](#server-flags).
- Det andet system kan nå serverens annoncerede adresse og port og understøtter RTSP over TCP.
- Kameraet bruger H.264, H.265 eller MJPEG.

## RTSPS-adressen { #the-rtsps-address }

Trinnene står i guiden øverst på denne side. Trin 1 til 3 åbner **Kildeadgang**.

På iPhone og iPad skal du åbne agenten fra fanen **Agenter** og trykke på **Videolevering**.

Du kan åbne de samme indstillinger fra fanen **Livevisning** i **Enhedsdata** ved at klikke på **Kildeindstillinger**.

Siden viser:

| Felt | Betydning |
|---|---|
| **App: tilgængelig** / **App: leverer ikke** | Om serveren har live-video for denne agent på RTSPS-listeneren. |
| **Tredjepart: leverer** / **Tredjepart: leverer ikke** | Om en tredjepartsadgangstilstand er slået til, og der er live-video tilgængelig. |
| **App RTSPS-URL** | RTSPS-adressen på live-kilden. **Ikke tilgængelig** betyder, at RTSPS-listeneren ikke er aktiveret. |
| **Tredjeparts-URL** | Den adresse, du skal give det andet system. Den vises, når du har slået en tredjepartsadgangstilstand til. |

Adressen har denne form:

```text
rtsps://scurid.example.com:8322/agents/<stream-id>/live
```

Stream-id'et er en tilfældig identifikator, som serveren genererer til agenten. Det forbliver det samme, selv om kameraet forbinder igen, eller loginoplysningerne roteres. URL'en indeholder aldrig et brugernavn eller en adgangskode.

Vælg én tilstand under **Tredjepartsadgang**:

| Tilstand | Hvem kan forbinde | Adresse |
|---|---|---|
| **Fra** | Ingen tredjepartsadgang. | Ingen |
| **Dedikerede legitimationsoplysninger** | Klienter, der præsenterer det genererede brugernavn og den genererede adgangskode. | `rtsps://` |
| **Privat / VPN** | Klienter, hvis IP-adresse ligger i de intervaller, du angiver. Ingen adgangskode. | `rtsp://` |
| **Ubegrænset** | Enhver klient, der kan nå RTSP-porten. Ingen adgangskode. | `rtsp://` |

## Adgang med dedikerede loginoplysninger { #access-with-dedicated-credentials }

Brug denne tilstand, når det andet system forbinder over et netværk, du ikke kontrollerer. Den kræver RTSPS-listeneren.

Trin 4 til 7 i guiden øverst på denne side aktiverer denne tilstand.

Adgangskoden vises én gang. Du kan ikke hente den frem senere. Hvis du mister den, skal du [rotere loginoplysningerne](#rotate-credentials).

Giv det andet system tre værdier: **Tredjeparts-URL**, brugernavnet og adgangskoden. Indtast brugernavnet og adgangskoden i systemets egne felter til loginoplysninger. Sæt dem ikke ind i URL'en. Serveren afviser en anmodning, hvis URL indeholder loginoplysninger.

Serveren accepterer kun disse loginoplysninger over RTSPS og bruger RTSP Basic-autentificering. En forbindelse, der sender et forkert brugernavn eller en forkert adgangskode, afvises. Loginoplysningerne er adskilt fra dit login til appen.

Sådan tester du adressen fra en computer med FFmpeg installeret:

```bash
ffplay -rtsp_transport tcp "rtsps://scurid.example.com:8322/agents/<stream-id>/live"
```

Serveren leverer kun video over TCP. En afspiller, der er indstillet til UDP-transport, kan ikke forbinde.

## Begræns efter IP-interval { #restrict-by-ip-range }

Brug denne tilstand, når det andet system er på dit private netværk eller VPN og ikke kan sende loginoplysninger. Den kræver den ukrypterede RTSP-listener.

1. Vælg **Privat / VPN** under **Tredjepartsadgang**.
2. Indtast klientintervallerne, adskilt med kommaer, i **Tilladte klientnetværk · CIDR'er**. For eksempel: `10.20.0.0/16, 192.168.5.14/32`.
3. Klik på **Gem tilladte netværk**.

Appen viser **Kildeindstillingerne er gemt.**, og **Tredjeparts-URL** skifter til en `rtsp://`-adresse.

Regler for intervallerne:

- Indtast fra 1 til 64 intervaller.
- Skriv hver post i CIDR-form med en præfikslængde. For en enkelt adresse skal du tilføje `/32` (IPv4) eller `/128` (IPv6).
- Skriv hvert interval i netværksform. Brug for eksempel `10.20.0.0/16`, ikke `10.20.3.1/16`.
- Hvert interval skal ligge inden for en privat adresseblok eller en VPN-adresseblok: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `100.64.0.0/10` eller `fc00::/7`.

Hvis en post bryder en regel, viser appen **Serveren afviste disse indstillinger. Kontrollér værdierne, og prøv igen.**

Klienter inden for intervallerne forbinder uden adgangskode, og videoen er ikke krypteret. Klienter uden for intervallerne afvises. Serveren kontrollerer forbindelsens kildeadresse, som den ser ud, når den ankommer til serveren, så en klient bag NAT eller en proxy matches ud fra den oversatte adresse.

### Ubegrænset adgang { #unrestricted-access }

**Ubegrænset** lader enhver, der kan nå RTSP-porten, se streamen uden adgangskode og uden netværksbegrænsning. Brug den kun på et isoleret netværk. Den kræver den ukrypterede RTSP-listener.

1. Vælg **Ubegrænset**.
2. Klik på **Gennemgå ubegrænset adgang**.
3. Læs advarslen, og klik på **Jeg forstår · Aktivér ubegrænset adgang**.

### Slå tredjepartsadgang fra { #turn-third-party-access-off }

1. Vælg **Fra**.
2. Klik på **Gem kildeindstillinger**.

Afspilning i appen bliver ved med at virke. Dedikerede loginoplysninger slettes. Hvis du senere aktiverer **Dedikerede legitimationsoplysninger** igen, genererer serveren et nyt brugernavn og en ny adgangskode.

## Rotér loginoplysninger { #rotate-credentials }

Rotér loginoplysningerne, når adgangskoden kan være blevet kompromitteret, eller når du har mistet den.

1. Klik på **Rotér legitimationsoplysninger** på **Kildeadgang**. Knappen vises kun, når **Dedikerede legitimationsoplysninger** er den gemte tilstand.
2. Klik på **Rotér legitimationsoplysninger** i bekræftelsesdialogen.
3. Gem det nye brugernavn og den nye adgangskode fra dialogen **Gem disse legitimationsoplysninger**, og klik derefter på **Jeg har gemt dem**.
4. Opdatér det andet system med de nye værdier.

Den tidligere adgangskode holder op med at virke med det samme. Stream-URL'en ændres ikke.

## Serverflag { #server-flags }

Videolistenerne er slået fra, indtil du sætter disse flag på Scurid Server. For de øvrige serverflag, se [Serverflag](../server/flags.md).

| Flag | Eksempel | Formål |
|---|---|---|
| `-video-rtsps-listen` | `:8322` | Den adresse, RTSPS-listeneren binder til. Påkrævet for livevisning i appen, afspilning af optagelser og **Dedikerede legitimationsoplysninger**. |
| `-video-rtsps-advertise` | `scurid.example.com:8322` | Offentlig `host:port`, som appen og andre systemer bruger til at nå RTSPS-listeneren. |
| `-video-rtsp-listen` | `:8554` | Den adresse, den ukrypterede RTSP-listener binder til. Påkrævet for **Privat / VPN** og **Ubegrænset**. |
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

Hvis en tilstands listener ikke er aktiveret, mislykkes det at gemme den tilstand, og appen viser **Serverens forudsætninger er ikke opfyldt. Opdater agenten og leveringsindstillingerne.**
