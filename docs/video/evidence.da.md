# Verificér videobevis { #verify-video-evidence }

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Optagede frames signeres på enheden og committes i batches med en Merkle-rod, så du kan bevise, at en frame blev optaget og ikke er blevet ændret. Denne side viser, hvordan du finder en batch, inspicerer en frame og dens signerede bevis og læser det Merkle-bevis, der knytter framen til batchens rod.

## Før du begynder { #before-you-begin }

- Et kamera er tilsluttet, og **Forward captured video** er slået til. Se [Tilslut et kamera](camera-setup.md).
- Agenten har sendt video til Scurid Server.

## Sådan fungerer videobevis { #how-video-evidence-works }

1. Edge Agent læser video fra kameraet og samler komplette billeder (frames).
2. For hver frame beregner agenten et SHA-256-digest og signerer en bevispost med enhedens identitet. Posten binder framens digest, codec-konfigurationen, optagelsestidspunktet og framens position i optagelsen sammen.
3. Agenten grupperer frames i batches på op til 1.024 frames og beregner en Merkle-rod for hver batch. En optagelse, der slutter midt i en batch, giver en mindre sidste batch.
4. Scurid Server genopbygger hver frame ud fra den video, den har modtaget, kontrollerer digestet og signaturen og kontrollerer Merkle-roden. Den publicerer kun en batch, når alle frames i den består. Det er en *committet* batch.

Merkle-træet bruger RFC 6962-hashingskemaet med SHA-256. Appen viser det som algoritmen `RFC6962_SHA256_V1`.

| Værdi | Hvordan den beregnes |
|---|---|
| Bladhash | `SHA-256(0x00 || signed evidence envelope)` |
| Forælderhash | `SHA-256(0x01 || left hash || right hash)` |
| Rodhash | Hashen øverst i træet. 32 bytes, vist som 64 hexadecimale tegn. |

Hvad beviset beviser, og hvad det ikke beviser:

- En frame med en gyldig signatur og et gyldigt inklusionsbevis er signeret af den pågældende enhedsidentitet og er en del af den committede batch. Hvis framen, dens bevis eller dens position ændres, ændres roden.
- Optagelsestidspunktet er det tidspunkt, hvor agenten observerede framen. Det er agentens udsagn, ikke en garanti for kameraets ur.
- Beviset beviser ikke, at der ikke er gået video tabt mellem kameraet og agenten. Registreret tab rapporteres som huller. Se [Huller og kontinuitet](playback.md#gaps-and-continuity).

!!! note
    Appen viser det signerede bevis og det Merkle-bevis, som serveren returnerer. Den genberegner ikke hashene og kontrollerer ikke signaturen på din computer. Hvis du vil verificere uafhængigt, skal du bruge værdierne på bevisskærmen sammen med hashingreglerne ovenfor.

## Videobatches { #video-batches }

1. Åbn **Device Data** i appen.
2. Vælg den agent, der ejer kameraet, under **Agent**.
3. Bliv på fanen **Video batches**.

Listen viser de committede batches for agenten, sorteret efter batch-id.

| Kolonne | Betydning |
|---|---|
| **Batch ID** | Batchens identifikator. |
| **Leaves** | Antallet af frames i batchen. |
| **Algorithm** | Merkle-algoritmen, `RFC6962_SHA256_V1`. |
| **Root hash** | Batchens Merkle-rod, forkortet. |

Klik på **Refresh** for at indlæse batches, der er committet, siden du åbnede siden. Hvis indlæsningen stopper undervejs, beholder appen de batches, den har modtaget, og viser **Batch loading interrupted** med knappen **Retry**.

Klik på en batchs række for at åbne den. Batchsiden viser:

- **Stored commitment**: den fulde **Root hash**. Klik på **Copy root hash** for at kopiere den.
- **Batch information**: antallet af blade, **Algorithm**, **Agent DID** og **Batch ID**.

Kun committede batches vises. Video, som serveren har modtaget, men endnu ikke committet, er ikke med på listen.

## Inspicér en frame { #inspect-a-frame }

1. Åbn en batch, og klik på **View frames**.
2. Find framen på framelisten. Listen er sorteret efter bladindeks og viser **Frame**, **Leaf**, **Captured (UTC)**, **Size** og **Encoding**.
3. Åbn framen.

Framesiden har to dele.

**Frame metadata**

| Felt | Betydning |
|---|---|
| **Frame ID** | Serverens identifikator for framen. |
| **Captured at (UTC)** | Det optagelsestidspunkt, agenten har signeret. |
| **Encoding** | Framens codec. |
| **Encoded size** | Størrelsen på den kodede frame i bytes. |
| **Frame number** | Framens sekvensnummer. |
| **Leaf index · zero-based** | Framens position i batchens Merkle-træ. |
| **Agent DID** | Den identitet, der signerede framen. |
| **Batch ID** | Den batch, der indeholder framen. |

**Frame evidence**

| Felt | Betydning |
|---|---|
| **Frame digest · SHA-256** | Framens digest. |
| **Signature** | Om der blev leveret en signatur sammen med framen. |
| **Signed evidence** | Størrelsen på den signerede beviskonvolut. |

Klik på **View raw evidence** for at vise den oprindelige signaturværdi og den signerede beviskonvolut i Base64.

Brug **Previous** og **Next** til at bladre gennem batchens frames. **Batch position** viser, hvor du er.

### Forhåndsvisning af frame { #frame-preview }

**Frame preview** er kun til visning. Den er ikke en del af beviset. Serveren laver en forhåndsvisning for JPEG- og PNG-frames, hvilket omfatter video fra MJPEG-kameraer. For andre codecs, såsom H.264 og H.265, melder appen, at der ikke er nogen forhåndsvisning. Metadata og bevis vises stadig.

## Se et Merkle-bevis { #view-a-merkle-proof }

1. Åbn en frame.
2. Klik på **Inspect Merkle proof**.

**Inclusion path** viser stien fra framens blad til batchens rod. Vælg en node for at se dens detaljer.

| Node | Hvad den viser |
|---|---|
| **Leaf input** | **Leaf index · zero-based**, **Leaf hash · hexadecimal** og **Signed evidence envelope**. Klik på **View raw evidence** for at vise konvolutten i Base64. |
| **Sibling** | **Sibling hash** og **Sibling position** (til venstre eller højre for den aktuelle node). Søskendenoder vises fra bunden af træet til toppen. |
| **Intermediate node** | Det punkt, hvor den aktuelle sti kombineres med en søskendenode. Beviset indeholder ikke denne hash. Den beregner du selv. |
| **Stored root** | **Root hash · hexadecimal**, **Algorithm**, **Leaf count** og **Batch ID**. |

Sådan kontrollerer du selv beviset:

1. Beregn bladhashen ud fra den signerede beviskonvolut.
2. Beregn forælderhashen for hver søskendenode, nedefra og op. Placér søskendenoden til venstre eller højre som vist i **Sibling position**.
3. Sammenlign den endelige hash med **Stored root**. De skal være ens.

**Inspect Merkle proof** er kun tilgængelig for en frame, der tilhører en batch og har signeret bevis.

## Slet en batch { #delete-a-batch }

Når du sletter en batch, fjernes batchens commitment og alle gemte frames i batchen. Det kan ikke fortrydes. Agenten kan ikke oprette en slettet batch igen.

1. Åbn batchen.
2. Klik på **Delete batch**.
3. Kontrollér batch-id'et og **Agent DID** i bekræftelsesdialogen.
4. Klik på **Delete batch**.

Hold vinduet åbent, indtil serveren svarer. Derefter forsvinder batchen fra listen.

Du kan også slette fra framelisten: Klik på **View frames**, vælg framene, og klik på **Delete selected**. En committet batch kan ikke slettes delvist. Du skal vælge alle dens frames, og batchens commitment fjernes sammen med dem.

Committede rødder og framebeviser kan ikke redigeres.
