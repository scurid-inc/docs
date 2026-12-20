# Afspil optagede sessioner { #play-recorded-sessions }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Find en optagelse ud fra et tidsinterval, og afspil den fra appen. En optaget session er én sammenhængende optagelse fra et kamera. En ny session starter, hver gang agenten forbinder til kameraet.

## Før du begynder { #before-you-begin }

- Et kamera er tilsluttet, og **Forward captured video** er slået til. Se [Tilslut et kamera](camera-setup.md).
- Scurid Server kører med sin RTSPS-listener aktiveret. Appen afspiller optagelser via den listener. Se [Serverflag](rtsps-access.md#server-flags).
- Kameraet bruger H.264, H.265 eller MJPEG. Optagelser i andre codecs vises på listen, men kan ikke afspilles.

## Find en session { #find-a-session }

1. Åbn **Device Data** i appen.
2. Vælg den agent, der ejer kameraet, under **Agent**.
3. Åbn fanen **Recorded sessions**.

    Appen viser alle optagede sessioner for agenten.

4. Hvis du vil indsnævre listen, skal du indtaste en start i **From · UTC** og en slutning i **Until · UTC (exclusive)**. Brug formatet `YYYY-MM-DD HH:MM:SS`, eller klik på kalenderikonet for at vælge dato og klokkeslæt. Lad et felt stå tomt, hvis der ikke skal være nogen grænse i den side.
5. Klik på **Apply range**.

Alle tidspunkter er i UTC. Listen viser alle sessioner, der overlapper intervallet, og **Applied range** viser det anvendte interval. Klik på **Clear range** for at vise alle sessioner igen.

Hver sessionsrække viser:

- sessions-id'et og dets start- og sluttidspunkt. **Open** betyder, at der endnu ikke er rapporteret noget sluttidspunkt.
- en [verificeringsstatus](#verification-status).
- codecs, sessionens tilstand og en opsummering af [huller](#gaps-and-continuity).

Over listen viser en tidslinje sessionerne i intervallet. Blå er en afsluttet session, lilla er en session med huller, og ravgul er manglende medier.

### Ældre sessioner uden kendt slutning { #older-sessions-with-no-known-end }

Hvis en session startede før **From** og ikke har rapporteret et sluttidspunkt, kan appen ikke bekræfte, at den optog inden for dit interval. Disse sessioner vises særskilt under **Older sessions · end not known**. De er udelukket fra intervalmatch og fra afspilning af intervallet. Du kan stadig åbne dem én ad gangen.

## Afspil en session eller et interval { #play-a-session-or-a-range }

Sådan afspiller du én session:

1. Klik på **Open session** på sessionsrækken.
2. Klik på **Play session**.

Sådan afspiller du alt i det anvendte interval:

1. Vent, indtil listen viser **All matching sessions received**.
2. Klik på **Play selected range**.

    Appen afspiller de matchende sessioner i tidsrækkefølge, begrænset til intervallet. Afspilleren viser, hvilken del der afspilles, for eksempel **Selected range · part 2 of 5**.

Klik på **Stop** for at afslutte afspilningen. Når afspilningen når til slutningen, viser afspilleren **Playback finished.**

Mens der forbindes, viser afspilleren **Connecting securely…** og derefter **Secure playback**. Hvis forbindelsen afbrydes, skal du klikke på **Reconnect**.

## Huller og kontinuitet { #gaps-and-continuity }

Appen sætter aldrig video sammen hen over manglende medier. Afspilningen stopper ved hvert hul, så du ved, at der mangler optagelser.

| Hvad du ser | Betydning |
|---|---|
| **No gaps reported** | Der er ikke registreret manglende medier i sessionen. |
| **N known gaps** | Der mangler medier i de angivne intervaller. Sessionssiden viser hvert huls start og slutning under **Continuity**. |
| **Gaps reported · timing unavailable** | Der mangler medier, men intervallet kendes ikke. Sessionen afspilles ikke. |
| **Recovery not known** | Et hul har en start, men ingen kendt slutning. |
| **Incomplete tail** | Optagelsen sluttede midt i et billede. Afspilningen stopper efter det sidste komplette billede. |
| **Incomplete** | Sessionen mangler medier. |
| **Estimated timing** | Kameraet rapporterede ikke et ur, så tidspunkterne er baseret på, hvornår agenten modtog videoen. Tidspunkter er markeret med `≈`. |

Under afspilning:

- Ved et hul inde i en session viser afspilleren **Playback stopped at a gap** med det manglende interval. Klik på **Continue after gap** for at afspille den næste tilgængelige del.
- Mellem to sessioner i et interval stopper afspilleren og melder, at der ikke blev returneret nogen session for intervallet. Klik på **Continue after gap**.
- Hvis en optagelse slutter før den valgte slutning, viser afspilleren **Recording ended before the selected boundary. Remaining media may be missing.** Klik på **Continue to next part**, hvis der følger flere dele.

Tiden mellem to sessioner er tid, hvor agenten ikke optog, for eksempel fordi kameraet ikke kunne nås, eller fordi den [lokale lagerkapacitet](camera-setup.md#local-storage-capacity) var brugt op.

## Verificeringsstatus { #verification-status }

Hver session har en status, der opsummerer beviset for dens billeder.

| Status | Betydning |
|---|---|
| **Merkle committed** | Alle tilgængelige billeder er verificeret og indgår i committede batches. |
| **Frames verified** | Alle tilgængelige billeder er verificeret. Nogle batches er endnu ikke committet. |
| **Partially verified** | Nogle billeder er endnu ikke verificeret enkeltvis. Kun verificerede billeder kan afspilles. Manglende medier vises som et hul. |
| **Verification not reported** | Serveren har ikke rapporteret en status. |

Status er en opsummering for hele sessionen. Den er ikke et bevis for hver frame. Brug [Videobatches](evidence.md#video-batches) for at se beviset for en enkelt frame.

Sessionssiden viser også:

| Felt | Betydning |
|---|---|
| **Session state** | **Ended**, **Open · end not known** eller **End not finalized**. |
| **Continuity** | Opsummeringen af huller og listen over kendte huller. |
| **Video codecs** | De codecs, der indgår i optagelsen. |
| **Camera media ID** | Identifikatoren for kamerastreamen på agenten. |

Klik på **Refresh session** for at genindlæse status. Hvis sessionens huller ændrer sig, mens du afspiller den, stopper afspilningen og beder dig om at opdatere.
