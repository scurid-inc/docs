---
hide:
  - navigation
  - toc
---

<div class="sg" markdown>

# Verificér videobevis { #verify-video-evidence }

Find en batch, inspicér en frame og dens signerede bevis, og læs det Merkle-bevis, der knytter framen til batchens rod.

1. **Åbn Enhedsdata.** Åbn **Enhedsdata** i appen.
2. **Vælg agenten.** Vælg den agent, der ejer kameraet, under **Agent**.
3. **Åbn en batch.** Bliv på fanen **Videobatches**, og klik på batchens række.
4. **Se framene.** Klik på **Vis frames**.
5. **Åbn en frame.** Find framen på framelisten, og åbn den.
6. **Inspicér beviset.** Klik på **Undersøg Merkle-bevis**.
7. **Læs stien.** **Inklusionssti** viser stien fra framens blad til batchens rod. Vælg en node for at se dens detaljer.

</div>
<script type="application/json" class="sg-data">
{"phone": false, "screens": [
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover"}, {"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "select", "label": "Agent", "value": "Line 01 Rover", "hl": true}, {"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}, {"t": "table", "mono": false, "head": ["Batch-ID", "Blade", "Rodhash"], "hl": 0, "rows": [["batch-0412", "1024", "9f2c41a07b…5d3e1a"], ["batch-0413", "1024", "c07d19e2a4…81b0f6"], ["batch-0414", "311", "4e8a35f1d0…a92c7d"]]}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}, {"t": "text", "text": "Batch batch-0412"}, {"t": "text", "text": "Gemt commitment", "muted": true}, {"t": "text", "text": "9f2c41a07b6e58d3c1a94f0e27b8d6a5134c7e90ab2f6d18e4c35b7a905d3e1a", "mono": true}, {"t": "buttons", "items": [{"label": "Kopiér rodhash"}, {"label": "Vis frames", "primary": true, "hl": true}]}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}, {"t": "text", "text": "Frames · batch-0412"}, {"t": "table", "mono": false, "head": ["Frame", "Blad", "Optaget (UTC)"], "hl": 0, "rows": [["Frame 1", "0", "02 Mar 2026, 08:00:00.000"], ["Frame 2", "1", "02 Mar 2026, 08:00:00.040"], ["Frame 3", "2", "02 Mar 2026, 08:00:00.080"]]}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}, {"t": "text", "text": "Frame 1"}, {"t": "rows", "chevron": false, "items": [{"label": "Optaget (UTC)", "value": "02 Mar 2026, 08:00:00.000"}, {"label": "Bladindeks · nulbaseret", "value": "0"}]}, {"t": "buttons", "items": [{"label": "Undersøg Merkle-bevis", "primary": true, "hl": true}]}, {"t": "text", "text": "Blad 0 af 1,024 · Batch batch-0412", "muted": true}]},
  {"nav": "Device Data", "title": "Enhedsdata", "body": [{"t": "tabs", "items": ["Videobatches", "Optagede sessioner", "Livevisning", "Databaseposter"], "on": 0}, {"t": "text", "text": "Merkle-bevis"}, {"t": "text", "text": "Inklusionssti", "muted": true}, {"t": "rows", "chevron": false, "items": [{"label": "Gemt rod · 1,024 blade"}, {"label": "Søskende 1"}, {"label": "Blad 0", "hl": true}]}]}
]}
</script>

!!! warning "Beta"
    Tilgængelig i betabuilds af v26.1.3. Detaljer kan ændre sig inden den generelle udgivelse.

Optagede frames signeres på enheden og committes i batches med en Merkle-rod, så du kan bevise, at en frame blev optaget og ikke er blevet ændret.

## Før du begynder { #before-you-begin }

- Et kamera er tilsluttet, og **Videresend optaget video** er slået til. Se [Tilslut et kamera](camera-setup.md).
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

Trinnene står i guiden øverst på denne side. Trin 1 til 3 åbner en batch.

Listen viser de committede batches for agenten, sorteret efter batch-id.

| Kolonne | Betydning |
|---|---|
| **Batch-ID** | Batchens identifikator. |
| **Blade** | Antallet af frames i batchen. |
| **Algoritme** | Merkle-algoritmen, `RFC6962_SHA256_V1`. |
| **Rodhash** | Batchens Merkle-rod, forkortet. |

Klik på **Opdater** for at indlæse batches, der er committet, siden du åbnede siden. Hvis indlæsningen stopper undervejs, beholder appen de batches, den har modtaget, og viser **Indlæsning af batches afbrudt** med knappen **Prøv igen**.

Klik på en batchs række for at åbne den. Batchsiden viser:

- **Gemt commitment**: den fulde **Rodhash**. Klik på **Kopiér rodhash** for at kopiere den.
- **Batchoplysninger**: antallet af blade, **Algoritme**, **Agent-DID** og **Batch-ID**.

Kun committede batches vises. Video, som serveren har modtaget, men endnu ikke committet, er ikke med på listen.

## Inspicér en frame { #inspect-a-frame }

Trinnene står i guiden øverst på denne side. Trin 4 og 5 åbner en frame.

Framelisten er sorteret efter bladindeks og viser **Frame**, **Blad**, **Optaget (UTC)**, **Størrelse** og **Kodning**.

Framesiden har to dele.

**Framemetadata**

| Felt | Betydning |
|---|---|
| **Frame-ID** | Serverens identifikator for framen. |
| **Optaget (UTC)** | Det optagelsestidspunkt, agenten har signeret. |
| **Kodning** | Framens codec. |
| **Kodet størrelse** | Størrelsen på den kodede frame i bytes. |
| **Framenummer** | Framens sekvensnummer. |
| **Bladindeks · nulbaseret** | Framens position i batchens Merkle-træ. |
| **Agent-DID** | Den identitet, der signerede framen. |
| **Batch-ID** | Den batch, der indeholder framen. |

**Bevismateriale for frame**

| Felt | Betydning |
|---|---|
| **Framedigest · SHA-256** | Framens digest. |
| **Signatur** | Om der blev leveret en signatur sammen med framen. |
| **Signeret bevismateriale** | Størrelsen på den signerede beviskonvolut. |

Klik på **Vis rå bevismateriale** for at vise den oprindelige signaturværdi og den signerede beviskonvolut i Base64.

Brug **Forrige** og **Næste** til at bladre gennem batchens frames. **Position i batch** viser, hvor du er.

### Forhåndsvisning af frame { #frame-preview }

**Forhåndsvisning af frame** er kun til visning. Den er ikke en del af beviset. Serveren laver en forhåndsvisning for JPEG- og PNG-frames, hvilket omfatter video fra MJPEG-kameraer. For andre codecs, såsom H.264 og H.265, melder appen, at der ikke er nogen forhåndsvisning. Metadata og bevis vises stadig.

## Se et Merkle-bevis { #view-a-merkle-proof }

Trinnene står i guiden øverst på denne side. Trin 6 og 7 åbner beviset for en frame.

**Inklusionssti** viser stien fra framens blad til batchens rod. Vælg en node for at se dens detaljer.

| Node | Hvad den viser |
|---|---|
| **Bladinput** | **Bladindeks · nulbaseret**, **Bladhash · hexadecimal** og **Signeret beviskuvert**. Klik på **Vis rå bevismateriale** for at vise konvolutten i Base64. |
| **Søskende** | **Søskendehash** og **Søskendes position** (til venstre eller højre for den aktuelle node). Søskendenoder vises fra bunden af træet til toppen. |
| **Mellemnode** | Det punkt, hvor den aktuelle sti kombineres med en søskendenode. Beviset indeholder ikke denne hash. Den beregner du selv. |
| **Gemt rod** | **Rodhash · hexadecimal**, **Algoritme**, **Antal blade** og **Batch-ID**. |

Sådan kontrollerer du selv beviset:

1. Beregn bladhashen ud fra den signerede beviskonvolut.
2. Beregn forælderhashen for hver søskendenode, nedefra og op. Placér søskendenoden til venstre eller højre som vist i **Søskendes position**.
3. Sammenlign den endelige hash med **Gemt rod**. De skal være ens.

**Undersøg Merkle-bevis** er kun tilgængelig for en frame, der tilhører en batch og har signeret bevis.

## Slet en batch { #delete-a-batch }

Når du sletter en batch, fjernes batchens commitment og alle gemte frames i batchen. Det kan ikke fortrydes. Agenten kan ikke oprette en slettet batch igen.

1. Åbn batchen.
2. Klik på **Slet batch**.
3. Kontrollér batch-id'et og **Agent-DID** i bekræftelsesdialogen.
4. Klik på **Slet batch**.

Hold vinduet åbent, indtil serveren svarer. Derefter forsvinder batchen fra listen.

Du kan også slette fra framelisten: Klik på **Vis frames**, vælg framene, og klik på **Slet valgte**. En committet batch kan ikke slettes delvist. Du skal vælge alle dens frames, og batchens commitment fjernes sammen med dem.

Committede rødder og framebeviser kan ikke redigeres.
