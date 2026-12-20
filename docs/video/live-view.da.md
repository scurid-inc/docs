# Se live-video { #watch-live-video }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Se en agents kamera live fra appen. Appen afspiller den video, som Scurid Server har modtaget fra agenten og verificeret, ikke en direkte forbindelse til kameraet. Regn med en forsinkelse på et par sekunder.

## Før du begynder { #before-you-begin }

- Et kamera er tilsluttet, og både **Enable camera capture** og **Forward captured video** er slået til. Se [Tilslut et kamera](camera-setup.md).
- Scurid Server kører med sin RTSPS-listener aktiveret, og din computer kan nå den annoncerede adresse og port. Se [Serverflag](rtsps-access.md#server-flags).
- Kameraet bruger H.264, H.265 eller MJPEG.

## Start livevisning { #start-live-view }

1. Åbn **Device Data** i appen.
2. Vælg den agent, der ejer kameraet, under **Agent**.
3. Åbn fanen **Live view**.
4. Kontrollér, at **App playback** viser **Available**.
5. Klik på **Play live**.

Afspilleren viser **Connecting securely…** og derefter **Secure playback** med live-videoen. Klik på **Stop** for at afslutte afspilningen.

Serveren lukker en afspilningsforbindelse efter fem timer. Klik på **Reconnect** for at fortsætte.

### Hvis livevisning ikke er tilgængelig { #if-live-view-is-not-available }

| Hvad du ser | Hvad du skal gøre |
|---|---|
| **App playback** viser **Not serving** og meddelelsen **The server is not currently serving live video.** | Serveren har ingen aktuel live-video for denne agent, eller RTSPS-listeneren er ikke aktiveret. Kontrollér, at agenten er online, at optagelse og videresendelse er slået til, og at serverflagene er sat. Klik derefter på **Refresh source**. |
| **Live source unavailable** | Appen kunne ikke indlæse kilden. Klik på **Refresh source**. |
| **This stream uses an unsupported codec. H.264, H.265 and MJPEG are supported.** | Kameraet sender et codec, der ikke kan afspilles. Skift kameraets codec. |
| **The server certificate could not be verified. Playback stopped.** | Appen har ikke tillid til det certifikat, der præsenteres på den annoncerede RTSPS-adresse. Kontrollér, at det annoncerede værtsnavn svarer til servercertifikatet. Se [Serverflag](rtsps-access.md#server-flags). |
| **No video arrived. Reconnect to try again.** | Klik på **Reconnect**. Hvis det gentager sig, skal du kontrollere, at agenten stadig videresender video. |
| Fanen hedder **Live view · Coming soon!** | Dette build af appen indeholder ikke live-afspilning. |

Fanen **Live view** viser også:

- **Third-party access**: om et andet system kan hente denne video. Se [Giv et andet system adgang](rtsps-access.md).
- **App source · RTSPS**: den adresse, appen afspiller fra.
- **Source settings**: åbner adgangsindstillingerne for andre systemer.

## Publisher-status { #publisher-status }

Klik på **Publisher status** på fanen **Live view** for at se, om serveren sender denne agents video til en anden RTSP-server. Dialogen åbner på fanen **Publisher**, hvor du kan aflæse status og ændre destinationen.

Se [Publicér video til en anden RTSP-server](publish.md#publisher-status) for, hvad hver status betyder.
