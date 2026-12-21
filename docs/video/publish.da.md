# Publicér video til en anden RTSP-server { #publish-video-to-another-rtsp-server }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Lad Scurid Server sende en agents video til en RTSP-server, du selv driver, for eksempel et videostyringssystem eller en medieserver, der accepterer RTSP-ingest. Det er Scurid Server, der åbner forbindelsen. Agenten uploader ikke videoen en gang til, og serveren gemmer ikke endnu en kopi.

Hver agent kan have én destination.

## Før du begynder { #before-you-begin }

- Et kamera er tilsluttet, og både **Enable camera capture** og **Forward captured video** er slået til. Se [Tilslut et kamera](camera-setup.md). Appen lader dig ikke aktivere publisheren, før begge er slået til.
- Scurid Server er startet med `-video-rtsp-publish-cidrs`, og destinationens IP-adresse ligger inden for et af de angivne intervaller. Se [Tilladte destinationer](#allowed-destinations).
- Destinationen accepterer RTSP-publicering (ANNOUNCE og RECORD) uden brugernavn eller adgangskode.
- Kameraet bruger H.264, H.265 eller MJPEG.

## Angiv destinationen { #set-the-destination }

1. Åbn **Agents** i appen, og vælg agenten.
2. Åbn fanen **Video delivery**.
3. Klik på **Publisher**.
4. Indtast adressen på din RTSP-server i **Destination URL**.

Du kan åbne de samme indstillinger fra fanen **Live view** i **Device Data** ved at klikke på **Publisher status**.

Destinationen skal have denne form:

```text
rtsp://203.0.113.20:8554/cameras/dock-1
```

| Regel | Detalje |
|---|---|
| Skema | Kun `rtsp://`. `rtsps://` accepteres ikke. |
| Vært | En numerisk IP-adresse. Værtsnavne accepteres ikke. Loopback-, link-local- og multicast-adresser afvises. |
| Port | Påkrævet, fra 1 til 65535. |
| Sti | Påkrævet. Hvert stisegment kan indeholde bogstaver, cifre og `-`, `.`, `_`, `~`. |
| Loginoplysninger | Ikke tilladt. Tilføj ikke brugernavn, adgangskode, forespørgselsstreng eller fragment. |

Den video, der sendes til destinationen, er ikke krypteret, og destinationen autentificeres ikke. Publicér kun over et netværk, du har tillid til.

## Aktivér og deaktivér publicering { #enable-and-disable-publishing }

Sådan starter du publicering:

1. Indtast **Destination URL**.
2. Klik på **Enable publisher**.

Appen viser **Publisher settings saved.**, og **Desired** skifter til **Enabled**. Serveren begynder at forbinde. At indstillingerne er gemt, beviser ikke, at forbindelsen virker. Tjek [publisher-status](#publisher-status).

Hvis du vil ændre destinationen, skal du redigere **Destination URL** og klikke på **Save destination**. Serveren stopper den aktuelle forbindelse og forbinder til den nye adresse.

Klik på **Disable publisher** for at stoppe publiceringen. Serveren lukker forbindelsen og rydder den gemte destination.

Publisher-indstillingerne gemmes på serveren. Efter en genstart af serveren genoptager den publiceringen for alle agenter med en aktiveret publisher.

Destinationen bruges ikke til afspilning i appen, og når du gemmer den, ændres hverken kameraindstillingerne eller [tredjepartsadgangstilstanden](rtsps-access.md).

## Publisher-status { #publisher-status }

Fanen **Publisher** viser to værdier. Klik på **Refresh status** for at opdatere dem.

- **Desired** er det, du har konfigureret: **Enabled** eller **Disabled**.
- **Effective** er det, serveren gør lige nu.

| Effective | Betydning |
|---|---|
| **Disabled** | Publicering er slået fra. |
| **Starting** | Serveren venter på live-video fra agenten eller er ved at forbinde til destinationen. |
| **Publishing** | Serveren er forbundet og sender video. |
| **Retrying** | Forbindelsen mislykkedes eller blev afbrudt. Serveren prøver igen af sig selv og venter fra 1 sekund og op til 30 sekunder mellem forsøgene. |
| **Error** | Publicering er aktiveret, men kører ikke på serveren. Klik på **Save destination** for at starte den igen. |

En meddelelse under knapperne giver flere detaljer, for eksempel `waiting for verified live video` eller `RTSP publisher interrupted; retrying`. Meddelelsen indeholder aldrig destinations-URL'en.

Hvis status bliver stående på **Starting**, har serveren ingen live-video for agenten. Kontrollér, at agenten er online, og at optagelse og videresendelse er slået til. Hvis den bliver stående på **Retrying**, skal du kontrollere, at destinationen kører, kan nås fra Scurid Server og accepterer uautentificeret RTSP-publicering på den sti.

## Tilladte destinationer { #allowed-destinations }

Serveren publicerer kun til IP-intervaller, som serverens operatør tillader. Angiv dem med flaget `-video-rtsp-publish-cidrs` som en kommasepareret liste af CIDR-intervaller:

```bash
-video-rtsp-publish-cidrs 203.0.113.0/24,10.50.0.0/16
```

- Hvis flaget ikke er sat, kan du ikke aktivere en publisher for nogen agent.
- Hvis du indtaster en destination uden for intervallerne, viser appen **The server rejected these settings. Check the values and try again.**
- Serveren starter ikke, hvis et interval på listen ikke er et gyldigt CIDR.

!!! warning "Deaktivér publishere, før du indsnævrer listen"
    Ved opstart gendanner serveren alle aktiverede publishere. Hvis en aktiveret publishers destination ikke længere ligger inden for de tilladte intervaller, starter serveren ikke. Før du fjerner et interval eller flaget, skal du klikke på **Disable publisher** for hver agent, der publicerer til det interval.

For de øvrige videoflag, se [Serverflag](rtsps-access.md#server-flags).
